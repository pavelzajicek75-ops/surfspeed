// Demo mode: a tiny in-memory stand-in for the Supabase client, used when js/config.js is not filled in.
// Nothing is saved anywhere (reload = fresh sample data). Lets you click through the whole site.

const svg = (s) => "data:image/svg+xml;utf8," + encodeURIComponent(s);
const hsl = (h, s, l) => `hsl(${(h + 360) % 360},${s}%,${l}%)`;

function artPortrait(h) {
  return svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hsl(h, 75, 58)}"/><stop offset="1" stop-color="${hsl(h + 40, 80, 32)}"/></linearGradient></defs>
  <rect width="400" height="400" fill="url(#g)"/><circle cx="320" cy="70" r="44" fill="#fff" opacity=".25"/>
  <path d="M60 400C60 290 130 252 200 252S340 290 340 400Z" fill="#0a2a4a"/><circle cx="200" cy="165" r="64" fill="#f1c7a2"/>
  <path d="M136 150C140 96 262 96 264 150C240 128 160 128 136 150Z" fill="${hsl(h + 180, 80, 45)}"/><rect x="134" y="140" width="132" height="14" rx="7" fill="${hsl(h + 180, 80, 55)}"/>
  <circle cx="178" cy="172" r="5" fill="#0a2a4a"/><circle cx="222" cy="172" r="5" fill="#0a2a4a"/><path d="M178 198C192 212 208 212 222 198" stroke="#0a2a4a" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`);
}
function artGear(h) {
  return svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hsl(h, 30, 90)}"/><stop offset="1" stop-color="${hsl(h, 40, 70)}"/></linearGradient></defs>
  <rect width="800" height="600" fill="url(#g)"/><rect y="470" width="800" height="130" fill="${hsl(h, 35, 55)}" opacity=".5"/>
  <path d="M90 470C200 520 600 520 720 450C600 438 220 436 90 470Z" fill="#fff" stroke="${hsl(h, 70, 40)}" stroke-width="6"/>
  <path d="M170 478C300 500 560 496 680 456" stroke="${hsl(h + 180, 80, 50)}" stroke-width="10" fill="none"/>
  <line x1="410" y1="470" x2="400" y2="60" stroke="#445" stroke-width="9" stroke-linecap="round"/>
  <path d="M404 70C600 130 660 300 640 450L412 458Z" fill="${hsl(h + 180, 85, 55)}"/><path d="M410 200C540 215 620 250 650 290M410 320C520 330 600 360 640 390" stroke="#fff" stroke-width="12" fill="none" opacity=".85"/>
  <path d="M120 200l50 0 14 120-48 0z" fill="#445" opacity=".8"/><path d="M110 330C130 330 180 330 200 400L160 420Z" fill="${hsl(h, 70, 35)}"/></svg>`);
}
function artAction(h) {
  return svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 600"><defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hsl(h, 70, 55)}"/><stop offset="1" stop-color="${hsl(h + 20, 85, 88)}"/></linearGradient>
  <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hsl(190, 80, 42)}"/><stop offset="1" stop-color="${hsl(205, 85, 20)}"/></linearGradient></defs>
  <rect width="1000" height="600" fill="url(#sky)"/><circle cx="800" cy="130" r="70" fill="#fff" opacity=".6"/><circle cx="800" cy="130" r="40" fill="#fff"/>
  <rect y="340" width="1000" height="260" fill="url(#sea)"/>
  <path d="M0 360c120-20 200 20 330 0s210 20 330 0 230 20 340 0v30H0z" fill="#fff" opacity=".25"/>
  <path d="M0 430c150-26 250 26 400 0s250 26 400 0 150 20 200 6v40H0z" fill="#fff" opacity=".18"/>
  <path d="M230 470C330 500 640 500 760 440C640 428 340 430 230 470Z" fill="#fff"/>
  <line x1="500" y1="466" x2="486" y2="120" stroke="#e8f4fb" stroke-width="8" stroke-linecap="round"/>
  <path d="M490 126C680 170 730 320 716 440L498 452Z" fill="${hsl(h + 170, 90, 55)}"/><path d="M492 230C620 246 700 280 722 320" stroke="#fff" stroke-width="12" fill="none" opacity=".9"/>
  <g stroke="#0a2a4a" stroke-width="12" stroke-linecap="round" fill="none"><path d="M400 290L410 410L392 462"/><path d="M410 410L440 458"/><path d="M404 316L388 372"/><path d="M404 316L494 360"/></g>
  <circle cx="398" cy="262" r="20" fill="#0a2a4a"/>
  <g fill="#fff" opacity=".7"><circle cx="190" cy="480" r="12"/><circle cx="150" cy="500" r="8"/><circle cx="215" cy="508" r="7"/><circle cx="120" cy="486" r="5"/></g>
  <path d="M230 476C150 486 90 500 20 530" stroke="#fff" stroke-width="10" fill="none" opacity=".35" stroke-linecap="round"/></svg>`);
}

const daysAgo = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
const hoursAgo = (n) => new Date(Date.now() - n * 36e5).toISOString();

const RIDERS = [
  ["u1", "Tomáš Kovář", "CZ", "Nechranice", "Slalom nadšenec z Prahy. Jezdím hlavně večerní fouknutí a sbírám desetinky uzlů.", "Prkno 99 l slalom · plachta 5.8 m² · ploutev 28 cm", 200, true],
  ["u2", "Lena Müller", "DE", "Lake Garda", "Rychlé jízdy v ranním termickém větru. Miluju čisté gybe.", "Prkno 95 l · plachta 5.3 m² · ploutev 26 cm", 330, true],
  ["u3", "Marek Dvořák", "CZ", "Lipno", "Víkendový závodník, rád poradím s nastavením plachty.", "Prkno 110 l freerace · plachta 6.4 m² · ploutev 32 cm", 20, true],
  ["u4", "Sofia Rossi", "IT", "Torbole", "Ora z Garda je můj denní chleba.", "Prkno 88 l · plachta 4.7 m² · ploutev 24 cm", 280, true],
  ["u5", "Jonas Berg", "SE", "Skåne", "Severské bouřky = nejlepší speed.", "Prkno 80 l · plachta 4.2 m² · ploutev 22 cm", 160, true],
  ["u6", "Pierre Laurent", "FR", "Gruissan", "Tramontane a ploché moře. Co víc chtít.", "Prkno 90 l · plachta 5.0 m² · ploutev 25 cm", 10, true],
  ["u7", "Ewa Nowak", "PL", "Hel", "Zátoka Puck – ploché a rychlé.", "Prkno 105 l · plachta 5.9 m² · ploutev 30 cm", 300, true],
  ["u8", "Lukas Meier", "AT", "Neusiedl", "Nováček, ale učím se rychle!", "", 100, false],
];

function genTrack(seed) {
  const pts = [];
  let lat = 50.35 + seed * 0.004, lon = 13.35 + seed * 0.006;
  for (let run = 0; run < 7; run++) {
    const dir = run % 2 ? -1 : 1;
    for (let i = 0; i < 45; i++) {
      lat += dir * 0.00045;
      lon += 0.00018 + Math.sin(i / 7 + run) * 0.00006;
      const v = 14 + (seed % 5) * 2 + 14 * Math.sin((i / 45) * Math.PI) + Math.sin(i + run) * 1.2;
      pts.push([Math.round(lat * 1e5) / 1e5, Math.round(lon * 1e5) / 1e5, Math.round(v * 10) / 10]);
    }
    lon += 0.0006;
  }
  return pts;
}

export function createDemoClient() {
  const profiles = RIDERS.map(([id, name, cc, spot, bio, gear, h, full], i) => ({
    id, display_name: name, country: cc, home_spot: spot, bio: bio || null, gear_text: gear || null,
    avatar_url: artPortrait(h), photo_gear: full ? artGear(h) : null, photo_action: full ? artAction(h) : null,
    created_at: hoursAgo(500 - i * 40),
  }));
  const bases = [46.1, 44.9, 41.2, 43.4, 40.7, 45.2, 38.9, 27.4];
  const sessions = [];
  const dayList = [0, 1, 2, 3, 5, 9, 15, 22, 40, 60, 90, 120];
  let sid = 0;
  profiles.forEach((p, i) => {
    [0, 1, 2].forEach((k) => {
      if (i === 7 && k > 0) return;
      const d = dayList[(i * 3 + k * 5) % dayList.length];
      const base = bases[i] - k * 2.2 - (d > 30 ? 0.6 : 0);
      sessions.push({
        id: 100 + sid++, user_id: p.id, title: ["Evening blast", "Speed run", "Morning session"][k], location: p.home_spot, sport: "windsurf",
        session_date: daysAgo(d), created_at: hoursAgo(d * 24 + i), max_2s: +base.toFixed(2), max_10s: +(base - 1.6).toFixed(2),
        best_hour: i < 5 && k === 0 ? +(base - 15).toFixed(2) : null, best_mile: +(base - 4.1).toFixed(2), best_alpha: k === 1 ? +(base - 3.2).toFixed(2) : null,
        distance_km: +(40 + i * 9 + k * 11).toFixed(1), duration_s: 5400 + i * 600 + k * 900,
        photo_url: p.photo_action && k === 0 ? p.photo_action : null, track: genTrack(i * 3 + k),
      });
    });
  });
  // manual (no GPS) + big day samples
  const pf = (i) => profiles[i];
  sessions.push(
    { id: 900, user_id: "u2", title: "Storm day on the lake", location: pf(1).home_spot, sport: "windsurf", session_date: daysAgo(2), created_at: hoursAgo(40), source: "gpx", big_day: true, wind_avg: 28, wind_gust: 38, notes: "Konečně pořádná fouknutí – 5.0 plachta a skoro nešlo udržet prkno.", max_2s: 45.3, max_10s: 43.7, best_mile: 41.1, distance_km: 74.2, duration_s: 7200, photo_url: pf(1).photo_action, photos: [pf(1).photo_action, pf(1).photo_gear].filter(Boolean), track: genTrack(40) },
    { id: 901, user_id: "u3", title: "Big day Lipno", location: pf(2).home_spot, sport: "windsurf", session_date: daysAgo(4), created_at: hoursAgo(90), source: "manual", big_day: true, wind_avg: 25, wind_gust: 33, notes: "Hodinky zapomenuté doma, ale foukalo jako blázen. Měřeno podle kamarádova Garminu.", max_2s: 38.5, max_10s: null, photo_url: pf(2).photo_action, photos: [pf(2).photo_action, pf(2).photo_gear].filter(Boolean), track: null },
    { id: 902, user_id: "u4", title: "Večerní fofr bez GPS", location: pf(3).home_spot, sport: "foil", session_date: daysAgo(8), created_at: hoursAgo(190), source: "manual", big_day: false, wind_avg: 18, max_2s: 30.2, photos: [], photo_url: null, track: null },
  );
  const forum_threads = [
    { id: 1, user_id: "u2", category: "gear", title: "Jakou ploutev na 5.3 plachtu při 20+ uzlech?", body: "Ahoj, řeším velikost ploutve pro rychlé jízdy na plochém jezeře. Zatím jezdím 26 cm, ale prkno občas pouští. Co používáte vy?", created_at: hoursAgo(50), last_post_at: hoursAgo(3) },
    { id: 2, user_id: "u3", category: "spots", title: "Víkend na Lipně – kdo jede?", body: "Plánuju sobotu a neděli na Lipně, předpověď ukazuje 18–22 uzlů. Pokud někdo chce jet spolu a porovnat GPS, napište.", created_at: hoursAgo(30), last_post_at: hoursAgo(9) },
    { id: 3, user_id: "u1", category: "gps", title: "Garmin vs. telefon – rozdíly v maximálkách", body: "Měřil jsem stejnou session hodinkami a mobilem a 2s maximum se lišilo o 0,8 uzlu. Máte podobnou zkušenost?", created_at: hoursAgo(120), last_post_at: hoursAgo(70) },
    { id: 4, user_id: "u4", category: "tech", title: "Gybe při plném plynu – tipy", body: "Hledám tipy na rychlé gybe bez ztráty rychlosti. Máte nějaké drily?", created_at: hoursAgo(200), last_post_at: hoursAgo(200) },
  ];
  const forum_posts = [
    { id: 1, thread_id: 1, user_id: "u1", created_at: hoursAgo(40), body: "Na plochém jezeře by měla 28 cm sednout líp, zkus delší a hlavně zkontroluj trim plachty." },
    { id: 2, thread_id: 1, user_id: "u6", created_at: hoursAgo(20), body: "Potvrzuju, 28 cm u mě fungovala skvěle. A pozor na vzduchové bubliny u paty ploutve." },
    { id: 3, thread_id: 1, user_id: "u2", created_at: hoursAgo(3), body: "Díky, v sobotu to vyzkouším a napíšu výsledky 🙌" },
    { id: 4, thread_id: 2, user_id: "u1", created_at: hoursAgo(9), body: "Sobotu mám volnou, jedu! Dáme společnou session do žebříčku." },
    { id: 5, thread_id: 3, user_id: "u5", created_at: hoursAgo(70), body: "Telefony mívají horší anténu a vyšší šum, hodinky se Sirf/Doppler jsou přesnější." },
  ];
  // realistic amateur speeds (about 45-60 km/h): scale the sample numbers down
  sessions.forEach((x) => {
    ["max_2s", "max_10s", "best_hour", "best_mile", "best_alpha"].forEach((k) => { if (x[k] != null) x[k] = +(x[k] * 0.68).toFixed(2); });
    if (x.track && x.max_2s) { // keep the track consistent with the session maximum
      const m = Math.max(...x.track.map((q) => q[2])) || 1, f = (x.max_2s * 0.97) / m;
      x.track = x.track.map((q, i) => [q[0], q[1], +(q[2] * f).toFixed(1), i * 4]);
    }
  });
  // demo: plausible best-runs table built from the track
  sessions.forEach((x) => {
    if (!x.track || !x.max_2s) return;
    const idx = x.track.map((q, i) => [q[2], i]).sort((a, b) => b[0] - a[0]);
    const pick = []; for (const [v, i] of idx) { if (pick.every((p) => Math.abs(p[1] - i) > 8)) pick.push([v, i]); if (pick.length >= 5) break; }
    const top = pick[0][0] || 1, runs = {};
    [["2s", 2, 0, 1], ["10s", 10, 1.6, 1], ["100m", 8, 1.2, 100], ["250m", 17, 2.4, 250], ["500m", 33, 3.4, 500], ["1852m", 125, 6, 1852]].forEach(([k, sec, off, dm]) => {
      runs[k] = pick.map(([v, i]) => ({ s: x.track[i][3] - Math.round(sec / 2), e: x.track[i][3] + Math.round(sec / 2), v: +(x.max_2s - off - (top - v) * 0.8).toFixed(2), d: dm === 1 ? Math.round(sec * v * 0.51) : dm })).sort((a, b) => b.v - a.v);
    });
    x.runs = runs;
  });
  sessions.forEach((x) => { if (x.source !== "manual" && x.max_2s) x.max_peak = Math.round(x.max_2s * 106) / 100; });
  profiles.forEach((p) => { p.approved = true; p.created_at = p.created_at || hoursAgo(500); });
  profiles.find((p) => p.id === "u1").is_admin = true;
  profiles.push({ id: "u99", display_name: "Nový Člen", country: "CZ", home_spot: "Lipno", approved: false, created_at: hoursAgo(3) });
  sessions.forEach((x, i) => { x.sail_m2 = [4.7, 5.3, 6.2, 7.0][i % 4]; });
  profiles.forEach((x, i) => { x.weight_kg = [68, 75, 82, 90][i % 4]; });
  sessions.forEach((x) => { if (Array.isArray(x.track) && x.track.length) { const m = x.track[Math.floor(x.track.length / 2)]; x.lat = m[0]; x.lon = m[1]; } });
  const db = { profile_private: [], profiles, sessions, forum_threads, forum_posts, session_likes: [], session_comments: [{ id: 1, session_id: 900, user_id: "u2", body: "Pecka! Kolik jsi měl plachtu?", created_at: hoursAgo(5) }], teams: [{ id: 1, name: "Lipno Crew", description: "Rychlá parta z Lipna", created_by: "u1", created_at: hoursAgo(300) }], team_members: [{ team_id: 1, user_id: "u1" }, { team_id: 1, user_id: "u3" }, { team_id: 1, user_id: "u4" }], challenges: [{ id: 1, title: "Rychlost týdne", description: "Kdo za tento týden dosáhne nejvyšší rychlosti?", starts: daysAgo(3), ends: new Date(Date.now() + 4 * 864e5).toISOString().slice(0, 10) }], follows: [{ follower_id: "u1", followed_id: "u2" }], invites: [{ code: "demo2026", uses: 1, max_uses: 10, created_at: hoursAgo(20) }], reports: [{ id: 1, user_id: "u3", kind: "session", target_id: "901", reason: "Ruční zadání, pochybný údaj", resolved: false, created_at: hoursAgo(2) }] };
  const me = "u1";
  let nextId = 5000;
  const blobs = new Map();

  class Q {
    constructor(tbl) { Object.assign(this, { tbl, f: [], ord: null, lim: null, sel: "*", op: "select", payload: null, cnt: false, head: false, one: null }); }
    select(s = "*", o = {}) { this.sel = s; if (o.count) { this.cnt = true; this.head = !!o.head; } return this; }
    insert(p) { this.op = "insert"; this.payload = p; return this; }
    update(p) { this.op = "update"; this.payload = p; return this; }
    delete() { this.op = "delete"; return this; }
    eq(c, v) { this.f.push((r) => r[c] == v); return this; }
    ilike(c, pat) {
      const p = String(pat).replace(/\\([\\%_])/g, "$1").toLowerCase(), pre = p.startsWith("%"), suf = p.endsWith("%"), core = p.replace(/^%|%$/g, "");
      this.f.push((r) => { const v = String(r[c] ?? "").toLowerCase(); return pre && suf ? v.includes(core) : pre ? v.endsWith(core) : suf ? v.startsWith(core) : v === core; }); return this;
    }
    in(c, arr) { this.f.push((r) => arr.includes(r[c])); return this; }
    gte(c, v) { this.f.push((r) => r[c] >= v); return this; }
    lte(c, v) { this.f.push((r) => r[c] <= v); return this; }
    not(c) { this.f.push((r) => r[c] != null); return this; }
    order(c, { ascending = true } = {}) { this.ord = [c, ascending]; return this; }
    limit(n) { this.lim = n; return this; }
    maybeSingle() { this.one = "maybe"; return this; }
    single() { this.one = "single"; return this; }
    then(res, rej) { return Promise.resolve(this.run()).then(res, rej); }
    run() {
      const tbl = this.tbl;
      let rows = db[tbl];
      if (this.op === "insert") {
        const now = new Date().toISOString();
        const made = (Array.isArray(this.payload) ? this.payload : [this.payload]).map((pl) => ({ id: nextId++, created_at: now, ...(tbl === "forum_threads" ? { last_post_at: now } : {}), ...pl }));
        made.forEach((m) => db[tbl].unshift(m));
        const r = made[0];
        if (tbl === "forum_posts") { const th = db.forum_threads.find((x) => x.id == r.thread_id); if (th) th.last_post_at = now; }
        rows = made;
      } else {
        rows = rows.filter((r) => this.f.every((fn) => fn(r)));
        if (this.op === "update") rows.forEach((r) => Object.assign(r, this.payload));
        if (this.op === "delete") {
          db[tbl] = db[tbl].filter((r) => !rows.includes(r));
          if (tbl === "forum_threads") db.forum_posts = db.forum_posts.filter((p) => !rows.some((t) => t.id === p.thread_id));
          return { data: rows.map((r) => ({ id: r.id })), error: null };
        }
        if (this.op !== "select") return { data: null, error: null };
      }
      if (this.cnt && this.head) return { data: null, count: rows.length, error: null };
      if (this.ord) { const [c, asc] = this.ord; rows = [...rows].sort((a, b) => (a[c] > b[c] ? 1 : a[c] < b[c] ? -1 : 0) * (asc ? 1 : -1)); }
      if (this.lim) rows = rows.slice(0, this.lim);
      const out = rows.map((r) => {
        const o = { ...r };
        if (/profiles(!\w+)?\(/.test(this.sel) && this.tbl !== "profiles") o.profiles = db.profiles.find((p) => p.id === r.user_id) || null;
        if (this.sel.includes("profile_private")) o.profile_private = { email: (r.display_name || "user").toLowerCase().replace(/\W+/g, ".") + "@example.com" };
        if (this.sel.includes("forum_posts(count)")) o.forum_posts = [{ count: db.forum_posts.filter((p) => p.thread_id === r.id).length }];
        return o;
      });
      if (this.one) return { data: out[0] ?? null, error: this.one === "single" && !out[0] ? { message: "Not found" } : null };
      return { data: out, error: null };
    }
  }

  return {
    from: (tbl) => new Q(tbl),
    rpc: async () => ({ data: true, error: null }),
    auth: {
      getSession: async () => ({ data: { session: { user: { id: me } } } }),
      onAuthStateChange: () => ({ data: { subscription: {} } }),
      signOut: async () => {},
      signInWithPassword: async () => ({ error: null }),
      resetPasswordForEmail: async () => ({ error: null }),
      resend: async () => ({ error: null }),
      updateUser: async () => ({ error: null }),
      signUp: async () => ({ data: { session: {} }, error: null }),
    },
    storage: {
      from: () => ({
        upload: async (path, blob) => { blobs.set(path, blob); return { error: null }; },
        getPublicUrl: (path) => ({ data: { publicUrl: URL.createObjectURL(blobs.get(path)) } }),
      }),
    },
  };
}
