// GPS track parsing and speed analysis. Pure JS, works in browser and Node.
const R = 6371000;
const KN = 1.943844; // m/s -> knots
const rad = (x) => (x * Math.PI) / 180;

export function haversine(a, b) {
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

const num = (m) => (m ? parseFloat(m[1]) : NaN);
const RE_SPEED = /<(?:\w+:)?speed>\s*([-+\d.eE]+)\s*<\/(?:\w+:)?speed>/i;

// Parses GPX text into [{lat, lon, t(ms), v(m/s, Doppler, if present), hdop, sat}]
export function parseGPX(text) {
  const pts = [];
  const re = /<trkpt\b([^>]*?)>([\s\S]*?)<\/trkpt>/g;
  let m;
  while ((m = re.exec(text))) {
    const lat = /\blat\s*=\s*["']([^"']+)["']/.exec(m[1]);
    const lon = /\blon\s*=\s*["']([^"']+)["']/.exec(m[1]);
    const tm = /<time>\s*([^<\s]+)\s*<\/time>/.exec(m[2]);
    if (!lat || !lon || !tm) continue;
    const t = Date.parse(tm[1]);
    if (Number.isNaN(t)) continue;
    const p = { lat: +lat[1], lon: +lon[1], t };
    const v = num(RE_SPEED.exec(m[2])), hd = num(/<hdop>\s*([-+\d.eE]+)/i.exec(m[2])), sat = num(/<sat>\s*(\d+)/i.exec(m[2]));
    if (Number.isFinite(v) && v >= 0) p.v = v;
    if (Number.isFinite(hd)) p.hdop = hd;
    if (Number.isFinite(sat)) p.sat = sat;
    pts.push(p);
  }
  const cr = /<gpx\b[^>]*\bcreator\s*=\s*["']([^"']+)["']/i.exec(text);
  if (cr) pts.creator = cr[1];
  return pts;
}

// Parses Garmin/Strava TCX text into [{lat, lon, t(ms), v?}]
export function parseTCX(text) {
  const pts = [];
  const re = /<Trackpoint>([\s\S]*?)<\/Trackpoint>/g;
  let m;
  while ((m = re.exec(text))) {
    const tm = /<Time>\s*([^<\s]+)\s*<\/Time>/.exec(m[1]);
    const la = /<LatitudeDegrees>\s*([^<\s]+)\s*<\/LatitudeDegrees>/.exec(m[1]);
    const lo = /<LongitudeDegrees>\s*([^<\s]+)\s*<\/LongitudeDegrees>/.exec(m[1]);
    if (!tm || !la || !lo) continue;
    const t = Date.parse(tm[1]);
    if (Number.isNaN(t)) continue;
    const p = { lat: +la[1], lon: +lo[1], t };
    const v = num(RE_SPEED.exec(m[1]));
    if (Number.isFinite(v) && v >= 0) p.v = v;
    pts.push(p);
  }
  return pts;
}

// GPX or TCX, detected from the content
export function parseTrack(text) {
  return /<TrainingCenterDatabase|<Trackpoint>/.test(text) ? parseTCX(text) : parseGPX(text);
}


// Parses a Garmin/Suunto/Coros .FIT file (ArrayBuffer) -> [{lat, lon, t(ms), v(m/s, Doppler)}]
export function parseFIT(buf) {
  const dv = new DataView(buf), u8 = new Uint8Array(buf);
  if (u8.length < 14) return [];
  const hs = dv.getUint8(0);
  const dataEnd = Math.min(u8.length - 2, hs + dv.getUint32(4, true));
  if (String.fromCharCode(u8[8], u8[9], u8[10], u8[11]) !== ".FIT") throw new Error("Not a FIT file");
  const defs = {}, pts = [];
  let pos = hs, lastTs = 0;
  const SIZES = { 0: 1, 1: 1, 2: 1, 3: 2, 4: 2, 5: 4, 6: 4, 7: 1, 8: 4, 9: 8, 10: 1, 11: 2, 12: 4, 13: 1, 14: 8, 15: 8, 16: 8 };
  while (pos < dataEnd) {
    const h = dv.getUint8(pos++);
    let local, compressed = false;
    if (h & 0x80) { compressed = true; local = (h >> 5) & 3; const off = h & 31; lastTs = (lastTs & ~31) + off + (off < (lastTs & 31) ? 32 : 0); }
    else local = h & 15;
    if (!compressed && h & 0x40) { // definition message
      pos++; // reserved
      const little = dv.getUint8(pos++) === 0;
      const gnum = dv.getUint16(pos, little); pos += 2;
      const nf = dv.getUint8(pos++), fields = [];
      for (let i = 0; i < nf; i++) { fields.push({ num: dv.getUint8(pos), size: dv.getUint8(pos + 1), type: dv.getUint8(pos + 2) & 31 }); pos += 3; }
      let dev = 0;
      if (h & 0x20) { const nd = dv.getUint8(pos++); for (let i = 0; i < nd; i++) { dev += dv.getUint8(pos + 1); pos += 3; } }
      defs[local] = { little, gnum, fields, dev, size: fields.reduce((a, f) => a + f.size, 0) + dev };
      continue;
    }
    const d = defs[local];
    if (!d) throw new Error("Corrupt FIT file");
    if (d.gnum === 20) { // record
      let o = pos, lat = null, lon = null, ts = compressed ? lastTs : null, v = null, ev = null;
      for (const f of d.fields) {
        if (f.size === 4) {
          if (f.num === 253) { ts = dv.getUint32(o, d.little); lastTs = ts; }
          else if (f.num === 0) { const x = dv.getInt32(o, d.little); if (x !== 0x7fffffff) lat = x * (180 / 2147483648); }
          else if (f.num === 1) { const x = dv.getInt32(o, d.little); if (x !== 0x7fffffff) lon = x * (180 / 2147483648); }
          else if (f.num === 73) { const x = dv.getUint32(o, d.little); if (x !== 0xffffffff) ev = x / 1000; }
        } else if (f.size === 2 && f.num === 6) { const x = dv.getUint16(o, d.little); if (x !== 0xffff) v = x / 1000; }
        o += f.size;
      }
      if (lat != null && lon != null && ts != null) {
        const p = { lat, lon, t: (ts + 631065600) * 1000 };
        const s = ev != null ? ev : v;
        if (s != null) p.v = s;
        pts.push(p);
      }
    } else if (compressed === false && d.gnum !== 20) { /* other messages are skipped */ }
    pos += d.size;
  }
  return pts;
}

const r2 = (x) => (x == null ? null : Math.round(x * 100) / 100);

// Physical limit: fastest windsurf/kite/foil runs are ~56 kn (29 m/s). Anything above 33 m/s (64 kn) is a GPS error.
const V_MAX = 32;
const median = (a) => { const b = [...a].sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };

// Returns best speeds in knots, distance in km, a downsampled track and an "info" block about data quality.
export function analyze(raw) {
  // 1) sort, drop duplicate times and poor-quality fixes
  const sorted = [...raw].sort((a, b) => a.t - b.t);
  const p = [];
  let badFix = 0;
  for (const x of sorted) {
    if ((x.hdop != null && x.hdop > 5) || (x.sat != null && x.sat < 5)) { badFix++; continue; }
    const last = p[p.length - 1];
    if (!last || x.t > last.t) p.push(x);
  }
  if (p.length < 10) throw new Error("Track is too short");
  // GP3S rule: logging must be 1 sample per second (no "smart" interval) - slower logs give wrong speeds
  const gaps = [];
  for (let i = 1; i < p.length; i++) gaps.push((p[i].t - p[i - 1].t) / 1000);
  const rate = median(gaps);
  if (rate > 2.5) throw new Error("Logging interval is too long (" + rate.toFixed(1) + " s) - set 1 sample per second");

  // 2) position clean-up: a fix far from the median position of its neighbours (+-2 s) is a GPS glitch -> dropped
  const lat0 = p[0].lat, lon0 = p[0].lon, kx = Math.cos(rad(lat0)) * 111320, ky = 111320;
  const X = (q) => (q.lon - lon0) * kx, Y = (q) => (q.lat - lat0) * ky;
  let q = p, jumps = 0;
  {
    const keep = [];
    let lo = 0, hi = 0;
    for (let i = 0; i < q.length; i++) {
      while (q[lo].t < q[i].t - 2000) lo++;
      while (hi < q.length && q[hi].t <= q[i].t + 2000) hi++;
      const xs = [], ys = [];
      for (let k = lo; k < hi; k++) if (k !== i) { xs.push(X(q[k])); ys.push(Y(q[k])); }
      if (xs.length >= 4 && Math.hypot(X(q[i]) - median(xs), Y(q[i]) - median(ys)) > 15) { jumps++; continue; }
      keep.push(q[i]);
    }
    q = keep;
  }
  if (q.length < 10) throw new Error("GPS data look unreliable (too many errors)");

  const n = q.length;
  const t = new Float64Array(n), px = new Float64Array(n), py = new Float64Array(n);
  for (let i = 0; i < n; i++) { t[i] = q[i].t / 1000; px[i] = X(q[i]); py[i] = Y(q[i]); }
  // smooth positions (moving average over +-1 s) to take the random noise out of the speed
  const sx = new Float64Array(n), sy = new Float64Array(n), ts = new Float64Array(n); // ts = mean time of the averaged fixes
  {
    let lo = 0, hi = 0, ax = 0, ay = 0, at = 0;
    for (let i = 0; i < n; i++) {
      while (hi < n && t[hi] <= t[i] + 1) { ax += px[hi]; ay += py[hi]; at += t[hi]; hi++; }
      while (t[lo] < t[i] - 1) { ax -= px[lo]; ay -= py[lo]; at -= t[lo]; lo++; }
      sx[i] = ax / (hi - lo); sy[i] = ay / (hi - lo); ts[i] = at / (hi - lo);
    }
  }
  const dist = (i, j) => Math.hypot(sx[j] - sx[i], sy[j] - sy[i]);
  // speed from the smoothed positions over a baseline of ~2 s (central difference)
  const vp = new Float64Array(n);
  {
    let a = 0, b = 0;
    for (let i = 0; i < n; i++) {
      while (t[a] < t[i] - 1) a++;
      if (b < i) b = i;
      while (b < n - 1 && t[b] < t[i] + 1) b++;
      const dt = ts[b] - ts[a];
      vp[i] = dt > 0 && dt <= 6 ? dist(a, b) / dt : 0;
    }
  }

  // 3) Doppler speed (device-measured) is preferred when the file has it and the unit makes sense
  let doppler = false;
  let v = vp;
  const withV = q.filter((x) => x.v != null).length;
  if (withV >= n * 0.8) {
    const ratios = [];
    for (let i = 0; i < n; i++) if (q[i].v != null && vp[i] > 3) ratios.push(q[i].v / vp[i]);
    if (ratios.length >= 5) {
      const r = median(ratios);
      const factor = [1, 3.6, 1.943844, 2.236936].find((f) => r / f > 0.75 && r / f < 1.3); // m/s, km/h, kn, mph
      if (factor) { v = Float64Array.from(q, (x, i) => (x.v != null ? x.v / factor : vp[i])); doppler = true; }
    }
  }

  // 4) remove spikes: a sample far from the median of its neighbours is a GPS glitch
  let spikes = 0;
  const out = new Float64Array(n);
  let lo = 0, hi = 0; // neighbours = everything within +-1.5 s (at least +-3 samples) -> spikes up to ~1.5 s long are removed at any logging rate
  for (let i = 0; i < n; i++) {
    while (t[lo] < t[i] - 1.5) lo++;
    while (hi < n && t[hi] <= t[i] + 1.5) hi++;
    const a0 = Math.max(0, Math.min(lo, i - 3)), a1 = Math.min(n, Math.max(hi, i + 4));
    const nb = [];
    for (let k = a0; k < a1; k++) nb.push(v[k]);
    const m = median(nb);
    const dev = median(nb.map((x) => Math.abs(x - m)));
    let x = v[i];
    if (Math.abs(x - m) > Math.max(2.5, 4 * 1.4826 * dev) || x > V_MAX) { x = Math.min(m, V_MAX); spikes++; }
    out[i] = x;
  }
  if (spikes > n * 0.25) throw new Error("GPS data look unreliable (too many errors)");
  const fast = Array.from(out).filter((x) => x > 28).length;
  if (fast > n * 0.2) throw new Error("Speeds are not realistic for a water sport");

  // 5) cumulative distance = integral of the cleaned speed (gaps over 5 s are not bridged)
  const d = new Float64Array(n);
  for (let i = 1; i < n; i++) {
    const dt = t[i] - t[i - 1];
    d[i] = d[i - 1] + (dt <= 5 ? 0.5 * (out[i - 1] + out[i]) * dt : 0);
  }

  // GP3S rule: max acceleration 5 m/s2 - a window containing a faster speed change is discarded (crash, GPS glitch)
  const accBad = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    const dt = i ? t[i] - t[i - 1] : 0;
    accBad[i + 1] = accBad[i] + (i && dt > 0 && dt <= 2 && Math.abs(out[i] - out[i - 1]) / dt > 5 ? 1 : 0);
  }
  const accOk = (i, j) => accBad[j + 1] - accBad[i + 1] === 0;

  // ---- exact windows (GPSResults "Interpolation"): window ends exactly T seconds / D metres after the start ----
  const interpD = (te, k) => d[k - 1] + ((d[k] - d[k - 1]) * (te - t[k - 1])) / (t[k] - t[k - 1]); // distance at time te between fixes k-1 and k
  const posAt = (te, k) => { const f = (te - ts[k - 1]) / (ts[k] - ts[k - 1] || 1); return [sx[k - 1] + (sx[k] - sx[k - 1]) * f, sy[k - 1] + (sy[k] - sy[k - 1]) * f]; };
  const kn = (x) => (x == null ? null : r2(x * KN));

  // speed over the time window of T seconds starting at fix i (null = not possible)
  let kt = 0, kt2 = 0;
  const timeWin = (i, T) => {
    if (doppler || T > 60) {
      const te = t[i] + T;
      if (kt <= i) kt = i + 1;
      while (kt < n && t[kt] < te) kt++;
      if (kt >= n) return null;
      if (t[kt] - t[i] > T * 1.5 + 1) return null;
      let v = (interpD(te, kt) - d[i]) / T;
      if (T <= 10 && i + 1 < n) { // must also hold when the window starts one fix later (kills one-fix spikes)
        const te2 = t[i + 1] + T;
        if (kt2 <= i + 1) kt2 = i + 2;
        while (kt2 < n && t[kt2] < te2) kt2++;
        if (kt2 < n && t[kt2] - t[i + 1] <= T * 1.5 + 1) { const v2 = (interpD(te2, kt2) - d[i + 1]) / T; if (v2 < v) v = v2; }
      }
      return accOk(i, kt) ? { v, j: kt } : null;
    }
    const one = (i0, ptr) => { // returns [speed, newPtr, endIndex]
      const te = ts[i0] + T; let k = Math.max(ptr, i0 + 1);
      while (k < n && ts[k] < te) k++;
      if (k >= n || ts[k] - ts[i0] > T * 1.5 + 1) return null;
      const [x, y] = posAt(te, k);
      return [Math.hypot(x - sx[i0], y - sy[i0]) / T, k];
    };
    const a = one(i, kt); if (!a) return null;
    kt = a[1] - 1 > i ? a[1] - 1 : i + 1;
    let v = a[0];
    if (T <= 10 && i + 1 < n) { // must also hold when the window starts one fix later (kills one-fix spikes)
      const b = one(i + 1, kt2); if (b) { kt2 = b[1] - 1 > i + 1 ? b[1] - 1 : i + 2; if (b[0] < v) v = b[0]; }
    }
    return accOk(i, Math.min(a[1], n - 1)) ? { v, j: a[1] } : null;
  };
  // speed over the next D metres starting at fix i
  let kd = 0;
  const distWin = (i, D, alpha) => {
    const target = d[i] + D;
    if (kd <= i) kd = i + 1;
    while (kd < n && d[kd] < target) kd++;
    if (kd >= n) return null;
    if (alpha && dist(i, kd) > 50) return null; // alpha: 500 m with a turn, start and finish within 50 m
    const te = t[kd - 1] + ((t[kd] - t[kd - 1]) * (target - d[kd - 1])) / (d[kd] - d[kd - 1] || 1);
    const dt = te - t[i];
    if (dt <= 0 || dt > (D / 2) * 3) return null;
    return accOk(i, kd) ? { v: D / dt, j: kd } : null;
  };
  const bestOf = (fn) => { let best = null; for (let i = 0; i < n; i++) { const r = fn(i); if (r === 'end') break; if (r && (best === null || r.v > best)) best = r.v; } return best; };
  const bestByTime = (T) => { kt = kt2 = 0; return bestOf((i) => { const r = timeWin(i, T); return r || (kt >= n ? "end" : null); }); };
  const bestByDist = (D, alpha) => { kd = 0; return bestOf((i) => { const r = distWin(i, D, alpha); return r || (kd >= n ? "end" : null); }); };

  // ---- legs (runs between turns): GPSResults "1/Leg" = only the best window of each run is listed ----
  const leg = new Int32Array(n);
  {
    const hd = new Float64Array(n);
    let a = 0, b = 0, last = 0;
    for (let i = 0; i < n; i++) {
      while (t[a] < t[i] - 3) a++;
      while (b < n - 1 && t[b] < t[i] + 3) b++;
      const dx = sx[b] - sx[a], dy = sy[b] - sy[a];
      if (Math.hypot(dx, dy) > 6) last = Math.atan2(dx, dy);
      hd[i] = last;
    }
    let id = 0, lastTurn = -1e9, k = 0;
    for (let i = 0; i < n; i++) {
      while (t[k] < t[i] - 8) k++;
      let df = Math.abs(hd[i] - hd[k]); if (df > Math.PI) df = 2 * Math.PI - df;
      if (df > 1.75 && t[i] - lastTurn > 12) { id++; lastTurn = t[i]; }
      leg[i] = id;
    }
  }

  // Best runs per window (top 5, non-overlapping, at most one per leg)
  const runs = {};
  const topRuns = (key, mode, size, count = 5) => {
    const cand = [];
    kt = kt2 = kd = 0;
    for (let i = 0; i < n; i++) {
      const r = mode === "t" ? timeWin(i, size) : distWin(i, size, false);
      if (!r) { if ((mode === "t" ? kt : kd) >= n) break; continue; }
      cand.push([r.v, i, r.j]);
    }
    cand.sort((a, b) => b[0] - a[0]);
    const picked = [], legs = new Set();
    for (const c of cand) {
      const L = leg[(c[1] + c[2]) >> 1];
      if (legs.has(L)) continue;
      if (picked.every((p) => c[2] <= p[1] || c[1] >= p[2])) { picked.push(c); legs.add(L); }
      if (picked.length >= count) break;
    }
    if (picked.length) runs[key] = picked.map(([v, i, j]) => ({ s: Math.round(t[i] - t[0]), e: Math.round(mode === "t" ? t[i] + size - t[0] : t[j] - t[0]), v: kn(v), d: Math.round(mode === "t" ? v * size : size) }));
  };
  topRuns("2s", "t", 2); topRuns("10s", "t", 10); topRuns("100m", "d", 100); topRuns("250m", "d", 250);
  topRuns("500m", "d", 500); topRuns("1000m", "d", 1000); topRuns("1852m", "d", 1852); topRuns("1h", "t", 3600, 1);

  // Track for map + chart: the speed of every point is the SAME 2 s window speed that max_2s is taken from.
  // Each stored point is the fastest one of its bucket, so the chart peak always equals max_2s.
  const v2 = new Float64Array(n);
  kt = kt2 = 0;
  for (let i = 0; i < n; i++) { const r = timeWin(i, 2); v2[i] = r ? r.v : i ? v2[i - 1] : 0; }
  const step = Math.max(1, Math.ceil(n / 1200));
  const track = [];
  for (let i = 0; i < n; i += step) {
    let m = i;
    for (let k = i; k < Math.min(n, i + step); k++) if (v2[k] > v2[m]) m = k;
    track.push([Math.round(q[m].lat * 1e5) / 1e5, Math.round(q[m].lon * 1e5) / 1e5, Math.round(v2[m] * KN * 10) / 10, Math.round(t[m] - t[0])]);
  }

  const res = {
    start: new Date(q[0].t).toISOString(),
    end: new Date(q[n - 1].t).toISOString(),
    creator: raw.creator || null,
    duration_s: Math.round(t[n - 1] - t[0]),
    distance_km: r2(d[n - 1] / 1000),
    max_peak: kn(bestByTime(1)), // top speed over a 1 s window
    max_2s: kn(bestByTime(2)),
    max_10s: kn(bestByTime(10)),
    best_hour: kn(bestByTime(3600)),
    best_mile: kn(bestByDist(1852, false)),
    best_alpha: kn(bestByDist(500, true)),
    track,
    runs,
    info: { doppler, spikes: spikes + jumps, badFix, points: n, interval: Math.round(rate * 10) / 10 },
  };
  if (res.max_2s == null) throw new Error("Track is too short");
  // GP3S has no separate 1 s peak: "Max" is the 2 s speed. Keep the chain 2 s >= 10 s >= 500 m >= 1 NM >= 1 h consistent.
  res.max_peak = res.max_2s;
  if (res.max_10s != null) res.max_10s = Math.min(res.max_10s, res.max_2s);
  if (res.best_alpha != null && res.max_10s != null) res.best_alpha = Math.min(res.best_alpha, res.max_10s);
  if (res.best_mile != null) res.best_mile = Math.min(res.best_mile, res.best_alpha ?? res.max_10s ?? res.max_2s);
  if (res.best_hour != null) res.best_hour = Math.min(res.best_hour, res.best_mile ?? res.max_10s ?? res.max_2s);
  return res;
}
