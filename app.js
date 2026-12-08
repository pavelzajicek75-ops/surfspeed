import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";
import { parseGPX, analyze } from "./gps.js";

/* ---------- i18n ---------- */
const TXT = {
  en: {
    choose_photo: "Choose photo",
    by: "Created by Zajda", riders: "Riders", forum: "Forum", meet: "Meet the riders", how: "How it works",
    step1t: "Record", step1d: "Wear a GPS watch or use a phone app that exports GPX.",
    step2t: "Upload", step2d: "Drop your GPX file – the analysis runs right in your browser.",
    step3t: "Compete", step3d: "Climb the rankings, share photos and talk gear in the forum.",
    edit_profile: "Edit profile", save_profile: "Save profile", bio: "About me", home_spot: "Home spot", gear_text: "My gear (board, sail, fin…)",
    ph_me: "Me", ph_gear: "My gear", ph_action: "In action", photos_hint: "Add up to 3 photos: yourself, your gear and you in action.",
    forum_login: "The forum is for registered riders only. Please sign in.", new_thread: "Start a new topic", topic_title: "Title", message: "Message",
    category: "Category", post_topic: "Post topic", reply: "Reply", send: "Send", replies: "replies", back_forum: "← Back to forum",
    cat_general: "General", cat_gear: "Gear", cat_spots: "Spots & trips", cat_tech: "Technique", cat_gps: "GPS & tracking",
    delete_post: "Delete", confirm_post_del: "Delete this message?", profile: "Profile",
    demo_banner: "DEMO mode – sample data, nothing is saved. Connect Supabase in js/config.js to go live.",
    tagline: "GPS speed tracking for windsurfers", podium: "Fastest this year", surfers: "Surfers", sessions_count: "Sessions", top_speed: "Top speed", photo: "Photo (optional)", change_avatar: "Change photo", gallery: "Photos",
    rankings: "Rankings", upload: "Post session", info: "Info", login: "Login", logout: "Logout",
    hero_title: "How fast are you?", hero_text: "Upload a GPS session, see your 2 s, 10 s and nautical mile speeds and take a spot on the podium.",
    up_gps: "GPS file", up_manual: "Without GPS", gps_hint: "Verified – speeds are calculated from your track and count in the main rankings.",
    manual_hint: "Self-reported – no track, so it is shown with a “self-reported” tag and is NOT in the main GPS rankings. Great for sharing a big day with photos.",
    verified: "GPS verified", self_reported: "Self-reported", max_speed: "Top speed (kn)", max10_opt: "10 s average (kn, optional)", wind_avg: "Average wind (kn)", wind_gust: "Gusts (kn)",
    big_day: "Big day – it really blew!", big_day_hint: "Shows your photos in the Big days section on the home page.", notes: "Notes (optional)", photos_multi: "Photos (up to 3)", bigdays: "Big days", bigdays_sub: "When it really blew",
    src: "Source", src_gps: "GPS verified", src_manual: "Self-reported", wind: "Wind", speed_needed: "Enter the top speed.", too_fast: "Speed looks unrealistic (max 70 kn).",
    admin: "Admin", admin_title: "Account approval", admin_pending: "Waiting for approval", admin_approved: "Approved members", approve: "Approve", block: "Block", unblock: "Revoke",
    pending_banner: "Your account is waiting for approval by the administrator. You can fill in your profile; posting and the forum unlock after approval.", pending_msg: "Available after the administrator approves your account.",
    adm_members: "Members", adm_sessions: "Sessions", adm_threads: "Forum topics", adm_bigdays: "Big days", adm_latest_sessions: "Latest sessions", adm_latest_threads: "Latest forum topics", del: "Delete", confirm_del: "Delete permanently?", adm_users: "Members",
    joined: "Joined", nobody_pending: "Nobody is waiting.", admin_only: "Administrators only.", is_admin_tag: "admin",
    explore: "Explore rankings", top_year: "Top 10 – year", top_month: "Top 10 – month", latest: "Latest sessions",
    rank: "#", name: "Name", cc: "Country", speed: "Speed (kn)", date: "Date", distance: "Distance (km)",
    metric: "Category", period: "Period", sport: "Sport", all_time: "All time", year: "This year", month: "This month",
    country_filter: "Country (e.g. CZ)", empty: "Nothing here yet.", loading: "Loading…",
    email: "E-mail", password: "Password (min. 6 chars)", display_name: "Display name", country_code: "Country code (CZ, DE…)",
    signin: "Sign in", signup: "Create account", have_acc: "Already have an account?", no_acc: "New here?",
    check_mail: "Account created. If e-mail confirmation is enabled, check your inbox, then sign in.",
    choose_file: "Choose a GPX file", title: "Title", location: "Location", save: "Save session",
    parsed: "Analysis", saved: "Session saved!", login_first: "Please sign in to post a session.",
    setup_needed: "Supabase is not configured yet. Edit js/config.js (see README).",
    delete: "Delete session", confirm_del: "Delete this session?", best_of: "Best session per surfer",
    max_peak: "Max (peak)", max_2s: "2 s", max_10s: "10 s", best_hour: "1 hour", best_mile: "Nautical mile", best_alpha: "Alpha 500", distance_km: "Distance",
    duration: "Duration", sessions_of: "Sessions", pbs: "Personal bests", not_found: "Not found.",
    track_speed: "Speed along the track", all: "All", short: "GPX file too short or has no timestamps.",
    info_title: "How it works",
    info_body: [
      "1. Record your session with a GPS watch or phone app that exports GPX (Garmin, Coros, Locosys, GPSResults, Woosh…).",
      "2. Create an account and post the GPX file. The analysis runs in your browser – only the results and a light version of the track are stored.",
      "3. Your best 2 s, 10 s, 1 hour, nautical mile, Alpha 500 and distance appear in the rankings.",
      "Speeds are computed from positions (haversine). Alpha 500 is approximated: a 500 m run whose start and end are within 50 m of each other.",
    ],
  },
  cs: {
    choose_photo: "Vybrat fotku",
    by: "Vytvořil Zajda", riders: "Jezdci", forum: "Diskuse", meet: "Poznej jezdce", how: "Jak to funguje",
    step1t: "Zaznamenej", step1d: "Použij GPS hodinky nebo mobilní aplikaci s exportem GPX.",
    step2t: "Nahraj", step2d: "Přetáhni GPX soubor – analýza běží přímo v tvém prohlížeči.",
    step3t: "Soutěž", step3d: "Šplhej v žebříčcích, sdílej fotky a probírej vybavení v diskusi.",
    edit_profile: "Upravit profil", save_profile: "Uložit profil", bio: "O mně", home_spot: "Domovský spot", gear_text: "Moje vybavení (prkno, plachta, ploutev…)",
    ph_me: "Já", ph_gear: "Můj materiál", ph_action: "V akci", photos_hint: "Přidej až 3 fotky: sebe, svůj materiál a sebe v akci.",
    forum_login: "Diskuse je jen pro registrované jezdce. Přihlas se prosím.", new_thread: "Nové téma", topic_title: "Název tématu", message: "Zpráva",
    category: "Kategorie", post_topic: "Přidat téma", reply: "Odpovědět", send: "Odeslat", replies: "odpovědí", back_forum: "← Zpět do diskuse",
    cat_general: "Obecné", cat_gear: "Vybavení", cat_spots: "Spoty a výlety", cat_tech: "Technika", cat_gps: "GPS a měření",
    delete_post: "Smazat", confirm_post_del: "Smazat tuto zprávu?", profile: "Profil",
    demo_banner: "DEMO režim – ukázková data, nic se neukládá. Pro ostrý provoz propoj Supabase v js/config.js.",
    tagline: "GPS měření rychlosti pro windsurfaře", podium: "Nejrychlejší letos", surfers: "Surfařů", sessions_count: "Session", top_speed: "Nejvyšší rychlost", photo: "Fotka (volitelné)", change_avatar: "Změnit fotku", gallery: "Fotky",
    rankings: "Žebříčky", upload: "Přidat session", info: "Info", login: "Přihlásit", logout: "Odhlásit",
    hero_title: "Jak rychlý jsi?", hero_text: "Nahraj GPS session, zjisti své 2 s, 10 s i námořní míli a vyšplhej na stupně vítězů.",
    up_gps: "GPS soubor", up_manual: "Bez GPS", gps_hint: "Ověřeno – rychlosti se počítají z tvé stopy a započítávají se do hlavních žebříčků.",
    manual_hint: "Zadáno ručně – bez stopy, proto má štítek „zadáno ručně“ a NEZAPOČÍTÁVÁ se do hlavních GPS žebříčků. Ideální pro sdílení big day s fotkami.",
    verified: "GPS ověřeno", self_reported: "Zadáno ručně", max_speed: "Maximální rychlost (kn)", max10_opt: "Průměr 10 s (kn, nepovinné)", wind_avg: "Průměrný vítr (kn)", wind_gust: "Nárazy (kn)",
    big_day: "Big day – opravdu foukalo!", big_day_hint: "Tvoje fotky se ukážou v sekci Big days na úvodní straně.", notes: "Poznámky (nepovinné)", photos_multi: "Fotky (až 3)", bigdays: "Big days", bigdays_sub: "Když opravdu foukalo",
    src: "Zdroj", src_gps: "GPS ověřeno", src_manual: "Zadáno ručně", wind: "Vítr", speed_needed: "Zadej maximální rychlost.", too_fast: "Rychlost vypadá nereálně (max 70 kn).",
    admin: "Správa", admin_title: "Schvalování účtů", admin_pending: "Čekají na schválení", admin_approved: "Schválení členové", approve: "Schválit", block: "Zablokovat", unblock: "Odebrat schválení",
    pending_banner: "Tvůj účet čeká na schválení správcem. Profil si můžeš vyplnit; přidávání session a fórum se odemknou po schválení.", pending_msg: "Bude dostupné po schválení účtu správcem.",
    adm_members: "Členů", adm_sessions: "Session", adm_threads: "Témat ve fóru", adm_bigdays: "Big days", adm_latest_sessions: "Poslední session", adm_latest_threads: "Poslední témata ve fóru", del: "Smazat", confirm_del: "Smazat nenávratně?", adm_users: "Členové",
    joined: "Registrace", nobody_pending: "Nikdo nečeká.", admin_only: "Jen pro správce.", is_admin_tag: "správce",
    explore: "Zobrazit žebříčky", top_year: "Top 10 – rok", top_month: "Top 10 – měsíc", latest: "Poslední session",
    rank: "#", name: "Jméno", cc: "Země", speed: "Rychlost (kn)", date: "Datum", distance: "Vzdálenost (km)",
    metric: "Kategorie", period: "Období", sport: "Sport", all_time: "Celkově", year: "Tento rok", month: "Tento měsíc",
    country_filter: "Země (např. CZ)", empty: "Zatím tu nic není.", loading: "Načítám…",
    email: "E-mail", password: "Heslo (min. 6 znaků)", display_name: "Zobrazované jméno", country_code: "Kód země (CZ, DE…)",
    signin: "Přihlásit se", signup: "Vytvořit účet", have_acc: "Už máš účet?", no_acc: "Jsi tu poprvé?",
    check_mail: "Účet vytvořen. Pokud je zapnuté potvrzení e-mailem, zkontroluj schránku a pak se přihlas.",
    choose_file: "Vyber GPX soubor", title: "Název", location: "Místo", save: "Uložit session",
    parsed: "Analýza", saved: "Session uložena!", login_first: "Pro přidání session se přihlas.",
    setup_needed: "Supabase ještě není nastaven. Uprav js/config.js (viz README).",
    delete: "Smazat session", confirm_del: "Opravdu smazat tuto session?", best_of: "Nejlepší session každého surfaře",
    max_peak: "Max (špička)", max_2s: "2 s", max_10s: "10 s", best_hour: "1 hodina", best_mile: "Námořní míle", best_alpha: "Alpha 500", distance_km: "Vzdálenost",
    duration: "Délka", sessions_of: "Session", pbs: "Osobní rekordy", not_found: "Nenalezeno.",
    track_speed: "Rychlost podél trasy", all: "Vše", short: "GPX soubor je příliš krátký nebo nemá časové značky.",
    info_title: "Jak to funguje",
    info_body: [
      "1. Zaznamenej session v GPS hodinkách nebo mobilní aplikaci, která umí export GPX (Garmin, Coros, Locosys, GPSResults, Woosh…).",
      "2. Vytvoř si účet a nahraj GPX soubor. Analýza běží přímo v prohlížeči – ukládají se jen výsledky a odlehčená trasa.",
      "3. Tvoje nejlepší 2 s, 10 s, 1 hodina, námořní míle, Alpha 500 a vzdálenost se objeví v žebříčcích.",
      "Rychlosti se počítají z poloh (haversine). Alpha 500 je aproximace: úsek 500 m, jehož začátek a konec jsou od sebe nejvýš 50 m.",
    ],
  },
};
let lang =
  localStorage.getItem("lang") ||
  ((navigator.language || "en").toLowerCase().startsWith("cs") ? "cs" : "en");
const t = (k) => TXT[lang][k] ?? TXT.en[k] ?? k;

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const app = $("#app");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (n, d = 2) => (n == null ? "–" : Number(n).toFixed(d));
/* speed units: data is stored in knots, converted only for display */
const UNITS = { kmh: { f: 1.852, l: "km/h", max: 120 }, kn: { f: 1, l: "kn", max: 60 }, mph: { f: 1.15078, l: "mph", max: 72 } };
let unit = (() => { try { const u = localStorage.getItem("unit"); return UNITS[u] ? u : "kmh"; } catch { return "kmh"; } })();
const F = () => UNITS[unit].f;
const ul = () => UNITS[unit].l;
const SPEED_KEYS = ["max_peak", "max_2s", "max_10s", "best_hour", "best_mile", "best_alpha"];
const sp = (kn, d = 2) => (kn == null ? "–" : fmt(kn * F(), d));          // knots -> display unit
const sv = (k, v, d = 2) => (SPEED_KEYS.includes(k) ? sp(v, d) : fmt(v, d)); // by metric key
const toKn = (v) => v / F();                                              // display unit -> knots
const flag = (cc) =>
  cc && /^[A-Za-z]{2}$/.test(cc)
    ? String.fromCodePoint(...[...cc.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65))
    : "🏳️";
const METRICS = ["max_peak", "max_2s", "max_10s", "best_hour", "best_mile", "best_alpha", "distance_km"];
const SPORTS = ["windsurf", "foil", "wing", "kite"];
const secToHMS = (s) => `${Math.floor(s / 3600)}h ${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}m`;

const configured = !SUPABASE_URL.includes("YOUR-PROJECT");
const DEMO = !configured;
let sb;
/*SB_INIT*/
if (configured) {
  const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
  sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} else {
  const { createDemoClient } = await import("./demo.js");
  sb = createDemoClient();
}
/*END_SB_INIT*/
let user = null;
let me = null; // own profile row (approved / is_admin)
let pendingCount = 0;
const isApproved = () => !!me && me.approved !== false;
const isAdmin = () => !!me && !!me.is_admin;
async function loadMe() {
  me = null; pendingCount = 0;
  if (!user) return;
  const { data } = await sb.from("profiles").select("id,approved,is_admin").eq("id", user.id).maybeSingle();
  me = data || null;
  if (isAdmin()) { const r = await sb.from("profiles").select("id").eq("approved", false); pendingCount = r.data?.length || 0; }
}

/* ---------- visuals ---------- */
const gaugeSvg = () => {
  const GMAX = UNITS[unit].max;
  let ticks = "";
  for (let k = 0; k <= 12; k++) {
    const a = ((135 + (270 * k) / 12) * Math.PI) / 180, big = k % 2 === 0;
    const px = (r) => (200 + r * Math.cos(a)).toFixed(1);
    const py = (r) => (200 + r * Math.sin(a)).toFixed(1);
    const r2 = big ? 130 : 138;
    ticks += `<line class="g-tick${big ? " big" : ""}" x1="${px(146)}" y1="${py(146)}" x2="${px(r2)}" y2="${py(r2)}"/>`;
    if (big) ticks += `<text class="g-num" x="${px(112)}" y="${(+py(112) + 5).toFixed(1)}">${Math.round((k * GMAX) / 12)}</text>`;
  }
  return `<svg viewBox="0 0 400 400" aria-hidden="true">
    <defs><linearGradient id="gg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff5a1f"/></linearGradient></defs>
    ${ticks}
    <path class="g-track" d="M81.2 318.8 A168 168 0 1 1 318.8 318.8"/>
    <path class="g-fill" d="M81.2 318.8 A168 168 0 1 1 318.8 318.8"/>
    <g class="g-tip"><circle cx="200" cy="32" r="13"/><circle cx="200" cy="32" r="5"/></g>
  </svg>`;
};
const streaksHtml = (n = 18) =>
  Array.from({ length: n }, () => `<i style="--y:${(Math.random() * 100).toFixed(1)}%;--w:${(80 + Math.random() * 280) | 0}px;--d:${(1.5 + Math.random() * 3.3).toFixed(2)}s;--s:${(-Math.random() * 5).toFixed(2)}s;--o:${(0.15 + Math.random() * 0.3).toFixed(2)}"></i>`).join("");
const initial = (n) => esc((n || "?").trim().charAt(0).toUpperCase());
const avatar = (p, size = "") =>
  p?.avatar_url
    ? `<img class="av ${size}" src="${esc(p.avatar_url)}" alt="">`
    : `<span class="av ${size}">${initial(p?.display_name)}</span>`;
const cover = (url, id) =>
  url
    ? `<img class="cover-img" loading="lazy" src="${esc(url)}" alt="">`
    : `<div class="cover-art" style="--h:${(Number(id) * 47) % 360}"></div>`;

async function shrinkImage(file, max = 1600) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * k);
  c.height = Math.round(bmp.height * k);
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
  return await new Promise((res) => c.toBlob(res, "image/jpeg", 0.82));
}
async function uploadPhoto(file, max = 1600) {
  const blob = await shrinkImage(file, max);
  const path = `${user.id}/${Date.now()}.jpg`;
  const { error } = await sb.storage.from("photos").upload(path, blob, { contentType: "image/jpeg" });
  if (error) throw error;
  return sb.storage.from("photos").getPublicUrl(path).data.publicUrl;
}

/* ---------- data ---------- */
function periodRange(period) {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  if (period === "year") return [`${y}-01-01`, `${y}-12-31`];
  if (period === "month") {
    const last = new Date(y, m + 1, 0).getDate();
    const mm = String(m + 1).padStart(2, "0");
    return [`${y}-${mm}-01`, `${y}-${mm}-${last}`];
  }
  return [null, null];
}

async function fetchRanking({ metric, period = "all", sport = "", country = "", source = "gpx", limit = 10 }) {
  let q = sb
    .from("sessions")
    .select(`id,user_id,session_date,source,${metric},profiles(display_name,country,avatar_url)`)
    .not(metric, "is", null)
    .order(metric, { ascending: false })
    .limit(400);
  const [from, to] = periodRange(period);
  if (from) q = q.gte("session_date", from).lte("session_date", to);
  if (sport) q = q.eq("sport", sport);
  const { data, error } = await q;
  if (error) throw error;
  const seen = new Set();
  const out = [];
  for (const r of data) {
    if ((r.source || "gpx") !== source) continue;
    if (country && (r.profiles?.country || "").toUpperCase() !== country.toUpperCase()) continue;
    if (seen.has(r.user_id)) continue;
    seen.add(r.user_id);
    out.push(r);
    if (out.length >= limit) break;
  }
  return out;
}

const srcTag = (r) => ((r.source || "gpx") === "manual" ? `<span class="tag self">${t("self_reported")}</span>` : `<span class="tag ok">${t("verified")}</span>`);
const galleryOf = (r) => [...new Set([...(r.photos || []), r.photo_url].filter(Boolean))];
function bigDayCard(r) {
  const ph = galleryOf(r);
  return `<a class="pcard big" href="#/session/${r.id}">${cover(ph[0], r.id)}
    <div class="badge">${r.wind_avg ? sp(r.wind_avg, 0) + (r.wind_gust ? "–" + sp(r.wind_gust, 0) : "") + " " + ul() : "💨"}</div>
    <div class="pinfo"><div class="who">${avatar(r.profiles)}<b>${esc(r.profiles?.display_name || "?")}</b> ${flag(r.profiles?.country)}</div>
    <small>${esc(r.title || r.sport)} · ${esc(r.location || r.session_date)}</small></div></a>`;
}

function rankTable(rows, metric) {
  if (!rows.length) return `<p class="muted">${t("empty")}</p>`;
  const max = Math.max(...rows.map((r) => r[metric] || 0)) || 1;
  return `<table class="rank"><thead><tr><th>${t("rank")}</th><th>${t("name")}</th><th>${t("cc")}</th><th>${metric === "distance_km" ? "km" : ul()}</th><th>${t("date")}</th></tr></thead><tbody>
  ${rows.map((r, i) => `<tr>
    <td class="rk-n">${i + 1}</td>
    <td><div class="who">${avatar(r.profiles)}<a href="#/user/${r.user_id}">${esc(r.profiles?.display_name || "?")}</a></div></td>
    <td>${flag(r.profiles?.country)}</td>
    <td class="num"><div class="bar"><span class="trk"><i style="--w:${(((r[metric] || 0) / max) * 100).toFixed(1)}%"></i></span><a href="#/session/${r.id}">${sv(metric, r[metric])}</a></div></td>
    <td class="muted">${esc(r.session_date)}</td></tr>`).join("")}</tbody></table>`;
}

/* ---------- nav ---------- */
function renderNav() {
  const h = location.hash || "#/";
  const link = (href, label) => `<a href="${href}" class="${h.startsWith(href) && (href !== "#/" || h === "#/") ? "active" : ""}">${label}</a>`;
  $("#nav").innerHTML = `
    ${link("#/rankings", t("rankings"))}
    ${link("#/riders", t("riders"))}
    ${link("#/forum", t("forum"))}
    ${link("#/upload", t("upload"))}
    ${link("#/info", t("info"))}
    ${isAdmin() ? link("#/admin", t("admin") + (pendingCount ? ` <span class="cnt">${pendingCount}</span>` : "")) : ""}
    ${user ? `<a href="#/user/${user.id}">👤</a><button class="link" id="logout">${t("logout")}</button>` : link("#/login", t("login"))}
    <button class="link" id="unit" title="Units">${ul()}</button>
    <span class="lang" role="group" aria-label="Language"><button data-l="cs" class="${lang === "cs" ? "on" : ""}">CZ</button><button data-l="en" class="${lang === "en" ? "on" : ""}">EN</button></span>`;
  $$("#nav .lang button").forEach((b) => (b.onclick = () => { lang = b.dataset.l; localStorage.setItem("lang", lang); document.documentElement.lang = lang; route(); }));
  const ft = $("footer"); if (ft) ft.innerHTML = lang === "cs" ? "Vytvořil <b>Zajda</b> · SpeedLog · rychlost v km/h, uzlech nebo mph · zdarma &amp; open" : "Made by <b>Zajda</b> · SpeedLog · speeds in km/h, kn or mph · free &amp; open";
  $("#unit").onclick = () => { const o = Object.keys(UNITS); unit = o[(o.indexOf(unit) + 1) % o.length]; try { localStorage.setItem("unit", unit); } catch {} route(); };
  const lo = $("#logout");
  if (lo) lo.onclick = async () => { await sb.auth.signOut(); location.hash = "#/"; };
}

/* ---------- pages ---------- */
function podiumHtml(rows) {
  if (!rows.length) return `<p class="muted">${t("empty")}</p>`;
  const cls = ["gold", "silver", "bronze"];
  return [1, 0, 2].filter((i) => rows[i]).map((i) => {
    const r = rows[i];
    return `<a class="pod ${cls[i]}" href="#/session/${r.id}"><span class="rk">${i + 1}</span>${avatar(r.profiles, "lg")}
      <div class="pn">${flag(r.profiles?.country)} ${esc(r.profiles?.display_name || "?")}</div>
      <div class="pv">${sp(r.max_2s)}<small> ${ul()}</small></div></a>`;
  }).join("");
}

function countUp(el, dur = 900) {
  const to = +el.dataset.n, d = to % 1 ? 2 : 0, t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / dur);
    el.textContent = (to * (1 - Math.pow(1 - k, 3))).toFixed(d);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const hashHue = (s) => [...String(s)].reduce((a, c) => a + c.charCodeAt(0) * 37, 0) % 360;
const riderCard = (p) => `<a class="rider" href="#/user/${p.id}">
  <div class="rider-bg">${p.photo_action ? `<img src="${esc(p.photo_action)}" alt="" loading="lazy">` : `<div class="cover-art" style="--h:${hashHue(p.id)}"></div>`}</div>
  <div class="rider-body">${avatar(p, "lg")}<b>${flag(p.country)} ${esc(p.display_name)}</b><small>${esc(p.home_spot || "")}</small></div></a>`;
const nl2br = (s) => esc(s).replace(/\n/g, "<br>");
const when = (d) => new Date(d).toLocaleString(lang === "cs" ? "cs-CZ" : "en-GB", { dateStyle: "medium", timeStyle: "short" });
const CATS = ["general", "gear", "spots", "tech", "gps"];

function reveal() {}

async function pageHome() {
  app.innerHTML = `
    <section class="hero">
      <div class="streaks">${streaksHtml()}</div>
      <div class="hero-text">
        <h1>${t("hero_title")}</h1>
        <p>${t("hero_text")}</p>
        <div class="row"><a class="btn" href="#/upload">${t("upload")}</a><a class="btn alt" href="#/rankings">${t("explore")}</a></div>
        <div class="counters" id="counters"></div>
      </div>
      <div class="gauge" id="gauge">${gaugeSvg()}
        <div class="g-read"><b id="g-num" data-n="0">0</b><span>${ul()}</span><small id="g-who">${t("podium")}</small></div></div>
    </section>
    <div class="ticker" id="ticker" hidden><div class="tk-track" id="tk"></div></div>
    <h2>${t("podium")}</h2><div id="podium" class="podium">${t("loading")}</div>
    <h2>${t("meet")}<a class="btn ghost small" href="#/riders">${t("all")}</a></h2><div id="riders" class="riders">${t("loading")}</div>
    <h2>${t("bigdays")}<small class="sub">${t("bigdays_sub")}</small></h2><div id="bigdays" class="feed">${t("loading")}</div>
    <h2>${t("latest")}</h2><div id="feed" class="feed">${t("loading")}</div>
    <h2>${t("how")}</h2>
    <div class="steps">
      <div class="step"><b class="n">1</b><h3>${t("step1t")}</h3><p>${t("step1d")}</p></div>
      <div class="step"><b class="n">2</b><h3>${t("step2t")}</h3><p>${t("step2d")}</p></div>
      <div class="step"><b class="n">3</b><h3>${t("step3t")}</h3><p>${t("step3d")}</p></div>
    </div>
    <div class="grid" style="margin-top:2.4rem">
      <div class="card"><h3>${t("top_year")} · 2 s</h3><div id="h-year">${t("loading")}</div></div>
      <div class="card"><h3>${t("top_month")} · 2 s</h3><div id="h-month">${t("loading")}</div></div>
    </div>`;
  const cnt = (tbl) => sb.from(tbl).select("id", { count: "exact", head: true });
  const [y, m, feed, nS, nU, rd, bd] = await Promise.all([
    fetchRanking({ metric: "max_2s", period: "year" }),
    fetchRanking({ metric: "max_2s", period: "month" }),
    sb.from("sessions").select("id,title,location,sport,session_date,max_2s,photo_url,photos,source,profiles(display_name,country,avatar_url)").order("created_at", { ascending: false }).limit(8),
    cnt("sessions"),
    cnt("profiles"),
    sb.from("profiles").select("*").order("created_at", { ascending: false }).limit(24),
    sb.from("sessions").select("id,title,location,sport,session_date,photo_url,photos,wind_avg,wind_gust,big_day,profiles(display_name,country,avatar_url)").eq("big_day", true).order("session_date", { ascending: false }).limit(6),
  ]);
  $("#counters").innerHTML = `
    <div><b data-n="${nU.count || 0}">0</b><small>${t("surfers")}</small></div>
    <div><b data-n="${nS.count || 0}">0</b><small>${t("sessions_count")}</small></div>
    <div><b data-n="${((y[0]?.max_2s || 0) * F()).toFixed(2)}">0</b><small>${t("top_speed")} (${ul()})</small></div>`;
  document.querySelectorAll("#counters [data-n]").forEach((el) => countUp(el));
  const top = y[0];
  if (top) {
    const g = $("#gauge"), num = $("#g-num");
    num.dataset.n = (top.max_2s * F()).toFixed(2);
    $("#g-who").textContent = `${top.profiles?.display_name || ""} ${flag(top.profiles?.country)}`;
    requestAnimationFrame(() => requestAnimationFrame(() => g.style.setProperty("--f", Math.min(1, (top.max_2s * F()) / UNITS[unit].max))));
    countUp(num, 2400);
    const items = y.slice(0, 8).map((r) => `<span><b>${sp(r.max_2s)}</b> ${ul()} ${esc(r.profiles?.display_name || "")} ${flag(r.profiles?.country)}</span>`).join("");
    $("#tk").innerHTML = items + items;
    $("#ticker").hidden = false;
  }
  $("#podium").innerHTML = podiumHtml(y.slice(0, 3));
  const riders = (rd.data || []).sort((a, b) => !!b.photo_action - !!a.photo_action).slice(0, 3);
  $("#riders").innerHTML = riders.length ? riders.map(riderCard).join("") : `<p class="muted">${t("empty")}</p>`;
  $("#feed").innerHTML = feed.data?.length
    ? feed.data.map((r) => `
      <a class="pcard" href="#/session/${r.id}">${cover(r.photo_url, r.id)}
        <div class="badge${r.source === "manual" ? " self" : ""}">${sp(r.max_2s)} ${ul()}</div>
        <div class="pinfo"><div class="who">${avatar(r.profiles)}<b>${esc(r.profiles?.display_name || "?")}</b> ${flag(r.profiles?.country)}</div>
        <small>${esc(r.title || r.sport)} · ${esc(r.location || r.session_date)}</small></div></a>`).join("")
    : `<p class="muted">${t("empty")}</p>`;
  $("#bigdays").innerHTML = bd.data?.length ? bd.data.map(bigDayCard).join("") : `<p class="muted">${t("empty")}</p>`;
  $("#h-year").innerHTML = rankTable(y, "max_2s");
  $("#h-month").innerHTML = rankTable(m, "max_2s");
}

async function pageRankings() {
  const st = { metric: "max_2s", period: "year", sport: "", country: "", source: "gpx" };
  app.innerHTML = `
    <h2>${t("rankings")}</h2>
    <div class="filters">
      <label>${t("metric")}<select id="f-metric">${METRICS.map((k) => `<option value="${k}">${t(k)}</option>`).join("")}</select></label>
      <label>${t("period")}<select id="f-period"><option value="year">${t("year")}</option><option value="month">${t("month")}</option><option value="all">${t("all_time")}</option></select></label>
      <label>${t("sport")}<select id="f-sport"><option value="">${t("all")}</option>${SPORTS.map((s) => `<option>${s}</option>`).join("")}</select></label>
      <label>${t("src")}<select id="f-source"><option value="gpx">${t("src_gps")}</option><option value="manual">${t("src_manual")}</option></select></label>
      <label>${t("cc")}<input id="f-country" maxlength="2" size="4" placeholder="${t("country_filter")}"></label>
    </div>
    <p class="muted">${t("best_of")}</p>
    <div class="card" id="r-out">${t("loading")}</div>`;
  const load = async () => {
    $("#r-out").innerHTML = t("loading");
    try { $("#r-out").innerHTML = rankTable(await fetchRanking({ ...st, limit: 100 }), st.metric); }
    catch (e) { $("#r-out").innerHTML = `<div class="msg err">${esc(e.message)}</div>`; }
  };
  $("#f-metric").onchange = (e) => { st.metric = e.target.value; load(); };
  $("#f-period").onchange = (e) => { st.period = e.target.value; load(); };
  $("#f-sport").onchange = (e) => { st.sport = e.target.value; load(); };
  $("#f-source").onchange = (e) => { st.source = e.target.value; load(); };
  $("#f-country").oninput = (e) => { st.country = e.target.value.trim(); if (st.country.length !== 1) load(); };
  load();
}

function colorFor(v, max) {
  const x = Math.max(0, Math.min(1, v / (max || 1)));
  return `hsl(${220 - x * 220}, 85%, 50%)`; // blue (slow) -> red (fast)
}

async function pageSession(id) {
  const { data: s, error } = await sb.from("sessions").select("*, profiles(display_name,country)").eq("id", id).maybeSingle();
  if (error || !s) { app.innerHTML = `<p>${t("not_found")}</p>`; return; }
  const stat = (k, v, u) => (v == null ? "" : `<div class="stat"><b>${sv(k, v)}</b><small>${t(k)} ${u}</small></div>`);
  app.innerHTML = `
    <h2>${esc(s.title || "Session")}</h2>
    <p class="muted"><a href="#/user/${s.user_id}">${flag(s.profiles?.country)} ${esc(s.profiles?.display_name || "")}</a>
      · ${esc(s.session_date)} · ${esc(s.location || "")} · ${esc(s.sport)} ${s.duration_s ? ` · ${t("duration")}: ${secToHMS(s.duration_s)}` : ""}</p>
    <p>${srcTag(s)} ${s.big_day ? `<span class="tag big">💨 ${t("bigdays")}</span>` : ""}
      ${s.wind_avg ? `<span class="tag">${t("wind")} ${sp(s.wind_avg, 0)}${s.wind_gust ? "–" + sp(s.wind_gust, 0) : ""} ${ul()}</span>` : ""}</p>
    ${(s.source === "manual") ? `<div class="msg warn">${t("manual_hint")}</div>` : ""}
    ${s.notes ? `<p class="bio">${nl2br(s.notes)}</p>` : ""}
    ${galleryOf(s).length ? `<div class="gal n${Math.min(3, galleryOf(s).length)}">${galleryOf(s).map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="" loading="lazy"></a>`).join("")}</div>` : ""}
    <div class="stats">
      ${stat("max_peak", s.max_peak, ul())}${stat("max_2s", s.max_2s, ul())}${stat("max_10s", s.max_10s, ul())}${stat("best_hour", s.best_hour, ul())}
      ${stat("best_mile", s.best_mile, ul())}${stat("best_alpha", s.best_alpha, ul())}${stat("distance_km", s.distance_km, "km")}
    </div>
    <div id="map"></div>
    <div id="chartbox"><h3>${t("track_speed")}</h3><div id="chart"></div></div>
    <div class="row" style="margin-top:1rem" id="actions"></div>`;
  const track = s.track || [];
  if (track.length > 1 && window.L) {
    const map = L.map("map");
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(map);
    const max = Math.max(...track.map((p) => p[2]), 1);
    for (let i = 1; i < track.length; i++) {
      L.polyline([[track[i - 1][0], track[i - 1][1]], [track[i][0], track[i][1]]], { color: colorFor(track[i][2], max), weight: 4 }).addTo(map);
    }
    map.fitBounds(L.latLngBounds(track.map((p) => [p[0], p[1]])), { padding: [20, 20] });
    const W = 800, H = 160, n = track.length;
    const pts = track.map((p, i) => `${(i / (n - 1)) * W},${H - 10 - (p[2] / max) * (H - 24)}`).join(" ");
    $("#chart").innerHTML = `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><polyline points="${pts}" fill="none" stroke="#13a4d8" stroke-width="1.5"/></svg>
      <p class="muted">max ${sp(max, 1)} ${ul()}</p>`;
  } else {
    $("#map").remove(); $("#chartbox").remove();
  }
  if (user && user.id === s.user_id) {
    $("#actions").innerHTML = `<button class="btn danger" id="del">${t("delete")}</button>`;
    $("#del").onclick = async () => {
      if (!confirm(t("confirm_del"))) return;
      await sb.from("sessions").delete().eq("id", s.id);
      location.hash = `#/user/${user.id}`;
    };
  }
}

async function pageUser(id) {
  const [{ data: p }, { data: ss }] = await Promise.all([
    sb.from("profiles").select("*").eq("id", id).maybeSingle(),
    sb.from("sessions").select("id,title,session_date,sport,photo_url,max_peak,max_2s,max_10s,best_hour,best_mile,best_alpha,distance_km,source,photos,big_day").eq("user_id", id).order("session_date", { ascending: false }).limit(200),
  ]);
  if (!p) { app.innerHTML = `<p>${t("not_found")}</p>`; return; }
  const mine = user && user.id === id;
  const best = (k) => Math.max(...(ss || []).filter((r) => (r.source || "gpx") !== "manual").map((r) => r[k] ?? -1));
  const pb = (k) => { const b = best(k); return b > 0 ? `<div class="stat"><b>${sv(k, b)}</b><small>${t(k)}${SPEED_KEYS.includes(k) ? " " + ul() : k === "distance_km" ? " km" : ""}</small></div>` : ""; };
  const trio = [["avatar_url", "ph_me"], ["photo_gear", "ph_gear"], ["photo_action", "ph_action"]].filter(([k]) => p[k]);
  const photos = (ss || []).filter((r) => galleryOf(r).length);
  app.innerHTML = `
    <section class="pbanner">
      ${p.photo_action ? `<img src="${esc(p.photo_action)}" alt="">` : ""}
      <div class="pbanner-in">${avatar(p, "xl")}
        <div><h2>${flag(p.country)} ${esc(p.display_name)}</h2><small>${p.home_spot ? "📍 " + esc(p.home_spot) : ""}</small>
        ${mine ? `<div style="margin-top:.5rem"><a class="btn small" href="#/editprofile">${t("edit_profile")}</a></div>` : ""}</div></div>
    </section>
    ${p.bio ? `<p class="bio">${nl2br(p.bio)}</p>` : ""}
    ${p.gear_text ? `<div class="gearline">🧰 ${esc(p.gear_text)}</div>` : ""}
    ${trio.length ? `<div class="trio">${trio.map(([k, l]) => `<figure><img src="${esc(p[k])}" alt="${t(l)}" loading="lazy"><figcaption>${t(l)}</figcaption></figure>`).join("")}</div>` : (mine ? `<div class="msg">${t("photos_hint")} <a href="#/editprofile">${t("edit_profile")}</a></div>` : "")}
    <h3>${t("pbs")}</h3><div class="stats">${METRICS.map(pb).join("")}</div>
    ${photos.length ? `<h3>${t("gallery")}</h3><div class="feed">${photos.map((r) => `
      <a class="pcard" href="#/session/${r.id}">${cover(galleryOf(r)[0], r.id)}<div class="badge${r.source === "manual" ? " self" : ""}">${sp(r.max_2s)} ${ul()}</div>
      <div class="pinfo"><b>${esc(r.title || r.sport)}</b><small>${esc(r.session_date)}</small></div></a>`).join("")}</div>` : ""}
    <h3>${t("sessions_of")}</h3>
    <div class="card">${ss?.length ? `<table class="rank"><thead><tr><th></th><th>${t("date")}</th><th>${t("title")}</th><th>2 s (${ul()})</th><th>10 s (${ul()})</th><th>${t("distance")}</th></tr></thead><tbody>
      ${ss.map((r, i) => `<tr><td>${i + 1}</td><td class="muted">${esc(r.session_date)}</td><td><a href="#/session/${r.id}">${esc(r.title || r.sport)}</a> ${r.source === "manual" ? `<span class="tag self">${t("self_reported")}</span>` : ""}${r.big_day ? " 💨" : ""}</td><td class="num">${sp(r.max_2s)}</td><td class="num">${sp(r.max_10s)}</td><td>${fmt(r.distance_km, 1)}</td></tr>`).join("")}
      </tbody></table>` : `<p class="muted">${t("empty")}</p>`}</div>`;
}

async function pageRiders() {
  app.innerHTML = `<h2>${t("riders")}</h2><div id="riders" class="riders">${t("loading")}</div>`;
  const { data } = await sb.from("profiles").select("*").order("created_at", { ascending: false }).limit(80);
  const rows = (data || []).filter((p) => p.approved !== false).sort((a, b) => !!b.photo_action - !!a.photo_action);
  $("#riders").innerHTML = rows.length ? rows.map(riderCard).join("") : `<p class="muted">${t("empty")}</p>`;
}

async function pageEditProfile() {
  if (!user) { app.innerHTML = `<h2>${t("edit_profile")}</h2><div class="msg">${t("login_first")} <a href="#/login">${t("login")}</a></div>`; return; }
  const { data: p } = await sb.from("profiles").select("*").eq("id", user.id).maybeSingle();
  if (!p) { app.innerHTML = `<p>${t("not_found")}</p>`; return; }
  const slot = (k, label) => `<div class="slot"><div class="slot-img" id="pv-${k}">${p[k] ? `<img src="${esc(p[k])}" alt="">` : "📷"}</div>
    <b>${t(label)}</b><label class="btn ghost small">${t("choose_photo")}<input type="file" accept="image/*" data-slot="${k}" hidden></label></div>`;
  app.innerHTML = `
    <h2>${t("edit_profile")}</h2><p class="muted">${t("photos_hint")}</p>
    <form class="box wide" id="f-prof">
      <div class="slots">${slot("avatar_url", "ph_me")}${slot("photo_gear", "ph_gear")}${slot("photo_action", "ph_action")}</div>
      <label>${t("display_name")}<input name="display_name" required maxlength="40" value="${esc(p.display_name)}"></label>
      <label>${t("country_code")}<input name="country" maxlength="2" size="3" value="${esc(p.country || "")}"></label>
      <label>${t("home_spot")}<input name="home_spot" maxlength="80" value="${esc(p.home_spot || "")}"></label>
      <label>${t("bio")}<textarea name="bio" rows="4" maxlength="600">${esc(p.bio || "")}</textarea></label>
      <label>${t("gear_text")}<textarea name="gear_text" rows="3" maxlength="400">${esc(p.gear_text || "")}</textarea></label>
      <button class="btn" id="save-prof">${t("save_profile")}</button><div id="prof-msg"></div>
    </form>`;
  const files = {};
  document.querySelectorAll("input[data-slot]").forEach((inp) => {
    inp.onchange = () => {
      const f = inp.files[0];
      if (!f) return;
      files[inp.dataset.slot] = f;
      $(`#pv-${inp.dataset.slot}`).innerHTML = `<img src="${URL.createObjectURL(f)}" alt="">`;
    };
  });
  $("#f-prof").onsubmit = async (e) => {
    e.preventDefault();
    const btn = $("#save-prof");
    btn.disabled = true;
    try {
      const f = Object.fromEntries(new FormData(e.target));
      const upd = { display_name: f.display_name, country: (f.country || "").toUpperCase() || null, home_spot: f.home_spot || null, bio: f.bio || null, gear_text: f.gear_text || null };
      for (const [k, file] of Object.entries(files)) upd[k] = await uploadPhoto(file, k === "avatar_url" ? 700 : 1600);
      const { error } = await sb.from("profiles").update(upd).eq("id", user.id);
      if (error) throw error;
      location.hash = `#/user/${user.id}`;
    } catch (err) {
      btn.disabled = false;
      $("#prof-msg").innerHTML = `<div class="msg err">${esc(err.message || err)}</div>`;
    }
  };
}

async function pageForum() {
  if (user && !isApproved()) { app.innerHTML = `<h2>${t("forum")}</h2><div class="msg warn">${t("pending_msg")}</div>`; return; }
  if (!user) { app.innerHTML = `<h2>${t("forum")}</h2><div class="msg">${t("forum_login")} <a href="#/login">${t("login")}</a></div>`; return; }
  const st = { cat: "" };
  app.innerHTML = `
    <h2>${t("forum")}</h2>
    <div class="chips" id="chips"></div>
    <details class="card newtopic"><summary>${t("new_thread")}</summary>
      <form class="box" id="f-thread" style="box-shadow:none;border:0;padding:.8rem 0 0;max-width:none">
        <label>${t("topic_title")}<input name="title" required minlength="3" maxlength="140"></label>
        <label>${t("category")}<select name="category">${CATS.map((c) => `<option value="${c}">${t("cat_" + c)}</option>`).join("")}</select></label>
        <label>${t("message")}<textarea name="body" rows="5" required maxlength="5000"></textarea></label>
        <button class="btn">${t("post_topic")}</button><div id="th-msg"></div>
      </form></details>
    <div id="threads" class="threads">${t("loading")}</div>`;
  const draw = async () => {
    $("#chips").innerHTML = ["", ...CATS].map((c) => `<button class="chip ${st.cat === c ? "on" : ""}" data-c="${c}">${c ? t("cat_" + c) : t("all")}</button>`).join("");
    document.querySelectorAll(".chip").forEach((b) => (b.onclick = () => { st.cat = b.dataset.c; draw(); }));
    let q = sb.from("forum_threads").select("id,title,category,created_at,last_post_at,profiles(display_name,country,avatar_url),forum_posts(count)").order("last_post_at", { ascending: false }).limit(60);
    if (st.cat) q = q.eq("category", st.cat);
    const { data, error } = await q;
    if (error) { $("#threads").innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
    $("#threads").innerHTML = data.length ? data.map((r) => `
      <a class="thread" href="#/thread/${r.id}">${avatar(r.profiles, "md")}
        <div class="tmain"><b>${esc(r.title)}</b><small>${t("cat_" + r.category)} · ${esc(r.profiles?.display_name || "?")} · ${when(r.last_post_at)}</small></div>
        <div class="tcount"><b>${r.forum_posts?.[0]?.count ?? 0}</b><small>${t("replies")}</small></div></a>`).join("") : `<p class="muted">${t("empty")}</p>`;
    reveal();
  };
  $("#f-thread").onsubmit = async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const { data, error } = await sb.from("forum_threads").insert({ user_id: user.id, title: f.title.trim(), category: f.category, body: f.body.trim() }).select("id").single();
    if (error) { $("#th-msg").innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
    location.hash = `#/thread/${data.id}`;
  };
  draw();
}

async function pageThread(id) {
  if (!user) { app.innerHTML = `<div class="msg">${t("forum_login")} <a href="#/login">${t("login")}</a></div>`; return; }
  const [{ data: th }, { data: posts }] = await Promise.all([
    sb.from("forum_threads").select("*, profiles(display_name,country,avatar_url)").eq("id", id).maybeSingle(),
    sb.from("forum_posts").select("*, profiles(display_name,country,avatar_url)").eq("thread_id", id).order("created_at", { ascending: true }),
  ]);
  if (!th) { app.innerHTML = `<p>${t("not_found")}</p>`; return; }
  const post = (p, op) => `<article class="post ${op ? "op" : ""}">
    <aside>${avatar(p.profiles, "lg")}<a href="#/user/${p.user_id}"><b>${esc(p.profiles?.display_name || "?")}</b></a><small>${flag(p.profiles?.country)}</small></aside>
    <div class="pbody"><div class="pmeta"><span>${when(p.created_at)}</span>${user.id === p.user_id ? `<button class="link del" data-kind="${op ? "thread" : "post"}" data-id="${p.id}">${t("delete_post")}</button>` : ""}</div>
    <p>${nl2br(p.body)}</p></div></article>`;
  app.innerHTML = `
    <p><a href="#/forum">${t("back_forum")}</a></p>
    <h2 style="margin-top:.4rem">${esc(th.title)}</h2><p class="muted">${t("cat_" + th.category)}</p>
    ${post(th, true)}${(posts || []).map((p) => post(p, false)).join("")}
    <form class="box wide" id="f-reply"><label>${t("reply")}<textarea name="body" rows="4" required maxlength="5000"></textarea></label>
      <button class="btn">${t("send")}</button><div id="rp-msg"></div></form>`;
  document.querySelectorAll("button.del").forEach((b) => (b.onclick = async () => {
    if (!confirm(t("confirm_post_del"))) return;
    if (b.dataset.kind === "thread") { await sb.from("forum_threads").delete().eq("id", b.dataset.id); location.hash = "#/forum"; }
    else { await sb.from("forum_posts").delete().eq("id", b.dataset.id); route(); }
  }));
  $("#f-reply").onsubmit = async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const { error } = await sb.from("forum_posts").insert({ thread_id: Number(id), user_id: user.id, body: f.body.trim() });
    if (error) { $("#rp-msg").innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
    route();
  };
}

function pageLogin() {
  app.innerHTML = `
    <h2>${t("login")}</h2>
    <form class="box" id="f-in">
      <label>${t("email")}<input type="email" name="email" required></label>
      <label>${t("password")}<input type="password" name="password" required minlength="6"></label>
      <button class="btn">${t("signin")}</button>
    </form>
    <h2>${t("signup")}</h2>
    <form class="box" id="f-up">
      <label>${t("display_name")}<input name="display_name" required maxlength="40"></label>
      <label>${t("country_code")}<input name="country" maxlength="2" size="3"></label>
      <label>${t("email")}<input type="email" name="email" required></label>
      <label>${t("password")}<input type="password" name="password" required minlength="6"></label>
      <button class="btn ghost">${t("signup")}</button>
    </form>
    <div id="auth-msg"></div>`;
  const show = (cls, m) => ($("#auth-msg").innerHTML = `<div class="msg ${cls}">${esc(m)}</div>`);
  $("#f-in").onsubmit = async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const { error } = await sb.auth.signInWithPassword({ email: f.email, password: f.password });
    if (error) show("err", error.message); else location.hash = "#/";
  };
  $("#f-up").onsubmit = async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const { data, error } = await sb.auth.signUp({ email: f.email, password: f.password, options: { data: { display_name: f.display_name, country: f.country } } });
    if (error) show("err", error.message);
    else if (data.session) location.hash = "#/";
    else show("ok", t("check_mail"));
  };
}

function pageUpload() {
  if (user && !isApproved()) { app.innerHTML = `<h2>${t("upload")}</h2><div class="msg warn">${t("pending_msg")}</div>`; return; }
  if (!user) { app.innerHTML = `<h2>${t("upload")}</h2><div class="msg">${t("login_first")} <a href="#/login">${t("login")}</a></div>`; return; }
  let mode = "gpx", result = null;
  app.innerHTML = `
    <h2>${t("upload")}</h2>
    <div class="chips" id="modes"><button type="button" class="chip on" data-m="gpx">${t("up_gps")}</button><button type="button" class="chip" data-m="manual">${t("up_manual")}</button></div>
    <form class="box wide" id="f-up">
      <div class="msg" id="mode-hint">${t("gps_hint")}</div>
      <label id="gpx-row">${t("choose_file")}<input type="file" id="file" accept=".gpx,application/gpx+xml,text/xml" required></label>
      <div id="preview"></div>
      <div id="manual-row" hidden>
        <label>${t("max_speed").replace("kn", ul())}<input type="number" name="max_2s" step="0.1" min="1" max="130"></label>
        <label>${t("max10_opt").replace("kn", ul())}<input type="number" name="max_10s" step="0.1" min="1" max="130"></label>
      </div>
      <div id="fields" hidden>
        <label>${t("title")}<input name="title" maxlength="80"></label>
        <label>${t("location")}<input name="location" maxlength="80"></label>
        <label>${t("sport")}<select name="sport">${SPORTS.map((s) => `<option>${s}</option>`).join("")}</select></label>
        <label>${t("date")}<input type="date" name="session_date" required></label>
        <div class="two"><label>${t("wind_avg").replace("kn", ul())}<input type="number" name="wind_avg" step="1" min="0" max="80"></label>
        <label>${t("wind_gust").replace("kn", ul())}<input type="number" name="wind_gust" step="1" min="0" max="100"></label></div>
        <label class="check"><input type="checkbox" name="big_day"> <span><b>${t("big_day")}</b><small>${t("big_day_hint")}</small></span></label>
        <label>${t("notes")}<textarea name="notes" rows="3" maxlength="800"></textarea></label>
        <label>${t("photos_multi")}<input type="file" id="photos" accept="image/*" multiple></label>
        <button class="btn" id="save">${t("save")}</button>
      </div>
    </form>`;
  const fieldsShow = () => { $("#fields").hidden = mode === "gpx" ? !result : false; };
  $$("#modes .chip").forEach((c) => (c.onclick = () => {
    mode = c.dataset.m;
    $$("#modes .chip").forEach((x) => x.classList.toggle("on", x === c));
    $("#gpx-row").hidden = $("#preview").hidden = mode !== "gpx";
    $("#file").required = mode === "gpx";
    $("#manual-row").hidden = mode !== "manual";
    $("#mode-hint").className = "msg" + (mode === "manual" ? " warn" : "");
    $("#mode-hint").textContent = t(mode === "manual" ? "manual_hint" : "gps_hint");
    if (mode === "manual" && !$("#f-up [name=session_date]").value) $("#f-up [name=session_date]").value = new Date().toISOString().slice(0, 10);
    fieldsShow();
  }));
  $("#file").onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    $("#preview").innerHTML = `<p class="muted">${t("loading")}</p>`;
    try {
      const a = analyze(parseGPX(await file.text()));
      result = a;
      $("#preview").innerHTML = `<div class="stats">${METRICS.map((k) => (a[k] == null ? "" : `<div class="stat"><b>${sv(k, a[k])}</b><small>${t(k)}</small></div>`)).join("")}</div>`;
      $("#f-up [name=session_date]").value = a.start.slice(0, 10);
      if (!$("#f-up [name=title]").value) $("#f-up [name=title]").value = file.name.replace(/\.gpx$/i, "");
    } catch (err) {
      result = null;
      $("#preview").innerHTML = `<div class="msg err">${esc(t("short"))}</div>`;
    }
    fieldsShow();
  };
  const fail = (m) => { $("#save").disabled = false; $("#preview").hidden = false; $("#preview").insertAdjacentHTML("beforeend", `<div class="msg err">${esc(m)}</div>`); };
  $("#f-up").onsubmit = async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const num = (v) => (v === "" || v == null ? null : +v);
    let row;
    if (mode === "gpx") {
      if (!result) return;
      row = { source: "gpx", max_peak: result.max_peak, max_2s: result.max_2s, max_10s: result.max_10s, best_hour: result.best_hour, best_mile: result.best_mile,
        best_alpha: result.best_alpha, distance_km: result.distance_km, duration_s: result.duration_s, track: result.track };
    } else {
      const v = num(f.max_2s) && toKn(num(f.max_2s));
      if (!v) return alert(t("speed_needed"));
      if (v > 70) return alert(t("too_fast").replace("70 kn", sp(70, 0) + " " + ul()));
      row = { source: "manual", max_2s: v, max_10s: num(f.max_10s) && toKn(num(f.max_10s)) };
    }
    $("#save").disabled = true;
    const photos = [];
    try { for (const pf of [...$("#photos").files].slice(0, 3)) photos.push(await uploadPhoto(pf)); }
    catch (err) { return fail(err.message || err); }
    Object.assign(row, {
      user_id: user.id, title: f.title, location: f.location, sport: f.sport, session_date: f.session_date,
      wind_avg: num(f.wind_avg) && toKn(num(f.wind_avg)), wind_gust: num(f.wind_gust) && toKn(num(f.wind_gust)), big_day: !!f.big_day, notes: f.notes || null,
      photos, photo_url: photos[0] || null,
    });
    const { data, error } = await sb.from("sessions").insert(row).select("id").single();
    if (error) return fail(error.message);
    location.hash = `#/session/${data.id}`;
  };
}

async function pageAdmin() {
  if (!isAdmin()) { app.innerHTML = `<h2>${t("admin")}</h2><div class="msg err">${t("admin_only")}</div>`; return; }
  app.innerHTML = `<h2>${t("admin_title")}</h2><div id="adm">${t("loading")}</div>`;
  const { data, error } = await sb.from("profiles").select("id,display_name,country,home_spot,approved,is_admin,created_at,profile_private(email)").order("created_at", { ascending: false }).limit(300);
  if (error) throw error;
  const rows = data || [];
  const row = (p) => `<div class="arow" data-id="${esc(p.id)}">
    <div>${avatar(p)}<b>${esc(p.display_name)}</b> ${flag(p.country)} ${p.is_admin ? `<span class="tag ok">${t("is_admin_tag")}</span>` : ""}
      <small class="muted">${esc(p.profile_private?.email || "")} · ${t("joined")} ${esc((p.created_at || "").slice(0, 10))}${p.home_spot ? " · " + esc(p.home_spot) : ""}</small></div>
    <div>${p.approved ? (p.id === user.id ? "" : `<button class="btn small danger" data-a="0">${t("unblock")}</button>`) : `<button class="btn small" data-a="1">${t("approve")}</button>`}
      <a class="btn small ghost" href="#/user/${esc(p.id)}">👤</a></div></div>`;
  const pend = rows.filter((p) => p.approved === false), ok = rows.filter((p) => p.approved !== false);
  pendingCount = pend.length; renderNav();
  const [ss, th, bd] = await Promise.all([
    sb.from("sessions").select("id,title,sport,session_date,max_2s,source,big_day,profiles(display_name)").order("created_at", { ascending: false }).limit(30),
    sb.from("forum_threads").select("id,title,category,created_at,profiles(display_name)").order("created_at", { ascending: false }).limit(30),
    sb.from("sessions").select("id").eq("big_day", true),
  ]);
  const sRows = ss.data || [], tRows = th.data || [];
  const drow = (kind, id, main, sub) => `<div class="arow" data-kind="${kind}" data-id="${esc(id)}"><div><a href="#/${kind === "sessions" ? "session" : "thread"}/${esc(id)}"><b>${esc(main)}</b></a><small class="muted">${esc(sub)}</small></div><div><button class="btn small danger" data-del="1">${t("del")}</button></div></div>`;
  $("#adm").innerHTML = `<div class="stats">
      <div class="stat"><b>${ok.length}</b><small>${t("adm_members")}</small></div>
      <div class="stat"><b>${pend.length}</b><small>${t("admin_pending")}</small></div>
      <div class="stat"><b>${sRows.length >= 30 ? "30+" : sRows.length}</b><small>${t("adm_sessions")}</small></div>
      <div class="stat"><b>${bd.data?.length || 0}</b><small>${t("adm_bigdays")}</small></div>
      <div class="stat"><b>${tRows.length >= 30 ? "30+" : tRows.length}</b><small>${t("adm_threads")}</small></div></div>
    <h3>${t("admin_pending")} (${pend.length})</h3>${pend.map(row).join("") || `<p class="muted">${t("nobody_pending")}</p>`}
    <h3>${t("admin_approved")} (${ok.length})</h3>${ok.map(row).join("")}
    <h3>${t("adm_latest_sessions")}</h3>${sRows.map((r) => drow("sessions", r.id, `${sp(r.max_2s)} ${ul()} · ${r.title || r.sport}`, `${r.profiles?.display_name || "?"} · ${r.session_date}${r.source === "manual" ? " · " + t("self_reported") : ""}${r.big_day ? " · 💨" : ""}`)).join("")}
    <h3>${t("adm_latest_threads")}</h3>${tRows.map((r) => drow("forum_threads", r.id, r.title, `${r.profiles?.display_name || "?"} · ${(r.created_at || "").slice(0, 10)}`)).join("") || `<p class="muted">${t("empty")}</p>`}`;
  $$("#adm [data-del]").forEach((b) => (b.onclick = async () => {
    const r = b.closest(".arow");
    if (!confirm(t("confirm_del"))) return;
    const { error: e } = await sb.from(r.dataset.kind).delete().eq("id", r.dataset.id);
    if (e) return alert(e.message);
    pageAdmin();
  }));
  $$("#adm [data-a]").forEach((b) => (b.onclick = async () => {
    const id = b.closest(".arow").dataset.id;
    b.disabled = true;
    const { error: e } = await sb.from("profiles").update({ approved: b.dataset.a === "1" }).eq("id", id);
    if (e) { alert(e.message); b.disabled = false; return; }
    pageAdmin();
  }));
}

function pageInfo() {
  app.innerHTML = `<h2>${t("info_title")}</h2><div class="card">${t("info_body").map((p) => `<p>${esc(p)}</p>`).join("")}</div>`;
}

/* ---------- router ---------- */
async function route() {
  renderNav();
  if (DEMO) {
    if (!$("#demo")) $("header.top").insertAdjacentHTML("afterend", `<div id="demo" class="demo-banner"></div>`);
    $("#demo").textContent = t("demo_banner");
  }
  $("#pending")?.remove();
  if (user && me && !isApproved()) $("header.top").insertAdjacentHTML("afterend", `<div id="pending" class="demo-banner pend">${esc(t("pending_banner"))}</div>`);
  const [, page, arg] = (location.hash || "#/").split("/");
  try {
    if (!page) await pageHome();
    else if (page === "rankings") await pageRankings();
    else if (page === "session") await pageSession(arg);
    else if (page === "user") await pageUser(arg);
    else if (page === "login") pageLogin();
    else if (page === "upload") pageUpload();
    else if (page === "riders") await pageRiders();
    else if (page === "forum") await pageForum();
    else if (page === "thread") await pageThread(arg);
    else if (page === "editprofile") await pageEditProfile();
    else if (page === "admin") await pageAdmin();
    else if (page === "info") pageInfo();
    else app.innerHTML = `<p>${t("not_found")}</p>`;
  } catch (e) {
    app.innerHTML = `<div class="msg err">${esc(e.message || e)}</div>`;
  }
  reveal();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
{
  const { data } = await sb.auth.getSession();
  user = data.session?.user ?? null;
  await loadMe();
  sb.auth.onAuthStateChange(async (_e, session) => {
    const changed = (session?.user?.id ?? null) !== (user?.id ?? null);
    user = session?.user ?? null;
    if (changed) { await loadMe(); route(); }
  });
}
document.documentElement.lang = lang;
route();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
