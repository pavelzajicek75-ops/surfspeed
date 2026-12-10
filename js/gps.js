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

const r2 = (x) => (x == null ? null : Math.round(x * 100) / 100);

// Physical limit: fastest windsurf/kite/foil runs are ~56 kn (29 m/s). Anything above 33 m/s (64 kn) is a GPS error.
const V_MAX = 33;
const median = (a) => { const b = [...a].sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };

// Returns best speeds in knots, distance in km, a downsampled track and an "info" block about data quality.
export function analyze(raw) {
  // 1) sort, drop duplicate times and poor-quality fixes
  const sorted = [...raw].sort((a, b) => a.t - b.t);
  const p = [];
  let badFix = 0;
  for (const x of sorted) {
    if ((x.hdop != null && x.hdop > 6) || (x.sat != null && x.sat < 4)) { badFix++; continue; }
    const last = p[p.length - 1];
    if (!last || x.t > last.t) p.push(x);
  }
  if (p.length < 10) throw new Error("Track is too short");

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
  const W = 3;
  for (let i = 0; i < n; i++) {
    const nb = [];
    for (let k = Math.max(0, i - W); k <= Math.min(n - 1, i + W); k++) nb.push(v[k]);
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

  const bestByTime = (T) => {
    let best = null;
    let j = 0;
    for (let i = 0; i < n; i++) {
      if (j < i) j = i;
      while (j < n && t[j] - t[i] < T) j++;
      if (j >= n) break;
      const dt = t[j] - t[i];
      if (dt > T * 1.5 + 1) continue; // data gap
      const x = doppler || T > 60 ? (d[j] - d[i]) / dt : dist(i, j) / (ts[j] - ts[i]); // short windows: straight-line distance, noise-free
      if (best === null || x > best) best = x;
    }
    return best;
  };

  const bestByDist = (D, alpha) => {
    let best = null;
    let j = 0;
    for (let i = 0; i < n; i++) {
      if (j < i) j = i;
      while (j < n && d[j] - d[i] < D) j++;
      if (j >= n) break;
      if (alpha && dist(i, j) > 50) continue; // alpha: 500 m run with a turn, start and finish within 50 m
      const dt = t[j] - t[i];
      if (dt <= 0 || dt > (D / 2) * 3) continue; // gap / too slow to be real
      const x = (d[j] - d[i]) / dt;
      if (best === null || x > best) best = x;
    }
    return best;
  };

  const kn = (x) => (x == null ? null : r2(x * KN));

  // Downsampled track with 2 s smoothed speed, max ~1200 points
  const step = Math.max(1, Math.ceil(n / 1200));
  const track = [];
  let k = 0;
  for (let i = 0; i < n; i += step) {
    if (k < i) k = i;
    while (k < n - 1 && t[k] - t[i] < 2) k++;
    let x = 0;
    if (k > i) x = (d[k] - d[i]) / (t[k] - t[i]);
    else x = out[i];
    track.push([Math.round(q[i].lat * 1e5) / 1e5, Math.round(q[i].lon * 1e5) / 1e5, Math.round(x * KN * 10) / 10]);
  }

  const res = {
    start: new Date(q[0].t).toISOString(),
    duration_s: Math.round(t[n - 1] - t[0]),
    distance_km: r2(d[n - 1] / 1000),
    max_peak: kn(bestByTime(1)), // top speed over a 1 s window
    max_2s: kn(bestByTime(2)),
    max_10s: kn(bestByTime(10)),
    best_hour: kn(bestByTime(3600)),
    best_mile: kn(bestByDist(1852, false)),
    best_alpha: kn(bestByDist(500, true)),
    track,
    info: { doppler, spikes: spikes + jumps, badFix, points: n },
  };
  if (res.max_2s == null) throw new Error("Track is too short");
  return res;
}
