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

// Parses GPX text into [{lat, lon, t(ms)}]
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
    pts.push({ lat: +lat[1], lon: +lon[1], t });
  }
  return pts;
}

// Parses Garmin/Strava TCX text into [{lat, lon, t(ms)}]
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
    if (!Number.isNaN(t)) pts.push({ lat: +la[1], lon: +lo[1], t });
  }
  return pts;
}

// GPX or TCX, detected from the content
export function parseTrack(text) {
  return /<TrainingCenterDatabase|<Trackpoint>/.test(text) ? parseTCX(text) : parseGPX(text);
}

const r2 = (x) => (x == null ? null : Math.round(x * 100) / 100);

// Returns best speeds in knots, distance in km, and a downsampled track.
export function analyze(raw) {
  const p = [];
  for (const x of raw) {
    const last = p[p.length - 1];
    if (!last || x.t > last.t) p.push(x);
  }
  if (p.length < 10) throw new Error("Track is too short");

  const n = p.length;
  const t = new Float64Array(n);
  const d = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    t[i] = p[i].t / 1000;
    if (i) {
      const seg = haversine(p[i - 1], p[i]);
      const v = seg / (t[i] - t[i - 1]);
      d[i] = d[i - 1] + (v > 50 ? 0 : seg); // ignore GPS glitches > 50 m/s
    }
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
      const v = (d[j] - d[i]) / dt;
      if (best === null || v > best) best = v;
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
      if (alpha && haversine(p[i], p[j]) > 50) continue;
      const dt = t[j] - t[i];
      if (dt <= 0 || dt > (D / 2) * 3) continue; // gap / too slow to be real
      const v = (d[j] - d[i]) / dt;
      if (best === null || v > best) best = v;
    }
    return best;
  };

  const kn = (v) => (v == null ? null : r2(v * KN));

  // Downsampled track with 2 s smoothed speed, max ~1200 points
  const step = Math.max(1, Math.ceil(n / 1200));
  const track = [];
  let k = 0;
  for (let i = 0; i < n; i += step) {
    if (k < i) k = i;
    while (k < n - 1 && t[k] - t[i] < 2) k++;
    let v = 0;
    if (k > i) v = (d[k] - d[i]) / (t[k] - t[i]);
    else if (i > 0) v = (d[i] - d[i - 1]) / (t[i] - t[i - 1]);
    track.push([
      Math.round(p[i].lat * 1e5) / 1e5,
      Math.round(p[i].lon * 1e5) / 1e5,
      Math.round(v * KN * 10) / 10,
    ]);
  }

  return {
    start: new Date(p[0].t).toISOString(),
    duration_s: Math.round(t[n - 1] - t[0]),
    distance_km: r2(d[n - 1] / 1000),
    max_peak: kn(bestByTime(1)), // top speed over a 1 s window
    max_2s: kn(bestByTime(2)),
    max_10s: kn(bestByTime(10)),
    best_hour: kn(bestByTime(3600)),
    best_mile: kn(bestByDist(1852, false)),
    best_alpha: kn(bestByDist(500, true)), // 500 m run, start/end within 50 m
    track,
  };
}
