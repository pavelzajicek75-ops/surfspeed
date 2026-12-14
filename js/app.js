import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";
import { parseTrack, parseFIT, analyze } from "./gps.js";
import * as CFG from "./config.js";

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
    import_hint: "FIT (best – contains Doppler speed), GPX or TCX files from your watch or app. You can select several at once – each becomes its own session.", files_found: "files read", sail: "Sail / wing size (m²)", board: "Board / foil", weight: "Your weight (kg, optional)",
    sail_class: "Sail size", weight_class: "Weight", any: "Any", sail_s: "under 5 m²", sail_m: "5 – 6.5 m²", sail_l: "over 6.5 m²", w_l: "under 70 kg", w_m: "70 – 85 kg", w_h: "over 85 kg",
    spots: "Spots", spots_sub: "Where the speed happens", spot_best: "Best here", spot_sessions: "sessions", spot_riders: "riders", spot_ranking: "Spot ranking", spot_photos: "Photos from this spot",
    share_card: "Share card", compare: "Compare", compare_with: "Compare with…", compare_title: "Session comparison", badges: "Badges", badges_next: "Still to unlock",
    b_first: "First session", b_s10: "10 sessions", b_s50: "50 sessions", b_k40: "40 km/h", b_k60: "60 km/h", b_k70: "70 km/h", b_max: "Max – speed record holder", b_big: "Big day", b_photo: "Photographer", b_km100: "100 km sailed",
    likes: "Likes", comments: "Comments", comment_ph: "Write a comment…", send: "Send", report: "Report", reported: "Thanks – the administrator will have a look.", report_reason: "What is wrong? (short reason)", login_to_react: "Sign in (and get approved) to like and comment.",
    reports: "Reports", resolve: "Resolved", delete_target: "Delete content", export: "Export", export_members: "Members (CSV)", export_sessions: "Sessions (CSV)", no_reports: "No open reports.",
    theme_dark: "Dark mode", search: "Search…", invite_link: "Invite link", invite_new: "New invite link (10 uses)", invite_copy: "Copy", invite_copied: "Copied!", invites: "Invitations", uses: "uses",
    my_stats: "My progress", days_water: "Days on the water", total_km: "Total distance (km)", fav_spot: "Favourite spot", progress: "Top speed per session",
    teams: "Teams", team_new: "Create a team", team_name: "Team name", team_desc: "Short description", team_join: "Join", team_leave: "Leave", team_members: "Members", team_rank: "Team ranking", create: "Create",
    challenges: "Challenges", challenge_new: "New challenge", ch_title: "Title", ch_desc: "Description", ch_from: "From", ch_to: "To", ch_active: "Challenge of the week", ch_open: "Show ranking", ch_ended: "ended", ch_winner: "Winner",
    follow: "Follow", unfollow: "Following ✓", following_feed: "From riders you follow", new_pb: "New personal best! 🎉",
    inactive: "no sessions", inactive_all: "Revoke approval of all inactive", inactive_note: "Members without a session for 30+ days",
    record: "Record with phone", rec_start: "Start recording", rec_stop: "Stop and save", rec_now: "Now", rec_max: "Max", rec_pts: "points", rec_hint: "Keep this screen open and the phone in a waterproof pouch. Phone GPS is less accurate than a watch – use it for fun and to try the site.", rec_nogps: "This device or browser has no GPS access.", rec_denied: "Location permission was denied.",
    gear_mat: "Materials (carbon, monofilm…)", sail_type: "Sail material", mast: "Mast", board_mat: "Board construction", fin_mat: "Fin material", any_sail_type: "Any sail material",
    del_failed: "Could not delete. Ask the administrator to run the latest SQL file.",
    edit_session: "Edit session", saved_ok: "Saved", fullscreen: "Full screen", fs_close: "Close", manual_vals: "Speeds (self-reported)", save: "Save",
    photos_nav: "Photos", photos_title: "Rider photos", all_riders: "All riders", ph_sessions: "From sessions", ph_profiles: "Profile photos", ph_all: "All photos", lb_open: "Open session", lb_profile: "Rider profile", lb_prev: "Previous", lb_next: "Next",
    no_track_files: "No .gpx / .tcx / .fit file found (zip and gz are opened automatically).", watch_help: "How do I get the file from my watch?",
    watch_steps: [
      "Easiest on a computer: drag the file(s) onto this page. Several files, .zip and .gz (Strava export) work too.",
      "Android: install SpeedLog on the home screen (browser menu → Install app). Then in your sports app use Share → SpeedLog.",
      "Garmin: Garmin Connect website → activity → gear icon → Export Original (FIT) – best. Or connect the watch by USB and copy the .fit file from Garmin/Activity.",
      "Coros / Suunto / Polar: in the app (Polar: Flow website) open the workout → ⋯ → Export and pick FIT (best) or GPX.",
      "Amazfit / Zepp: the Zepp app only shares pictures. Let Zepp sync to Strava (Profile → Connected apps), then on the Strava website open the activity → ⋯ → Export GPX (or Export Original).",
      "Strava: activity → ⋯ → Export GPX. Whole account: Settings → My account → Download or delete your account → the .zip can be dropped here.",
      "Apple Watch: use a helper app such as HealthFit or RunGap to export FIT/GPX, then share the file here.",
      "Steps in the apps can change slightly. If a file is refused, send it to the administrator.",
    ],
    auto_fill: "Fill in place and wind automatically", auto_fill_hint: "The track position is sent to OpenStreetMap (place name) and Open-Meteo (wind). Wind is a weather-model estimate, please check it.", auto_done: "Filled in automatically: {x}. Please check it.", auto_fail: "Could not look up place / wind (offline?). Fill them in by hand.", enrich_btn: "✨ Fill in place and wind from the track", a_date: "date", a_place: "place", a_wind: "wind", a_device: "watch",
    spots_admin: "Spots (administrator)", spot_rename: "Rename / merge", spot_rename_hint: "Changes the name in all sessions of this spot. If the new name already exists, the two spots are merged.", spot_clear: "Remove place from sessions", spot_done: "Done – {n} sessions updated.", spot_name_new: "Correct name",
    more: "More", home: "Home", install_app: "Install the app", install_ios: "On iPhone: Share → Add to Home Screen", close: "Close", back: "Back", theme: "Theme",
    explore: "Explore rankings", top_year: "Top 10 – year", top_month: "Top 10 – month", latest: "Latest sessions",
    rank: "#", name: "Name", cc: "Country", speed: "Speed (kn)", date: "Date", distance: "Distance (km)",
    metric: "Category", period: "Period", sport: "Sport", all_time: "All time", year: "This year", month: "This month",
    country_filter: "Country (e.g. CZ)", empty: "Nothing here yet.", loading: "Loading…",
    email: "E-mail", password: "Password (min. 6 chars)", display_name: "Display name", country_code: "Country code (CZ, DE…)",
    signin: "Sign in", signup: "Create account", have_acc: "Already have an account?", no_acc: "New here?",
    check_mail: "Account created. If e-mail confirmation is enabled, check your inbox, then sign in. A new account is unlocked after the administrator approves it (or right away with an invite link).", pw_reset: "Reset password", pw_temp: "Temporary password for", pw_temp_hint: "Send it to the member. After signing in they are asked to choose their own password.", pw_title: "Choose a new password", pw_new: "New password (min. 8 characters)", pw_new2: "Repeat the password", pw_save: "Save password", pw_saved: "Password changed.", pw_mismatch: "The passwords do not match.", pw_short: "At least 8 characters.", pw_forced: "Your password was reset by the administrator. Choose your own now.", pw_change: "Change password", signup_steps: "Account created. 1) If you got an e-mail, click the link in it. 2) Sign in. 3) The administrator approves your account – until then you can fill in your profile.", err_timeout: "No answer from the server (15 s). Reload the page with Ctrl+F5 and try again.", view: "View", view_best: "Best per rider", view_all: "All records", src_all: "All sources", q_doppler: "Doppler speed from the device was used (most accurate).", q_pos: "No Doppler speed in the file – speed is computed from positions and may be 10–15 % too high. For exact results upload the .FIT file from your watch.", q_fixed: "{n} faulty GPS points were removed.", q_bad: "GPS data are not usable (unrealistic speeds)", hover_hint: "Move over the chart or the map to read the speed.", track_max: "Top speed along the track", smooth2: "2 s smoothed", runs_title: "Best runs", runs_start: "Start", runs_len: "Length", runs_avg: "Average of the best", runs_old: "Detailed run analysis is available for sessions uploaded after this update.", q_rate: "recorded less often than once per second – set the watch to record every 1 s (not \"smart\")", q_slow: "logging every {s} s – results are less reliable (set 1 s)", runs_leg: "Only the best window of each run between turns is listed (1/Leg).", old_calc: "The 2 s value ({a} {u}) and the chart ({b} {u}) disagree – this session was saved with the old, less accurate calculation. Delete it and upload the file again.", incons: "The stored values do not agree: Max (2 s) {b} {u} but the chart maximum is {c} {u} (or a longer average is higher than a shorter one).", vals_ok: "Values agree with the chart.", fix_vals: "Fix the values", value: "Value", forgot: "Forgot password?", resend: "Resend confirmation e-mail", reset_sent: "Password reset e-mail sent. Check your inbox (and spam).", resend_sent: "Confirmation e-mail sent again. Check your inbox (and spam).", need_email: "Fill in your e-mail first.", show_pw: "Show password", err_bad: "Wrong e-mail or password. If you just registered, confirm the e-mail first (button below).", err_unconf: "E-mail is not confirmed yet. Click the link in the e-mail, or resend it below.", err_exists: "This e-mail is already registered – sign in instead.", err_rate: "Too many attempts. Wait a minute and try again.", quick: "Quick entry (no GPS)", quick_hint: "Just the speed + photos – takes 20 seconds.", be_first: "Nothing here yet – be the first to add a session!",
    choose_file: "Choose a GPX file", title: "Title", location: "Location", save: "Save session",
    parsed: "Analysis", saved: "Session saved!", login_first: "Please sign in to post a session.",
    setup_needed: "Supabase is not configured yet. Edit js/config.js (see README).",
    delete: "Delete session", confirm_del: "Delete this session?", best_of: "Best session per surfer",
    max_peak: "Max (peak)", max_2s: "Max (2 s)", max_10s: "10 s", best_hour: "1 hour", best_mile: "Nautical mile", best_alpha: "Alpha 500", distance_km: "Distance",
    duration: "Duration", sessions_of: "Sessions", pbs: "Personal bests", not_found: "Not found.",
    track_speed: "Speed along the track", all: "All", short: "GPX file too short or has no timestamps.",
    pe_r_card: "Card / thumbnail (4:3)", pe_r_wide: "Wide cover (16:9)", pe_r_sq: "Square (1:1)", pe_p_card: "as a card", pe_p_wide: "as a wide cover", pe_manage: "Edit photos", pe_close: "Close", pe_crop: "Crop", pe_blur: "Hide faces", pe_undo: "Undo", pe_free: "Free", pe_cancel: "Cancel", pe_apply_crop: "Crop now", pe_done: "Save photo", pe_edit: "Edit", pe_hint_crop: "The frame shows the format of the photo on the site. Move it where you want it, resize with the corners, or draw a new one.", pe_hint_blur: "Drag over a face (or anything private) – it is covered with a mosaic that cannot be undone in the saved photo.", boat_name: "Boat / sail number", device: "GPS device", device_other: "Other…", mount: "Worn on", fin_label: "Fin", dop_on: "Doppler", dop_off: "no Doppler", dev_any: "Any device", dop_only: "Doppler only", info_rules_h: "Rules", info_rules: ["Categories: Max (2 s), 10 s, 100 m, 250 m, 500 m, 1 NM, Alpha 500, 1 hour, distance.","Each run counts once (a new run starts after a turn or a stop); 1 NM, Alpha and 1 hour may contain turns. Alpha 500 = 500 m with a gybe, start and finish within 50 m.","Data filter: HDOP up to 5, at least 5 satellites, acceleration up to 5 m/s².","Logging must be 1 sample per second or faster, no \"smart\" interval. Doppler speed (FIT/GPX with speed) is preferred."], info_watch_h: "Setting up your watch", info_watch: ["Set GPS recording to every 1 second (Garmin: Recording = Every second, not Smart; other brands: look for \"recording interval\" / \"GPS accuracy\"). Check the manual for your model.","Use the best GPS mode (all satellite systems, dual band if the watch has it) and wait for a GPS fix before you start.","Wear it on the arm or helmet, not under a sleeve or in a pocket; the antenna should look at the sky.","After the session export the .FIT file (best) or .GPX. Zepp (Amazfit): export from the app or via Strava; check that the file has speed.","Do not edit, trim or convert the file – upload the original."], info_title: "How it works",
    info_body: [
      "1. Record your session with a GPS watch or phone app that exports GPX (Garmin, Coros, Locosys, GPSResults, Woosh…).",
      "2. Create an account and post the GPX file. The analysis runs in your browser – only the results and a light version of the track are stored.",
      "3. Your best 2 s, 10 s, 1 hour, nautical mile, Alpha 500 and distance appear in the rankings.",
      "Speed comes from the Doppler value when the file has it, otherwise from smoothed positions. Faulty GPS points are removed automatically.",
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
    import_hint: "FIT (nejlepší – obsahuje Dopplerovu rychlost), GPX nebo TCX soubory z hodinek či aplikace. Můžeš vybrat víc najednou – každý se uloží jako samostatná session.", files_found: "souborů načteno", sail: "Velikost plachty / wingu (m²)", board: "Prkno / foil", weight: "Tvoje váha (kg, nepovinné)",
    sail_class: "Velikost plachty", weight_class: "Váha", any: "Libovolná", sail_s: "do 5 m²", sail_m: "5 – 6,5 m²", sail_l: "nad 6,5 m²", w_l: "do 70 kg", w_m: "70 – 85 kg", w_h: "nad 85 kg",
    spots: "Spoty", spots_sub: "Kde se jezdí rychle", spot_best: "Nejlepší tady", spot_sessions: "session", spot_riders: "jezdců", spot_ranking: "Žebříček spotu", spot_photos: "Fotky z tohoto spotu",
    share_card: "Sdílecí karta", compare: "Porovnat", compare_with: "Porovnat s…", compare_title: "Porovnání session", badges: "Odznaky", badges_next: "Ještě k získání",
    b_first: "První session", b_s10: "10 session", b_s50: "50 session", b_k40: "40 km/h", b_k60: "60 km/h", b_k70: "70 km/h", b_max: "Max – držitel rekordu", b_big: "Big day", b_photo: "Fotograf", b_km100: "100 km najeto",
    likes: "Líbí se", comments: "Komentáře", comment_ph: "Napiš komentář…", send: "Odeslat", report: "Nahlásit", reported: "Díky – správce se na to podívá.", report_reason: "Co je špatně? (stručný důvod)", login_to_react: "Přihlas se (a nech si schválit účet), abys mohl dávat lajky a komentovat.",
    reports: "Hlášení", resolve: "Vyřešeno", delete_target: "Smazat obsah", export: "Export", export_members: "Členové (CSV)", export_sessions: "Session (CSV)", no_reports: "Žádná otevřená hlášení.",
    theme_dark: "Tmavý režim", search: "Hledat…", invite_link: "Pozvánkový odkaz", invite_new: "Nový pozvánkový odkaz (10 použití)", invite_copy: "Kopírovat", invite_copied: "Zkopírováno!", invites: "Pozvánky", uses: "použití",
    my_stats: "Můj vývoj", days_water: "Dní na vodě", total_km: "Najeto celkem (km)", fav_spot: "Oblíbený spot", progress: "Nejvyšší rychlost v čase",
    teams: "Týmy", team_new: "Založit tým", team_name: "Název týmu", team_desc: "Krátký popis", team_join: "Vstoupit", team_leave: "Odejít", team_members: "Členové", team_rank: "Žebříček týmu", create: "Vytvořit",
    challenges: "Výzvy", challenge_new: "Nová výzva", ch_title: "Název", ch_desc: "Popis", ch_from: "Od", ch_to: "Do", ch_active: "Výzva týdne", ch_open: "Ukázat žebříček", ch_ended: "skončila", ch_winner: "Vítěz",
    follow: "Sledovat", unfollow: "Sleduješ ✓", following_feed: "Od jezdců, které sleduješ", new_pb: "Nový osobní rekord! 🎉",
    inactive: "bez session", inactive_all: "Odebrat schválení všem neaktivním", inactive_note: "Členové bez session déle než 30 dní",
    record: "Nahrát z telefonu", rec_start: "Spustit záznam", rec_stop: "Ukončit a uložit", rec_now: "Teď", rec_max: "Max", rec_pts: "bodů", rec_hint: "Nech tuto obrazovku otevřenou a telefon v nepromokavém pouzdru. GPS v telefonu je méně přesná než v hodinkách – hodí se pro zábavu a vyzkoušení webu.", rec_nogps: "Toto zařízení nebo prohlížeč nemá přístup ke GPS.", rec_denied: "Přístup k poloze byl zamítnut.",
    gear_mat: "Materiály (karbon, monofilm…)", sail_type: "Materiál plachty", mast: "Stěžeň", board_mat: "Konstrukce prkna", fin_mat: "Materiál ploutve", any_sail_type: "Jakýkoli materiál plachty",
    del_failed: "Smazání se nepovedlo. Požádej správce, aby spustil nejnovější SQL soubor.",
    edit_session: "Upravit session", saved_ok: "Uloženo", fullscreen: "Celá obrazovka", fs_close: "Zavřít", manual_vals: "Rychlosti (zadané ručně)", save: "Uložit",
    photos_nav: "Fotky", photos_title: "Fotky jezdců", all_riders: "Všichni jezdci", ph_sessions: "Ze session", ph_profiles: "Profilové fotky", ph_all: "Všechny fotky", lb_open: "Otevřít session", lb_profile: "Profil jezdce", lb_prev: "Předchozí", lb_next: "Další",
    no_track_files: "Nenašel jsem soubor .gpx / .tcx / .fit (zip a gz se otevírají automaticky).", watch_help: "Jak dostat soubor z hodinek?",
    watch_steps: [
      "Nejjednodušší na počítači: přetáhni soubor (i víc najednou) myší na tuto stránku. Funguje i .zip a .gz (export ze Stravy).",
      "Android: přidej si SpeedLog na plochu (menu prohlížeče → Instalovat aplikaci). Pak ve sportovní aplikaci dej Sdílet → SpeedLog.",
      "Garmin: web Garmin Connect → aktivita → ozubené kolo → Exportovat originál (FIT), to je nejlepší. Nebo hodinky USB kabelem a zkopíruj .fit ze složky Garmin/Activity.",
      "Coros / Suunto / Polar: v aplikaci (u Polaru na webu Flow) otevři trénink → ⋯ → Export a vyber FIT (nejlepší) nebo GPX.",
      "Amazfit / Zepp: aplikace Zepp umí sdílet jen obrázky. Nech Zepp synchronizovat se Stravou (Profil → Propojené aplikace), pak na webu Stravy otevři aktivitu → ⋯ → Export GPX (nebo Exportovat originál).",
      "Strava: aktivita → ⋯ → Export GPX. Celý účet: Nastavení → Můj účet → Stáhnout nebo smazat účet → .zip pak stačí pustit sem.",
      "Apple Watch: použij pomocnou aplikaci (HealthFit, RunGap), která exportuje FIT/GPX, a soubor pak sdílej sem.",
      "Kroky v aplikacích se můžou mírně lišit. Když soubor web odmítne, pošli ho správci.",
    ],
    auto_fill: "Doplnit místo a vítr automaticky", auto_fill_hint: "Poloha trasy se odešle službám OpenStreetMap (název místa) a Open-Meteo (vítr). Vítr je odhad z modelu počasí, zkontroluj ho.", auto_done: "Automaticky doplněno: {x}. Zkontroluj to.", auto_fail: "Místo / vítr se nepodařilo zjistit (offline?). Doplň je ručně.", enrich_btn: "✨ Doplnit místo a vítr podle trasy", a_date: "datum", a_place: "místo", a_wind: "vítr", a_device: "hodinky",
    spots_admin: "Spoty (správce)", spot_rename: "Přejmenovat / sloučit", spot_rename_hint: "Změní název u všech session tohoto spotu. Pokud nový název už existuje, spoty se sloučí.", spot_clear: "Odebrat místo ze session", spot_done: "Hotovo – upraveno {n} session.", spot_name_new: "Správný název",
    more: "Více", home: "Domů", install_app: "Nainstalovat aplikaci", install_ios: "Na iPhonu: Sdílet → Přidat na plochu", close: "Zavřít", back: "Zpět", theme: "Vzhled",
    explore: "Zobrazit žebříčky", top_year: "Top 10 – rok", top_month: "Top 10 – měsíc", latest: "Poslední session",
    rank: "#", name: "Jméno", cc: "Země", speed: "Rychlost (kn)", date: "Datum", distance: "Vzdálenost (km)",
    metric: "Kategorie", period: "Období", sport: "Sport", all_time: "Celkově", year: "Tento rok", month: "Tento měsíc",
    country_filter: "Země (např. CZ)", empty: "Zatím tu nic není.", loading: "Načítám…",
    email: "E-mail", password: "Heslo (min. 6 znaků)", display_name: "Zobrazované jméno", country_code: "Kód země (CZ, DE…)",
    signin: "Přihlásit se", signup: "Vytvořit účet", have_acc: "Už máš účet?", no_acc: "Jsi tu poprvé?",
    check_mail: "Účet vytvořen. Pokud je zapnuté potvrzení e-mailem, zkontroluj schránku a pak se přihlas. Nový účet se odemkne po schválení správcem (nebo hned, pokud ses registroval přes pozvánku).", pw_reset: "Reset hesla", pw_temp: "Dočasné heslo pro", pw_temp_hint: "Pošli ho členovi. Po přihlášení si hned zvolí vlastní heslo.", pw_title: "Zvol si nové heslo", pw_new: "Nové heslo (min. 8 znaků)", pw_new2: "Heslo ještě jednou", pw_save: "Uložit heslo", pw_saved: "Heslo změněno.", pw_mismatch: "Hesla se neshodují.", pw_short: "Aspoň 8 znaků.", pw_forced: "Správce ti heslo resetoval. Zvol si teď vlastní.", pw_change: "Změnit heslo", signup_steps: "Účet vytvořen. 1) Pokud ti přišel e-mail, klikni na odkaz v něm. 2) Přihlas se. 3) Správce ti účet schválí – do té doby si můžeš vyplnit profil.", err_timeout: "Server neodpovídá (15 s). Obnov stránku (Ctrl+F5) a zkus to znovu.", view: "Pohled", view_best: "Nejlepší na jezdce", view_all: "Všechny záznamy", src_all: "Všechny zdroje", q_doppler: "Použita Dopplerova rychlost ze zařízení (nejpřesnější).", q_pos: "V souboru není Dopplerova rychlost – rychlost je spočtená z poloh a může být o 10–15 % nadsazená. Pro přesný výsledek nahraj soubor .FIT z hodinek.", q_fixed: "Odstraněno {n} chybných bodů GPS.", q_bad: "data GPS nejsou použitelná (nereálné rychlosti)", hover_hint: "Najeď myší nebo prstem na graf či mapu a uvidíš rychlost.", track_max: "Nejvyšší rychlost podél trasy", smooth2: "vyhlazeno 2 s", runs_title: "Nejlepší úseky", runs_start: "Začátek", runs_len: "Délka", runs_avg: "Průměr nejlepších", runs_old: "Podrobná analýza úseků je u session nahraných po této aktualizaci.", q_rate: "záznam méně často než 1× za sekundu – nastav v hodinkách záznam každou 1 s (ne „chytrý“ interval)", q_slow: "záznam po {s} s – výsledky jsou méně spolehlivé (nastav 1 s)", runs_leg: "Z každého úseku mezi obraty je uvedena jen nejlepší hodnota (1/Leg).", old_calc: "Hodnota 2 s ({a} {u}) a graf ({b} {u}) se liší – session byla uložena starým, méně přesným výpočtem. Smaž ji a nahraj soubor znovu.", incons: "Uložené hodnoty si neodpovídají: Max (2 s) je {b} {u}, ale maximum v grafu je {c} {u} (nebo je delší průměr vyšší než kratší).", vals_ok: "Hodnoty odpovídají grafu.", fix_vals: "Opravit hodnoty", value: "Hodnota", forgot: "Zapomenuté heslo?", resend: "Poslat potvrzovací e-mail znovu", reset_sent: "E-mail pro obnovu hesla odeslán. Zkontroluj schránku (i spam).", resend_sent: "Potvrzovací e-mail odeslán znovu. Zkontroluj schránku (i spam).", need_email: "Nejdřív vyplň e-mail.", show_pw: "Zobrazit heslo", err_bad: "Špatný e-mail nebo heslo. Pokud ses právě registroval, nejdřív potvrď e-mail (tlačítko níže).", err_unconf: "E-mail ještě není potvrzený. Klikni na odkaz v e-mailu, nebo ho pošli znovu níže.", err_exists: "Tento e-mail už je registrovaný – přihlas se.", err_rate: "Příliš mnoho pokusů. Počkej minutu a zkus to znovu.", quick: "Rychlý zápis (bez GPS)", quick_hint: "Jen rychlost + fotky – zabere 20 vteřin.", be_first: "Zatím tu nic není – buď první, kdo přidá session!",
    choose_file: "Vyber GPX soubor", title: "Název", location: "Místo", save: "Uložit session",
    parsed: "Analýza", saved: "Session uložena!", login_first: "Pro přidání session se přihlas.",
    setup_needed: "Supabase ještě není nastaven. Uprav js/config.js (viz README).",
    delete: "Smazat session", confirm_del: "Opravdu smazat tuto session?", best_of: "Nejlepší session každého surfaře",
    max_peak: "Max (špička)", max_2s: "Max (2 s)", max_10s: "10 s", best_hour: "1 hodina", best_mile: "Námořní míle", best_alpha: "Alpha 500", distance_km: "Vzdálenost",
    duration: "Délka", sessions_of: "Session", pbs: "Osobní rekordy", not_found: "Nenalezeno.",
    track_speed: "Rychlost podél trasy", all: "Vše", short: "GPX soubor je příliš krátký nebo nemá časové značky.",
    pe_r_card: "Karta / náhled (4:3)", pe_r_wide: "Široká fotka (16:9)", pe_r_sq: "Čtverec (1:1)", pe_p_card: "jako karta", pe_p_wide: "jako široká fotka", pe_manage: "Upravit fotky", pe_close: "Zavřít", pe_crop: "Oříznout", pe_blur: "Skrýt obličeje", pe_undo: "Zpět", pe_free: "Volně", pe_cancel: "Zrušit", pe_apply_crop: "Oříznout teď", pe_done: "Uložit fotku", pe_edit: "Upravit", pe_hint_crop: "Rámeček ukazuje formát, v jakém se fotka na webu zobrazí. Posuň ho, kam chceš, rohy ho zvětší nebo zmenší, nebo nakresli nový.", pe_hint_blur: "Přejeď přes obličej (nebo cokoli soukromého) – překryje se mozaikou, kterou už v uložené fotce nejde vrátit.", boat_name: "Loď / číslo plachty", device: "GPS zařízení", device_other: "Jiné…", mount: "Umístění", fin_label: "Ploutev", dop_on: "Doppler", dop_off: "bez Dopplera", dev_any: "Jakékoli zařízení", dop_only: "Jen s Dopplerem", info_rules_h: "Pravidla", info_rules: ["Kategorie: Max (2 s), 10 s, 100 m, 250 m, 500 m, 1 NM, Alpha 500, 1 hodina, vzdálenost.","Každá jízda se počítá jednou (nová začíná po obratu nebo zastavení); 1 NM, Alpha a 1 hodina smějí obsahovat obraty. Alpha 500 = 500 m s obratem, start a cíl do 50 m.","Filtr dat: HDOP nejvýš 5, aspoň 5 satelitů, zrychlení nejvýš 5 m/s².","Záznam musí být 1 vzorek za sekundu nebo častěji, žádný „chytrý“ interval. Přednost má Dopplerova rychlost (FIT/GPX s rychlostí)."], info_watch_h: "Nastavení hodinek", info_watch: ["Nastav záznam GPS na každou 1 sekundu (Garmin: Záznam = Každou sekundu, ne Chytře; u jiných značek hledej „interval záznamu“ / „přesnost GPS“). Přesné menu zjisti v návodu ke svému modelu.","Použij nejlepší režim GPS (všechny družicové systémy, dvoupásmové GPS pokud ho hodinky mají) a před startem počkej na zachycení signálu.","Nos je na paži nebo na helmě, ne pod rukávem ani v kapse; anténa má mít výhled k obloze.","Po session exportuj soubor .FIT (nejlepší) nebo .GPX. Zepp (Amazfit): export z aplikace nebo přes Strava; zkontroluj, že soubor obsahuje rychlost.","Soubor neupravuj, nestříhej ani nepřevádej – nahraj originál."], info_title: "Jak to funguje",
    info_body: [
      "1. Zaznamenej session v GPS hodinkách nebo mobilní aplikaci, která umí export GPX (Garmin, Coros, Locosys, GPSResults, Woosh…).",
      "2. Vytvoř si účet a nahraj GPX soubor. Analýza běží přímo v prohlížeči – ukládají se jen výsledky a odlehčená trasa.",
      "3. Tvoje nejlepší 2 s, 10 s, 1 hodina, námořní míle, Alpha 500 a vzdálenost se objeví v žebříčcích.",
      "Rychlost se bere z Dopplerovy hodnoty, pokud ji soubor obsahuje, jinak z vyhlazených poloh. Chybné body GPS se odstraní automaticky.",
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
const safeUrl = (u) => { try { const x = new URL(String(u || ""), location.href); return x.protocol === "https:" || x.protocol === "blob:" ? x.href : ""; } catch { return ""; } };
const eu = (u) => esc(safeUrl(u));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (n, d = 2) => (n == null ? "–" : Number(n).toFixed(d));
/* speed units: data is stored in knots, converted only for display */
const UNITS = { kmh: { f: 1.852, l: "km/h", max: 120 }, kn: { f: 1, l: "kn", max: 60 }, mph: { f: 1.15078, l: "mph", max: 72 } };
let unit = (() => { try { const u = localStorage.getItem("unit"); return UNITS[u] ? u : "kmh"; } catch { return "kmh"; } })();
const F = () => UNITS[unit].f;
const ul = () => UNITS[unit].l;
const DEVICES = ["Amazfit T-Rex 3", "Amazfit (other)", "Garmin", "Suunto", "Coros", "Polar", "Apple Watch", "Locosys GT-31/GW-52", "Motion / ESP-GPS / Gyro1", "Phone"];
const GEAR = {
  sail_type: ["Monofilm", "X-Ply", "Monofilm + carbon (race)", "Dacron", "Wing / foil film", "Other"],
  mast: ["100% carbon", "90% carbon", "75% carbon", "60% carbon", "50% carbon", "30% carbon", "Alu / other"],
  board_mat: ["Full carbon", "Carbon sandwich", "Epoxy / wood", "Wood", "PE / ABS", "Other"],
  fin_mat: ["Carbon", "G10", "Carbon + G10", "Metal", "Other"],
};
const GEAR_KEYS = Object.keys(GEAR);
const gearOpts = (k) => `<option value="">—</option>${GEAR[k].map((v) => `<option>${v}</option>`).join("")}`;
const MOUNTS = { boat: ["Loď", "Boat"], wrist: ["Zápěstí", "Wrist"], arm: ["Paže", "Arm"], helmet: ["Helma", "Helmet"], board: ["Prkno", "Board"], chest: ["Hrudník", "Chest"] };
const mountName = (k) => (MOUNTS[k] ? MOUNTS[k][lang === "cs" ? 0 : 1] : k);
const SPEED_KEYS = ["max_2s", "max_10s", "best_hour", "best_mile", "best_alpha"];
const sp = (kn, d = 2) => (kn == null ? "–" : fmt(kn * F(), d));          // knots -> display unit
const sv = (k, v, d = 2) => (SPEED_KEYS.includes(k) ? sp(v, d) : fmt(v, d)); // by metric key
const toKn = (v) => v / F();                                              // display unit -> knots
const flag = (cc) =>
  cc && /^[A-Za-z]{2}$/.test(cc)
    ? String.fromCodePoint(...[...cc.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65))
    : "🏳️";
const METRICS = ["max_2s", "max_10s", "best_hour", "best_mile", "best_alpha", "distance_km"];
const SPORTS = ["windsurf", "foil", "wing", "kite", "505", "Hobie Cat"];
const BOATS = ["505", "Hobie Cat"];

/* ---------- badges ---------- */
const BADGES = [
  ["b_first", "🌊", (c) => c.n >= 1], ["b_s10", "🔟", (c) => c.n >= 10], ["b_s50", "🏅", (c) => c.n >= 50],
  ["b_k40", "⚡", (c) => c.kmh >= 40], ["b_k60", "🔥", (c) => c.kmh >= 60], ["b_k70", "🚀", (c) => c.kmh >= 70], ["b_max", "👑", (c) => c.kmh > 0 && c.kmh >= c.siteMax - 0.05],
  ["b_big", "💨", (c) => c.big > 0], ["b_photo", "📸", (c) => c.photos > 0], ["b_km100", "🗺️", (c) => c.km >= 100],
];
let siteMaxKmh = 0;
function badgesHtml(ss) {
  const gpx = (ss || []).filter((r) => (r.source || "gpx") !== "manual");
  const c = {
    n: (ss || []).length, kmh: Math.max(0, ...gpx.map((r) => (r.max_2s || 0) * 1.852)),
    big: (ss || []).filter((r) => r.big_day).length, photos: (ss || []).filter((r) => galleryOf(r).length).length,
    siteMax: siteMaxKmh,
    km: gpx.reduce((a, r) => a + (r.distance_km || 0), 0),
  };
  return `<div class="badges">${BADGES.map(([k, ic, f]) => `<span class="bdg${f(c) ? "" : " off"}" title="${t(k)}"><i>${ic}</i>${t(k)}</span>`).join("")}</div>`;
}
const csvOf = (rows) => rows.map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
function download(name, text, type = "text/csv") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["﻿" + text], { type: type + ";charset=utf-8" }));
  a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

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
let theme = (() => { try { return localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); } catch { return "light"; } })();
document.documentElement.dataset.theme = theme;
let deferredInstall = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredInstall = e; try { renderNav(); } catch {} });
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone;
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
  if (me) { const pr = await sb.from("profile_private").select("must_change").eq("id", user.id).maybeSingle(); me.must_change = !!pr.data?.must_change; }
  let inv = null; try { inv = localStorage.getItem("invite"); } catch {}
  if (inv && me && me.approved === false) {
    const r = await sb.rpc("redeem_invite", { p_code: inv });
    if (r.data === true) { me.approved = true; }
    try { localStorage.removeItem("invite"); } catch {}
  }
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
    ? `<img class="av ${size}" src="${eu(p.avatar_url)}" alt="">`
    : `<span class="av ${size}">${initial(p?.display_name)}</span>`;
const cover = (url, id) =>
  url
    ? `<img class="cover-img" loading="lazy" src="${eu(url)}" alt="">`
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

/* ---------- simple photo editor: crop, rotate, hide faces (mosaic) ---------- */
async function loadBitmap(file) {
  try { return await createImageBitmap(file, { imageOrientation: "from-image" }); }
  catch { return await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = URL.createObjectURL(file); }); }
}
function photoEditor(file, opts = {}) {
  return new Promise(async (resolve) => {
    let bmp; try { bmp = await loadBitmap(file); } catch { return resolve(null); }
    const MAXW = 2400, k0 = Math.min(1, MAXW / Math.max(bmp.width, bmp.height));
    const mk = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
    let src = mk(Math.round(bmp.width * k0), Math.round(bmp.height * k0));
    src.getContext("2d").drawImage(bmp, 0, 0, src.width, src.height);
    const hist = [];
    const push = () => { const c = mk(src.width, src.height); c.getContext("2d").drawImage(src, 0, 0); hist.push(c); if (hist.length > 8) hist.shift(); };
    let mode = "crop", ratio = opts.ratio ?? 1.3333, sel = null, drag = null, scale = 1;

    const back = document.createElement("div"); back.className = "pe-back";
    back.innerHTML = `<div class="pe-box" role="dialog" aria-modal="true">
      <div class="pe-bar">
        <button class="chip on" data-m="crop">✂ ${t("pe_crop")}</button>
        <button class="chip" data-m="blur">🙈 ${t("pe_blur")}</button>
        <button class="chip" data-a="rotl">⟲</button><button class="chip" data-a="rotr">⟳</button>
        <button class="chip" data-a="undo">↶ ${t("pe_undo")}</button>
        <select id="pe-ratio"><option value="1.3333">${t("pe_r_card")}</option><option value="1.7778">${t("pe_r_wide")}</option><option value="1">${t("pe_r_sq")}</option><option value="0">${t("pe_free")}</option></select>
      </div>
      <p class="muted" id="pe-hint"></p>
      <div class="pe-stage"><canvas id="pe-c"></canvas></div>
      <div class="pe-prev"><div><canvas id="pv1" width="160" height="120"></canvas><small>${t("pe_p_card")}</small></div><div><canvas id="pv2" width="240" height="135"></canvas><small>${t("pe_p_wide")}</small></div></div>
      <div class="pe-bar pe-foot"><button class="btn alt" data-a="cancel">${t("pe_cancel")}</button><button class="btn ghost" data-a="applycrop">${t("pe_apply_crop")}</button><button class="btn" data-a="done">${t("pe_done")}</button></div>
    </div>`;
    document.body.classList.add("pe-open");
    document.body.appendChild(back);
    const cv = back.querySelector("#pe-c"), ctx = cv.getContext("2d"), hint = back.querySelector("#pe-hint");

    const stage = back.querySelector(".pe-stage");
    const fit = () => { // the canvas fills the free space between the toolbar and the buttons
      const old = scale, aw = Math.max(120, stage.clientWidth - 8), ah = Math.max(100, stage.clientHeight - 8);
      scale = Math.min(aw / src.width, ah / src.height, 1);
      cv.width = Math.max(1, Math.round(src.width * scale)); cv.height = Math.max(1, Math.round(src.height * scale));
      if (sel && old && old !== scale) { const k = scale / old; sel = { x: sel.x * k, y: sel.y * k, w: sel.w * k, h: sel.h * k }; }
      draw();
    };
    const initSel = () => { // show the chosen format straight away: the biggest centred frame of that shape
      let w = Math.min(cv.width, cv.height * ratio), h = w / ratio;
      sel = { x: (cv.width - w) / 2, y: (cv.height - h) / 2, w, h };
    };
    const preview = () => { // how the site will show the photo: cards 4:3, wide cover 16:9 (centred crop of the frame)
      const f = 1 / scale, r = sel && mode === "crop" ? { x: sel.x * f, y: sel.y * f, w: sel.w * f, h: sel.h * f } : { x: 0, y: 0, w: src.width, h: src.height };
      for (const id of ["pv1", "pv2"]) {
        const c = back.querySelector("#" + id), g = c.getContext("2d"), tr = c.width / c.height, rr = r.w / r.h;
        let sw = r.w, sh = r.h; if (rr > tr) sw = r.h * tr; else sh = r.w / tr;
        g.fillStyle = "#111"; g.fillRect(0, 0, c.width, c.height);
        g.drawImage(src, r.x + (r.w - sw) / 2, r.y + (r.h - sh) / 2, sw, sh, 0, 0, c.width, c.height);
      }
    };
    const draw = () => {
      if (mode === "crop" && !sel && ratio) initSel();
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(src, 0, 0, cv.width, cv.height);
      if (mode === "crop" && sel) {
        ctx.fillStyle = "rgba(5,8,30,.55)";
        ctx.fillRect(0, 0, cv.width, sel.y); ctx.fillRect(0, sel.y + sel.h, cv.width, cv.height - sel.y - sel.h);
        ctx.fillRect(0, sel.y, sel.x, sel.h); ctx.fillRect(sel.x + sel.w, sel.y, cv.width - sel.x - sel.w, sel.h);
        ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.strokeRect(sel.x, sel.y, sel.w, sel.h);
        ctx.fillStyle = "#ff5a1f";
        for (const [x, y] of [[sel.x, sel.y], [sel.x + sel.w, sel.y], [sel.x, sel.y + sel.h], [sel.x + sel.w, sel.y + sel.h]]) ctx.fillRect(x - 10, y - 10, 20, 20);
      }
      if (mode === "blur" && drag?.kind === "blur") { ctx.strokeStyle = "#ff5a1f"; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.strokeRect(drag.r.x, drag.r.y, drag.r.w, drag.r.h); ctx.setLineDash([]); }
      hint.textContent = mode === "crop" ? t("pe_hint_crop") : t("pe_hint_blur");
      preview();
    };
    const norm = (x0, y0, x1, y1) => ({ x: Math.min(x0, x1), y: Math.min(y0, y1), w: Math.abs(x1 - x0), h: Math.abs(y1 - y0) });
    const pt = (e) => { const r = cv.getBoundingClientRect(); return [Math.max(0, Math.min(cv.width, (e.clientX - r.left) * (cv.width / r.width))), Math.max(0, Math.min(cv.height, (e.clientY - r.top) * (cv.height / r.height)))]; };
    let touch = false; // fingers need bigger handles
    const corner = (x, y) => sel && [[sel.x, sel.y, 0], [sel.x + sel.w, sel.y, 1], [sel.x, sel.y + sel.h, 2], [sel.x + sel.w, sel.y + sel.h, 3]].find(([cx, cy]) => Math.abs(cx - x) < (touch ? 34 : 16) && Math.abs(cy - y) < (touch ? 34 : 16));
    const inside = (x, y) => sel && x > sel.x && x < sel.x + sel.w && y > sel.y && y < sel.y + sel.h;
    const withRatio = (x0, y0, x1, y1) => { // keep the aspect ratio when one is chosen
      if (!ratio) return norm(x0, y0, x1, y1);
      let w = Math.abs(x1 - x0), h = Math.abs(y1 - y0);
      if (w / (h || 1) > ratio) w = h * ratio; else h = w / ratio;
      return { x: x1 < x0 ? x0 - w : x0, y: y1 < y0 ? y0 - h : y0, w, h };
    };
    cv.style.touchAction = "none";
    cv.onpointerdown = (e) => {
      touch = e.pointerType === "touch"; cv.setPointerCapture(e.pointerId);
      const [x, y] = pt(e);
      if (mode === "blur") { drag = { kind: "blur", x0: x, y0: y, r: { x, y, w: 0, h: 0 } }; return; }
      const c = corner(x, y);
      if (c) { const o = [[sel.x + sel.w, sel.y + sel.h], [sel.x, sel.y + sel.h], [sel.x + sel.w, sel.y], [sel.x, sel.y]][c[2]]; drag = { kind: "new", x0: o[0], y0: o[1] }; }
      else if (inside(x, y)) drag = { kind: "move", dx: x - sel.x, dy: y - sel.y };
      else drag = { kind: "new", x0: x, y0: y };
    };
    cv.onpointermove = (e) => {
      if (!drag) return;
      const [x, y] = pt(e);
      if (drag.kind === "blur") drag.r = norm(drag.x0, drag.y0, x, y);
      else if (drag.kind === "new") sel = withRatio(drag.x0, drag.y0, x, y);
      else if (drag.kind === "move") sel = { ...sel, x: Math.max(0, Math.min(cv.width - sel.w, x - drag.dx)), y: Math.max(0, Math.min(cv.height - sel.h, y - drag.dy)) };
      draw();
    };
    cv.onpointerup = () => {
      if (drag?.kind === "blur" && drag.r.w > 6 && drag.r.h > 6) { // mosaic over the dragged area (cannot be undone from the saved photo)
        push();
        const r = drag.r, f = 1 / scale, sx = r.x * f, sy = r.y * f, sw = r.w * f, sh = r.h * f;
        const px = Math.max(8, Math.round(Math.max(sw, sh) / 7)), tiny = mk(Math.max(1, Math.round(sw / px)), Math.max(1, Math.round(sh / px)));
        tiny.getContext("2d").drawImage(src, sx, sy, sw, sh, 0, 0, tiny.width, tiny.height);
        const g = src.getContext("2d"); g.imageSmoothingEnabled = false; g.drawImage(tiny, 0, 0, tiny.width, tiny.height, sx, sy, sw, sh); g.imageSmoothingEnabled = true;
      }
      drag = null; draw();
    };
    const onresize = () => fit();
    const close = (v) => { back.remove(); document.body.classList.remove("pe-open"); document.removeEventListener("keydown", onkey); window.removeEventListener("resize", onresize); resolve(v); };
    const onkey = (e) => { if (e.key === "Escape") close(null); };
    document.addEventListener("keydown", onkey);
    const rotate = (dir) => { push(); const c = mk(src.height, src.width), g = c.getContext("2d"); g.translate(c.width / 2, c.height / 2); g.rotate((dir * Math.PI) / 2); g.drawImage(src, -src.width / 2, -src.height / 2); src = c; sel = null; fit(); };
    const applyCrop = () => {
      if (!sel || sel.w < 10 || sel.h < 10) return;
      push(); const f = 1 / scale, c = mk(Math.round(sel.w * f), Math.round(sel.h * f));
      c.getContext("2d").drawImage(src, sel.x * f, sel.y * f, sel.w * f, sel.h * f, 0, 0, c.width, c.height); src = c; sel = null; fit();
    };
    back.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) { if (e.target === back) close(null); return; }
      if (b.dataset.m) { mode = b.dataset.m; back.querySelectorAll("[data-m]").forEach((x) => x.classList.toggle("on", x === b)); sel = null; draw(); }
      const act = b.dataset.a;
      if (act === "rotl") rotate(-1); else if (act === "rotr") rotate(1);
      else if (act === "undo") { const h = hist.pop(); if (h) { src = h; sel = null; fit(); } }
      else if (act === "applycrop") applyCrop();
      else if (act === "cancel") close(null);
      else if (act === "done") { if (mode === "crop" && sel && sel.w > 10) applyCrop(); const k = Math.min(1, 1600 / Math.max(src.width, src.height)), o = mk(Math.round(src.width * k), Math.round(src.height * k)); o.getContext("2d").drawImage(src, 0, 0, o.width, o.height); o.toBlob((bl) => close(bl), "image/jpeg", 0.9); }
    });
    back.querySelector("#pe-ratio").value = String(ratio);
    back.querySelector("#pe-ratio").onchange = (e) => { ratio = +e.target.value; sel = null; draw(); };
    window.addEventListener("resize", onresize);
    requestAnimationFrame(fit);
  });
}

async function fetchAsFile(url) {
  const r = await fetch(url, { mode: "cors", cache: "no-store" });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const b = await r.blob();
  return new File([b], "photo.jpg", { type: b.type || "image/jpeg" });
}
const storagePath = (url) => { const m = /\/object\/public\/photos\/(.+)$/.exec(url || ""); return m ? decodeURIComponent(m[1]) : null; };

/* edit or remove the photos of an existing session */
function managePhotos(s) {
  let list = galleryOf(s);
  const back = document.createElement("div"); back.className = "pe-back";
  const render = () => {
    back.innerHTML = `<div class="pe-box pe-list"><h3>${t("pe_manage")}</h3><div class="pthumbs">${list.map((u, i) => `<div class="pth"><img src="${eu(u)}" alt=""><button type="button" class="btn small" data-e="${i}">✂ ${t("pe_edit")}</button><button type="button" class="btn small danger" data-x="${i}">✕ ${t("delete")}</button></div>`).join("") || `<p class="muted">${t("empty")}</p>`}</div><div id="pm-msg"></div><div class="pe-bar"><button class="btn" data-c="1">${t("pe_close")}</button></div></div>`;
    back.querySelector("[data-c]").onclick = () => { back.remove(); document.body.classList.remove("pe-open"); route(); };
    const save = async (next, msg) => {
      const { error } = await sb.from("sessions").update({ photos: next, photo_url: next[0] || null }).eq("id", s.id);
      if (error) { back.querySelector("#pm-msg").innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return false; }
      list = next; s.photos = next; s.photo_url = next[0] || null; return true;
    };
    back.querySelectorAll("[data-e]").forEach((b) => (b.onclick = async () => {
      const i = +b.dataset.e, msg = back.querySelector("#pm-msg");
      try {
        const f = await fetchAsFile(list[i]);
        const r = await photoEditor(f, { ratio: 1.3333 });
        if (!r) return;
        msg.textContent = "…";
        const nu = await uploadPhoto(r), old = list[i], next = list.slice(); next[i] = nu;
        if (await save(next)) { const p = storagePath(old); if (p) sb.storage.from("photos").remove([p]).catch(() => {}); render(); }
      } catch (err) { msg.innerHTML = `<div class="msg err">${esc(err.message || err)}</div>`; }
    }));
    back.querySelectorAll("[data-x]").forEach((b) => (b.onclick = async () => {
      if (!confirm(t("confirm_del"))) return;
      const i = +b.dataset.x, old = list[i], next = list.filter((_, k) => k !== i);
      if (await save(next)) { const p = storagePath(old); if (p) sb.storage.from("photos").remove([p]).catch(() => {}); render(); }
    }));
  };
  document.body.appendChild(back); document.body.classList.add("pe-open"); render();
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

async function fetchRanking({ metric, period = "all", sport = "", country = "", source = "gpx", sail = "", all = false, device = "", dop = false, stype = "", limit = 10 }) {
  let q = sb
    .from("sessions")
    .select(`id,user_id,session_date,source,sail_m2,device,doppler,${stype ? "sail_type," : ""}${metric},profiles!user_id(display_name,country,avatar_url)`)
    .not(metric, "is", null)
    .order(metric, { ascending: false })
    .limit(all ? 1000 : 400);
  const [from, to] = periodRange(period);
  if (from) q = q.gte("session_date", from).lte("session_date", to);
  if (sport) q = q.eq("sport", sport);
  const { data, error } = await q;
  if (error) throw error;
  const seen = new Set();
  const out = [];
  for (const r of data) {
    if (source && (r.source || "gpx") !== source) continue;
    if (sail) { const m2 = r.sail_m2; if (m2 == null || (sail === "s" ? m2 >= 5 : sail === "m" ? m2 < 5 || m2 > 6.5 : m2 <= 6.5)) continue; }
    if (device && (r.device || "") !== device) continue;
    if (dop && !r.doppler) continue;
    if (stype && r.sail_type !== stype) continue;
    if (country && (r.profiles?.country || "").toUpperCase() !== country.toUpperCase()) continue;
    if (!all) { if (seen.has(r.user_id)) continue; seen.add(r.user_id); }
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

function rankTable(rows, metric, showSrc = false) {
  if (!rows.length) return `<p class="muted">${t("empty")}</p>`;
  const max = Math.max(...rows.map((r) => r[metric] || 0)) || 1;
  return `<table class="rank sortable"><thead><tr><th>${t("rank")}</th><th>${t("name")}</th><th>${t("cc")}</th><th>${metric === "distance_km" ? "km" : ul()}</th><th>${t("date")}</th>${showSrc ? `<th>${t("src")}</th>` : ""}</tr></thead><tbody>
  ${rows.map((r, i) => `<tr data-href="#/session/${r.id}">
    <td class="rk-n">${i + 1}</td>
    <td><div class="who">${avatar(r.profiles)}<a href="#/user/${r.user_id}">${esc(r.profiles?.display_name || "?")}</a></div></td>
    <td>${flag(r.profiles?.country)}</td>
    <td class="num"><div class="bar"><span class="trk"><i style="--w:${(((r[metric] || 0) / max) * 100).toFixed(1)}%"></i></span><a href="#/session/${r.id}">${sv(metric, r[metric])}</a></div></td>
    <td class="muted">${esc(r.session_date)}</td>${showSrc ? `<td>${srcTag(r)}</td>` : ""}</tr>`).join("")}</tbody></table>`;
}

/* ---------- nav ---------- */
function renderNav() {
  const h = location.hash || "#/";
  const link = (href, label) => `<a href="${href}" class="${h.startsWith(href) && (href !== "#/" || h === "#/") ? "active" : ""}">${label}</a>`;
  $("#nav").innerHTML = `
    <span class="navlinks">
    ${link("#/rankings", t("rankings"))}
    ${link("#/riders", t("riders"))}
    ${link("#/photos", t("photos_nav"))}
    ${link("#/spots", t("spots"))}
    ${link("#/teams", t("teams"))}
    ${link("#/forum", t("forum"))}
    ${link("#/upload", t("upload"))}
    ${link("#/info", t("info"))}
    ${isAdmin() ? link("#/admin", t("admin") + (pendingCount ? ` <span class="cnt">${pendingCount}</span>` : "")) : ""}
    ${user ? `<a href="#/user/${user.id}">👤</a><button class="link" id="logout">${t("logout")}</button>` : link("#/login", t("login"))}
    </span>
    <span class="tools">
    <button class="link" id="theme" title="${t("theme")}">${theme === "dark" ? "☀️" : "🌙"}</button>
    <button class="link" id="unit" title="Units">${ul()}</button>
    <span class="lang" role="group" aria-label="Language"><button data-l="cs" class="${lang === "cs" ? "on" : ""}">CZ</button><button data-l="en" class="${lang === "en" ? "on" : ""}">EN</button></span>
    </span>`;
  $$("#nav .lang button").forEach((b) => (b.onclick = () => { lang = b.dataset.l; localStorage.setItem("lang", lang); window.addEventListener("unhandledrejection", (e) => showFatal(e.reason));
window.addEventListener("error", (e) => showFatal(e.error || e.message));
function showFatal(err) {
  try {
    let b = document.getElementById("fatal");
    if (!b) { b = document.createElement("div"); b.id = "fatal"; b.className = "demo-banner pend"; document.body.prepend(b); }
    b.textContent = "⚠ " + String((err && err.message) || err).slice(0, 200);
  } catch {}
}
document.documentElement.lang = lang; route(); }));
  const ft = $("footer"); if (ft) ft.innerHTML = lang === "cs" ? "Vytvořil <b>Zajda</b> · SpeedLog · rychlost v km/h, uzlech nebo mph · zdarma &amp; open" : "Made by <b>Zajda</b> · SpeedLog · speeds in km/h, kn or mph · free &amp; open";
  $("#unit").onclick = () => { const o = Object.keys(UNITS); unit = o[(o.indexOf(unit) + 1) % o.length]; try { localStorage.setItem("unit", unit); } catch {} route(); };
  $("#theme").onclick = () => { theme = theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = theme; try { localStorage.setItem("theme", theme); } catch {} renderNav(); };
  const lo = $("#logout");
  if (lo) lo.onclick = async () => { await sb.auth.signOut(); location.hash = "#/"; };
  renderTabbar(h);
}

/* ---------- mobile bottom bar ---------- */
function renderTabbar(h) {
  let bar = $("#tabbar");
  if (!bar) { bar = document.createElement("nav"); bar.id = "tabbar"; document.body.appendChild(bar); }
  const tab = (href, ic, label, extra = "") => `<a href="${href}" class="${extra}${h === href || (href !== "#/" && h.startsWith(href)) ? " on" : ""}"><i>${ic}</i><span>${label}</span></a>`;
  bar.innerHTML = `${tab("#/", "🏠", t("home"))}${tab("#/rankings", "🏆", t("rankings"))}${tab("#/upload", "＋", t("upload"), "plus")}${tab("#/spots", "📍", t("spots"))}<button id="more"><i>☰</i><span>${t("more")}</span></button>`;
  $("#more").onclick = openMore;
}
function openMore() {
  $("#sheet")?.remove();
  const l = (href, ic, label) => `<a href="${href}"><i>${ic}</i>${label}</a>`;
  const sh = document.createElement("div");
  sh.id = "sheet";
  sh.innerHTML = `<div class="sheet-bg"></div><div class="sheet-body">
    ${l("#/riders", "🏄", t("riders"))}${l("#/photos", "📷", t("photos_nav"))}${l("#/forum", "💬", t("forum"))}${l("#/teams", "👥", t("teams"))}${l("#/challenges", "🎯", t("challenges"))}${l("#/record", "📱", t("record"))}${l("#/info", "ℹ️", t("info"))}
    ${user ? l("#/user/" + user.id, "👤", t("my_stats")) : l("#/login", "🔑", t("login"))}
    ${isAdmin() ? l("#/admin", "🛠", t("admin") + (pendingCount ? ` (${pendingCount})` : "")) : ""}
    ${deferredInstall ? `<button id="inst"><i>📲</i>${t("install_app")}</button>` : (!isStandalone() && /iphone|ipad/i.test(navigator.userAgent) ? `<p class="muted">${t("install_ios")}</p>` : "")}
    ${user ? `<button id="lo2"><i>🚪</i>${t("logout")}</button>` : ""}
    <button id="shclose" class="btn ghost">${t("close")}</button></div>`;
  document.body.appendChild(sh);
  const close = () => sh.remove();
  sh.querySelector(".sheet-bg").onclick = close; $("#shclose").onclick = close;
  sh.querySelectorAll("a").forEach((a) => (a.onclick = close));
  if ($("#inst")) $("#inst").onclick = async () => { close(); deferredInstall.prompt(); deferredInstall = null; };
  if ($("#lo2")) $("#lo2").onclick = async () => { close(); await sb.auth.signOut(); location.hash = "#/"; };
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
  <div class="rider-bg">${p.photo_action ? `<img src="${eu(p.photo_action)}" alt="" loading="lazy">` : `<div class="cover-art" style="--h:${hashHue(p.id)}"></div>`}</div>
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
        <div class="row"><a class="btn" href="#/upload">${t("upload")}</a><a class="btn alt" href="#/upload/manual">${t("quick")}</a><a class="btn alt" href="#/rankings">${t("explore")}</a></div>
        <div class="counters" id="counters"></div>
      </div>
      <div class="gauge" id="gauge">${gaugeSvg()}
        <div class="g-read"><b id="g-num" data-n="0">0</b><span>${ul()}</span><small id="g-who">${t("podium")}</small></div></div>
    </section>
    <div class="ticker" id="ticker" hidden><div class="tk-track" id="tk"></div></div>
    <div id="chbanner"></div>
    <div id="follfeed"></div>
    <h2>${t("podium")}</h2><div id="podium" class="podium">${t("loading")}</div>
    <h2>${t("latest")}<a class="btn ghost small" href="#/rankings">${t("all")}</a></h2><div id="feed" class="feed">${t("loading")}</div>
    <div class="grid" style="margin-top:2rem">
      <div class="card"><h3>${t("top_year")} · 2 s</h3><div id="h-year">${t("loading")}</div></div>
      <div class="card"><h3>${t("top_month")} · 2 s</h3><div id="h-month">${t("loading")}</div></div>
    </div>
    <div id="bigdays-wrap"><h2>${t("bigdays")}<small class="sub">${t("bigdays_sub")}</small></h2><div id="bigdays" class="feed">${t("loading")}</div></div>
    <h2>${t("meet")}<a class="btn ghost small" href="#/riders">${t("all")}</a></h2><div id="riders" class="riders">${t("loading")}</div>
    ${user ? "" : `<h2>${t("how")}</h2>
    <div class="steps">
      <div class="step"><b class="n">1</b><h3>${t("step1t")}</h3><p>${t("step1d")}</p></div>
      <div class="step"><b class="n">2</b><h3>${t("step2t")}</h3><p>${t("step2d")}</p></div>
      <div class="step"><b class="n">3</b><h3>${t("step3t")}</h3><p>${t("step3d")}</p></div>
    </div>`}`;
  const cnt = (tbl) => sb.from(tbl).select("id", { count: "exact", head: true });
  const [y, m, feed, nS, nU, rd, bd] = await Promise.all([
    fetchRanking({ metric: "max_2s", period: "year" }),
    fetchRanking({ metric: "max_2s", period: "month" }),
    sb.from("sessions").select("id,title,location,sport,session_date,max_2s,photo_url,photos,source,profiles!user_id(display_name,country,avatar_url)").order("created_at", { ascending: false }).limit(6),
    cnt("sessions"),
    cnt("profiles"),
    sb.from("profiles").select("*").order("created_at", { ascending: false }).limit(24),
    sb.from("sessions").select("id,title,location,sport,session_date,photo_url,photos,wind_avg,wind_gust,big_day,profiles!user_id(display_name,country,avatar_url)").eq("big_day", true).order("session_date", { ascending: false }).limit(6),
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
  if (bd.data?.length) $("#bigdays").innerHTML = bd.data.slice(0, 3).map(bigDayCard).join(""); else $("#bigdays-wrap")?.remove();
  { const im = new Image(); im.onload = () => { const h = $(".hero"); if (h) { h.style.setProperty("--hero-img", `url(${im.src})`); h.classList.add("photo"); } }; im.src = "img/hero.jpg"; }
  if (!nS.count && $("#chbanner")) $("#chbanner").innerHTML = `<a class="chbanner" href="#/upload"><b>🚀 ${t("be_first")}</b> <span class="btn small">${t("upload")}</span></a>`;
  const today = new Date().toISOString().slice(0, 10);
  sb.from("challenges").select("*").lte("starts", today).gte("ends", today).order("ends", { ascending: true }).limit(1).then(({ data: ch }) => {
    if (ch?.[0] && $("#chbanner")) $("#chbanner").innerHTML = `<a class="chbanner" href="#/challenge/${ch[0].id}"><b>🎯 ${t("ch_active")}</b> ${esc(ch[0].title)} <span class="btn small">${t("ch_open")}</span></a>`;
  });
  if (user && isApproved()) {
    sb.from("follows").select("followed_id").eq("follower_id", user.id).then(async ({ data: fw }) => {
      const ids = (fw || []).map((x) => x.followed_id);
      if (!ids.length || !$("#follfeed")) return;
      const { data: fs } = await sb.from("sessions").select("id,title,location,sport,session_date,max_2s,photo_url,photos,source,profiles!user_id(display_name,country,avatar_url)").in("user_id", ids).order("created_at", { ascending: false }).limit(6);
      if (fs?.length && $("#follfeed")) $("#follfeed").innerHTML = `<h2>${t("following_feed")}</h2><div class="feed">${fs.map((r) => `<a class="pcard" href="#/session/${r.id}">${cover(galleryOf(r)[0], r.id)}<div class="badge">${sp(r.max_2s)} ${ul()}</div><div class="pinfo"><div class="who">${avatar(r.profiles)}<b>${esc(r.profiles?.display_name || "?")}</b></div><small>${esc(r.title || r.sport)} · ${esc(r.session_date)}</small></div></a>`).join("")}</div>`;
    });
  }
  $("#h-year").innerHTML = rankTable(y, "max_2s");
  $("#h-month").innerHTML = rankTable(m, "max_2s");
}

async function pageRankings() {
  const st = { metric: "max_2s", period: "year", sport: "", country: "", source: "gpx", sail: "", all: false, device: "", dop: false, stype: "" };
  app.innerHTML = `
    <h2>${t("rankings")}</h2>
    <div class="filters">
      <label>${t("metric")}<select id="f-metric">${METRICS.map((k) => `<option value="${k}">${t(k)}</option>`).join("")}</select></label>
      <label>${t("period")}<select id="f-period"><option value="year">${t("year")}</option><option value="month">${t("month")}</option><option value="all">${t("all_time")}</option></select></label>
      <label>${t("sport")}<select id="f-sport"><option value="">${t("all")}</option>${SPORTS.map((s) => `<option>${s}</option>`).join("")}</select></label>
      <label>${t("view")}<select id="f-all"><option value="">${t("view_best")}</option><option value="1">${t("view_all")}</option></select></label>
      <label>${t("src")}<select id="f-source"><option value="gpx">${t("src_gps")}</option><option value="manual">${t("src_manual")}</option><option value="">${t("src_all")}</option></select></label>
      <label>${t("sail_class")}<select id="f-sail"><option value="">${t("any")}</option><option value="s">${t("sail_s")}</option><option value="m">${t("sail_m")}</option><option value="l">${t("sail_l")}</option></select></label>
      <label>${t("device")}<select id="f-device"><option value="">${t("dev_any")}</option>${DEVICES.map((d) => `<option>${d}</option>`).join("")}</select></label>
      <label>${t("sail_type")}<select id="f-stype"><option value="">${t("any_sail_type")}</option>${GEAR.sail_type.map((d) => `<option>${d}</option>`).join("")}</select></label>
      <label class="check"><input type="checkbox" id="f-dop"> <span>${t("dop_only")}</span></label>
      <label>${t("cc")}<input id="f-country" maxlength="2" size="4" placeholder="${t("country_filter")}"></label>
    </div>
    <p class="muted">${t("best_of")}</p>
    <div class="card" id="r-out">${t("loading")}</div>`;
  const load = async () => {
    $("#r-out").innerHTML = t("loading");
    try { $("#r-out").innerHTML = rankTable(await fetchRanking({ ...st, limit: st.all ? 500 : 100 }), st.metric, st.source === ""); }
    catch (e) { $("#r-out").innerHTML = `<div class="msg err">${esc(e.message)}</div>`; }
  };
  $("#f-metric").onchange = (e) => { st.metric = e.target.value; load(); };
  $("#f-period").onchange = (e) => { st.period = e.target.value; load(); };
  $("#f-sport").onchange = (e) => { st.sport = e.target.value; load(); };
  $("#f-device").onchange = (e) => { st.device = e.target.value; load(); };
  $("#f-stype").onchange = (e) => { st.stype = e.target.value; load(); };
  $("#f-dop").onchange = (e) => { st.dop = e.target.checked; load(); };
  $("#f-all").onchange = (e) => { st.all = !!e.target.value; load(); };
  $("#f-source").onchange = (e) => { st.source = e.target.value; load(); };
  $("#f-sail").onchange = (e) => { st.sail = e.target.value; load(); };
  $("#f-country").oninput = (e) => { st.country = e.target.value.trim(); if (st.country.length !== 1) load(); };
  load();
}

function colorFor(v, max) {
  const x = Math.max(0, Math.min(1, v / (max || 1)));
  return `hsl(${220 - x * 220}, 85%, 50%)`; // blue (slow) -> red (fast)
}


/* The stored speeds must agree with each other and with the chart: Max (2 s) >= 10 s >= 500 m >= 1 NM >= 1 h,
   and Max (2 s) equals the chart maximum (GP3S has no separate 1 s peak). */
function speedPatch(s, vmax) {
  const r = (x) => (x == null ? null : +x.toFixed(2)), mn = (x, y) => (x == null ? null : Math.min(x, y));
  const m2 = s.max_2s == null ? null : s.max_2s > vmax * 1.04 ? vmax : s.max_2s;
  const m10 = mn(s.max_10s, m2 ?? vmax);
  const al = mn(s.best_alpha, m10 ?? vmax);
  const mi = mn(s.best_mile, al ?? m10 ?? vmax);
  const hr = mn(s.best_hour, mi ?? vmax);
  const patch = { max_peak: r(m2), max_2s: r(m2), max_10s: r(m10), best_alpha: r(al), best_mile: r(mi), best_hour: r(hr) };
  const bad = Object.keys(patch).filter((k) => k !== "max_peak").filter((k) => s[k] != null && patch[k] != null && s[k] - patch[k] > Math.max(0.15, s[k] * 0.005));
  return { patch, bad };
}

/* ---------- track: map + chart, hover shows the speed, both stay in sync ---------- */
function drawTrack(s, track) {
  const n = track.length, vmax = Math.max(...track.map((q) => q[2]), 1);
  const tAt = (i) => (track[i][3] != null ? track[i][3] : (s.duration_s ? (s.duration_s * i) / (n - 1) : i));
  const mmss = (x) => `${Math.floor(x / 60)}:${String(Math.round(x % 60)).padStart(2, "0")}`;
  const iMax = track.findIndex((q) => q[2] === vmax);
  const label = (i) => `<b>${sp(track[i][2], 1)} ${ul()}</b> · ${mmss(tAt(i) - tAt(0))}`;

  // map
  const map = L.map("map");
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(map);
  for (let i = 1; i < n; i++) {
    L.polyline([[track[i - 1][0], track[i - 1][1]], [track[i][0], track[i][1]]], { color: colorFor(track[i][2], vmax), weight: 5, opacity: 0.95 }).addTo(map);
  }
  map.fitBounds(L.latLngBounds(track.map((q) => [q[0], q[1]])), { padding: [20, 20] });
  const mk = L.circleMarker([track[0][0], track[0][1]], { radius: 8, color: "#fff", weight: 3, fillColor: "#ff5a1f", fillOpacity: 1 }).addTo(map);
  mk.bindTooltip("", { permanent: true, direction: "top", offset: [0, -10], className: "spdtip" });
  mk.setStyle({ opacity: 0, fillOpacity: 0 }); mk.closeTooltip();
  const legend = L.control({ position: "bottomleft" });
  legend.onAdd = () => { const d = L.DomUtil.create("div", "maplegend"); d.innerHTML = `<i></i><span>0</span><span>${sp(vmax, 0)} ${ul()}</span>`; return d; };
  legend.addTo(map);
  // best point
  L.circleMarker([track[iMax][0], track[iMax][1]], { radius: 6, color: "#fff", weight: 2, fillColor: "#ffd23f", fillOpacity: 1 }).addTo(map).bindTooltip("★ " + sp(vmax, 1) + " " + ul(), { direction: "top" });

  // chart (drawn at its real pixel width so text stays sharp)
  const box = $("#chart");
  const H = 230, L0 = 46, R0 = 12, T0 = 14, B0 = 26;
  let W = 0, cross = null, band = null, hl = null;
  const draw = () => {
    W = Math.max(280, box.clientWidth || 700);
    const f = F(), top = vmax * f, step = [1, 2, 5, 10, 20, 50].find((x) => top / x <= 6) || 50, ymax = Math.ceil(top / step) * step;
    const X = (i) => L0 + ((tAt(i) - tAt(0)) / (tAt(n - 1) - tAt(0) || 1)) * (W - L0 - R0), Y = (v) => T0 + (1 - (v * f) / ymax) * (H - T0 - B0);
    let g = "";
    for (let v = 0; v <= ymax; v += step) g += `<line x1="${L0}" x2="${W - R0}" y1="${Y(v / f)}" y2="${Y(v / f)}" stroke="#dfe3f3"/><text x="${L0 - 6}" y="${Y(v / f) + 4}" text-anchor="end" font-size="11" fill="#6b7390">${v}</text>`;
    const total = tAt(n - 1) - tAt(0), ts = [1, 2, 5, 10, 15, 30, 60, 120, 300, 600].find((x) => total / x <= 8) || 900;
    for (let x = 0; x <= total; x += ts) g += `<text x="${L0 + (x / (total || 1)) * (W - L0 - R0)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#6b7390">${mmss(x)}</text>`;
    const pts = track.map((q, i) => `${X(i).toFixed(1)},${Y(q[2]).toFixed(1)}`).join(" ");
    box.innerHTML = `<div class="chartwrap"><div class="chartread" id="cread">${t("hover_hint")}</div>
      <svg class="chart" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${g}
        <polygon points="${L0},${Y(0)} ${pts} ${X(n - 1)},${Y(0)}" fill="rgba(19,164,216,.14)"/>
        <polyline points="${pts}" fill="none" stroke="#1d3bff" stroke-width="2" stroke-linejoin="round"/>
        ${band ? `<rect x="${X(band[0])}" y="${T0}" width="${Math.max(2, X(band[1]) - X(band[0]))}" height="${H - T0 - B0}" fill="rgba(0,200,220,.38)"/>` : ""}
        <circle cx="${X(iMax)}" cy="${Y(vmax)}" r="4.5" fill="#ffd23f" stroke="#0b1030"/>
        <line id="cx" x1="0" x2="0" y1="${T0}" y2="${H - B0}" stroke="#ff5a1f" stroke-width="1.5" visibility="hidden"/>
        <circle id="cd" r="5" fill="#ff5a1f" stroke="#fff" stroke-width="2" visibility="hidden"/>
        <rect id="chit" x="${L0}" y="0" width="${W - L0 - R0}" height="${H}" fill="transparent" style="touch-action:pan-y"/>
      </svg></div>
      <p class="muted">${t("track_max")}: <b>${sp(vmax, 1)} ${ul()}</b> (${t("smooth2")})</p>
      ${(() => { const { bad } = speedPatch(s, vmax); return bad.length ? `<div class="msg warn">${t("incons").replace("{b}", sp(s.max_2s, 1)).replace("{c}", sp(vmax, 1)).replace(/\{u\}/g, ul())}${user && (user.id === s.user_id || me?.is_admin) ? ` <button class="btn small" id="fixvals">${t("fix_vals")}</button>` : ""}</div>` : `<p class="muted">✔ ${t("vals_ok")}</p>`; })()}`;
    cross = { X, Y };
    const fb = $("#fixvals");
    if (fb) fb.onclick = async () => {
      const { patch } = speedPatch(s, vmax);
      const { error } = await sb.from("sessions").update(patch).eq("id", s.id);
      error ? alert(error.message) : route();
    };
    const hit = $("#chit"), at = (ev) => {
      const r = hit.getBoundingClientRect(), x = (ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left + L0;
      let lo = 0, hi = n - 1; // nearest point by x
      while (hi - lo > 1) { const m = (lo + hi) >> 1; X(m) < x ? (lo = m) : (hi = m); }
      show(Math.abs(X(lo) - x) < Math.abs(X(hi) - x) ? lo : hi, true);
    };
    hit.onpointermove = at; hit.ontouchmove = at; hit.ontouchstart = at; hit.onpointerleave = () => hide();
  };
  const show = (i, fromChart) => {
    mk.setLatLng([track[i][0], track[i][1]]).setStyle({ opacity: 1, fillOpacity: 1 });
    mk.setTooltipContent(`${sp(track[i][2], 1)} ${ul()}`); mk.openTooltip();
    if (cross && $("#cx")) {
      const x = cross.X(i), y = cross.Y(track[i][2]);
      $("#cx").setAttribute("x1", x); $("#cx").setAttribute("x2", x); $("#cx").setAttribute("visibility", "visible");
      $("#cd").setAttribute("cx", x); $("#cd").setAttribute("cy", y); $("#cd").setAttribute("visibility", "visible");
      $("#cread").innerHTML = label(i);
    }
  };
  const hide = () => { mk.setStyle({ opacity: 0, fillOpacity: 0 }); mk.closeTooltip(); if ($("#cx")) { $("#cx").setAttribute("visibility", "hidden"); $("#cd").setAttribute("visibility", "hidden"); $("#cread").textContent = t("hover_hint"); } };
  // hovering the map: nearest track point within 40 px
  const onMap = (e) => {
    const p = map.latLngToLayerPoint(e.latlng); let bi = -1, bd = 1600;
    for (let i = 0; i < n; i++) { const q = map.latLngToLayerPoint([track[i][0], track[i][1]]), d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2; if (d < bd) { bd = d; bi = i; } }
    bi >= 0 ? show(bi) : hide();
  };
  map.on("mousemove", onMap); map.on("click", onMap); map.on("mouseout", hide);
  draw();
  // highlight one run (seconds from start) on the chart and the map
  const idxAt = (sec) => { let b = 0; for (let i = 0; i < n; i++) if (Math.abs(tAt(i) - tAt(0) - sec) < Math.abs(tAt(b) - tAt(0) - sec)) b = i; return b; };
  const highlight = (s0, e0) => {
    const i0 = idxAt(s0), i1 = Math.max(i0 + 1, idxAt(e0));
    band = [i0, i1]; draw();
    if (hl) map.removeLayer(hl);
    hl = L.polyline(track.slice(i0, i1 + 1).map((q) => [q[0], q[1]]), { color: "#00d4e6", weight: 11, opacity: 0.75 }).addTo(map).bringToBack();
    map.fitBounds(hl.getBounds(), { padding: [60, 60], maxZoom: 18 });
  };
  runsPanel(s, highlight);
  let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { if ($("#chart")) { map.invalidateSize(); draw(); } }, 150); });
  // full screen for analysis (map + chart + best runs)
  const an = $("#analysis"), fb2 = $("#fsbtn");
  const setFs = (on) => {
    an.classList.toggle("full", on); document.body.classList.toggle("pe-open", on);
    fb2.innerHTML = on ? `✕ ${t("fs_close")}` : `⛶ ${t("fullscreen")}`;
    if (on) an.requestFullscreen?.().catch(() => {}); else if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    setTimeout(() => { map.invalidateSize(); draw(); }, 120);
  };
  fb2.onclick = () => setFs(!an.classList.contains("full"));
  const onKey = (e) => { if (e.key === "Escape" && an.classList.contains("full")) setFs(false); };
  document.addEventListener("keydown", onKey);
  document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && an.classList.contains("full")) setFs(false); });
  window.addEventListener("hashchange", () => { document.body.classList.remove("pe-open"); document.removeEventListener("keydown", onKey); }, { once: true });
}

/* GPSResults-style analysis: best non-overlapping runs per window (2 s, 10 s, 100 m ... 1 NM) */
function runsPanel(s, highlight) {
  const box = $("#runs"); if (!box) return;
  const runs = s.runs || {};
  const LAB = { "2s": "2 s", "10s": "10 s", "100m": "100 m", "250m": "250 m", "500m": "500 m", "1000m": "1000 m", "1852m": "1 NM", "1h": "1 h" };
  const keys = Object.keys(LAB).filter((k) => runs[k]?.length);
  if (!keys.length) { box.innerHTML = s.track?.length ? `<p class="muted">${t("runs_old")}</p>` : ""; return; }
  let cur = keys[0];
  const hms = (x) => `${Math.floor(x / 3600) ? Math.floor(x / 3600) + ":" : ""}${String(Math.floor((x % 3600) / 60)).padStart(Math.floor(x / 3600) ? 2 : 1, "0")}:${String(Math.round(x % 60)).padStart(2, "0")}`;
  const render = () => {
    const rows = runs[cur];
    const avg = (c) => (rows.length >= c ? sp(rows.slice(0, c).reduce((a, r) => a + r.v, 0) / c) : "–");
    box.innerHTML = `<h3>${t("runs_title")}</h3>
      <div class="chips">${keys.map((k) => `<button class="chip${k === cur ? " on" : ""}" data-k="${k}">${LAB[k]}</button>`).join("")}</div>
      <div class="card"><div class="tscroll"><table class="rank runs"><thead><tr><th>#</th><th>${t("runs_start")}</th><th>${t("runs_len")}</th><th>m</th><th>${ul()}</th></tr></thead><tbody>
      ${rows.map((r, i) => `<tr data-i="${i}"><td>${i + 1}</td><td>${hms(r.s)}</td><td>${r.e - r.s} s</td><td>${r.d}</td><td class="num"><b>${sp(r.v)}</b></td></tr>`).join("")}
      </tbody></table></div>
      <p class="muted">${t("runs_leg")}</p>
      <p class="muted">${t("runs_avg")}: 2 × <b>${avg(2)}</b> · 3 × <b>${avg(3)}</b> · 5 × <b>${avg(5)}</b> ${ul()}</p></div>`;
    box.querySelectorAll(".chip").forEach((b) => (b.onclick = () => { cur = b.dataset.k; render(); }));
    box.querySelectorAll("tr[data-i]").forEach((tr) => (tr.onclick = () => {
      box.querySelectorAll("tr.sel").forEach((x) => x.classList.remove("sel")); tr.classList.add("sel");
      const r = rows[+tr.dataset.i]; highlight(r.s, r.e);
      $("#map")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }));
  };
  render();
}

async function pageSession(id) {
  const { data: s, error } = await sb.from("sessions").select("*, profiles!user_id(display_name,country)").eq("id", id).maybeSingle();
  if (error || !s) { app.innerHTML = `<p>${t("not_found")}</p>`; return; }
  const stat = (k, v, u) => (v == null ? "" : `<div class="stat"><b>${sv(k, v)}</b><small>${t(k)} ${u}</small></div>`);
  app.innerHTML = `
    <h2>${esc(s.title || "Session")}</h2>
    <p class="muted"><a href="#/user/${s.user_id}">${flag(s.profiles?.country)} ${esc(s.profiles?.display_name || "")}</a>
      · ${esc(s.session_date)}${s.started_at ? " " + new Date(s.started_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""} · ${s.location ? `<a href="#/spot/${encodeURIComponent(s.location)}">📍 ${esc(s.location)}</a>` : ""} · ${esc(s.sport)}${s.sail_m2 ? ` · ${fmt(s.sail_m2, 1)} m²` : ""}${s.board ? ` · ${esc(s.board)}` : ""}${s.fin ? ` · ${t("fin_label")} ${esc(s.fin)}` : ""} ${s.duration_s ? ` · ${t("duration")}: ${secToHMS(s.duration_s)}` : ""}</p>
    <p>${srcTag(s)} ${s.device ? `<span class="tag">⌚ ${esc(s.device)}${s.mount ? " · " + esc(mountName(s.mount)) : ""}</span>` : ""}${s.doppler != null ? `<span class="tag ${s.doppler ? "ok" : "self"}">${s.doppler ? "✔ " + t("dop_on") : "⚠ " + t("dop_off")}</span>` : ""}${s.rate_s ? `<span class="tag">${s.rate_s} s</span>` : ""}${GEAR_KEYS.filter((k) => s[k]).map((k) => `<span class="tag gear ${/carbon|g10/i.test(s[k]) ? "carbon" : /mono|x-ply/i.test(s[k]) ? "mono" : ""}">${t(k)}: ${esc(s[k])}</span>`).join("")} ${s.big_day ? `<span class="tag big">💨 ${t("bigdays")}</span>` : ""}
      ${s.wind_avg ? `<span class="tag">${t("wind")} ${sp(s.wind_avg, 0)}${s.wind_gust ? "–" + sp(s.wind_gust, 0) : ""} ${ul()}</span>` : ""}</p>
    ${(s.source === "manual") ? `<div class="msg warn">${t("manual_hint")}</div>` : ""}
    ${s.notes ? `<p class="bio">${nl2br(s.notes)}</p>` : ""}
    ${galleryOf(s).length ? `<div class="gal n${Math.min(3, galleryOf(s).length)}">${galleryOf(s).map((u) => `<a href="${eu(u)}" target="_blank" rel="noopener"><img src="${eu(u)}" alt="" loading="lazy"></a>`).join("")}</div>` : ""}
    <div class="stats">
      ${stat("max_2s", s.max_2s, ul())}${stat("max_10s", s.max_10s, ul())}${stat("best_hour", s.best_hour, ul())}
      ${stat("best_mile", s.best_mile, ul())}${stat("best_alpha", s.best_alpha, ul())}${stat("distance_km", s.distance_km, "km")}
    </div>
    <div id="analysis"><button type="button" class="btn alt small" id="fsbtn">⛶ ${t("fullscreen")}</button>
    <div id="map"></div>
    <div id="chartbox"><h3>${t("track_speed")}</h3><div id="chart"></div></div>
    <div id="runs"></div></div>
    <div class="row" style="margin-top:1rem" id="actions"></div>
    <div id="social"></div>`;
  const track = s.track || [];
  if (track.length > 1 && window.L) drawTrack(s, track);
  else { $("#map")?.remove(); $("#chartbox")?.remove(); $("#fsbtn")?.remove(); }
  const mine = user && (user.id === s.user_id || isAdmin());
  const sec = `${user && isApproved() ? `<button class="btn ghost small" id="rep">⚑ ${t("report")}</button>` : ""}
    ${mine ? `<a class="btn ghost small" href="#/edit/${s.id}">✎ ${t("edit_session")}</a>` : ""}
    ${mine && galleryOf(s).length ? `<button class="btn ghost small" id="edph">✂ ${t("pe_manage")}</button>` : ""}
    ${mine ? `<button class="btn danger small" id="del">🗑 ${t("delete")}</button>` : ""}`;
  $("#actions").innerHTML = `${s.max_2s ? `<button class="btn alt small" id="share">📤 ${t("share_card")}</button>` : ""}
    <select id="cmp" class="small-sel"><option value="">${t("compare_with")}</option></select>
    ${sec.trim() ? `<details class="moremenu"><summary class="btn ghost small">⋯ ${t("more")}</summary><div class="mm-body">${sec}</div></details>` : ""}`;
  if ($("#edph")) $("#edph").onclick = () => managePhotos(s);
  { const items = galleryOf(s).map((u) => ({ url: u, uid: s.user_id, rider: s.profiles?.display_name, country: s.profiles?.country, title: s.title, date: s.session_date }));
    document.querySelectorAll(".gal a").forEach((el, n) => (el.onclick = (e) => { e.preventDefault(); openLightbox(items, n); })); }
  if ($("#share")) $("#share").onclick = () => shareCard(s);
  if ($("#rep")) $("#rep").onclick = () => reportIt("session", s.id);
  if ($("#del")) $("#del").onclick = async () => {
    if (await deleteSession(s)) location.hash = `#/user/${s.user_id}`;
  };
  sb.from("sessions").select("id,title,session_date,max_2s,profiles!user_id(display_name)").order("created_at", { ascending: false }).limit(40).then(({ data }) => {
    $("#cmp").insertAdjacentHTML("beforeend", (data || []).filter((r) => String(r.id) !== String(s.id)).map((r) => `<option value="${r.id}">${esc(r.profiles?.display_name || "?")} · ${esc(r.title || r.session_date)} · ${sp(r.max_2s, 1)} ${ul()}</option>`).join(""));
  });
  $("#cmp").onchange = (e) => { if (e.target.value) location.hash = `#/compare/${s.id}/${e.target.value}`; };
  socialBlock(s);
  try { if (sessionStorage.getItem("pb") === String(s.id)) { sessionStorage.removeItem("pb"); confetti(); $("#social").insertAdjacentHTML("beforebegin", `<div class="msg pbmsg">🏆 ${t("new_pb")}</div>`); } } catch {}
}

async function reportIt(kind, id) {
  const reason = prompt(t("report_reason"));
  if (reason == null) return;
  const { error } = await sb.from("reports").insert({ user_id: user.id, kind, target_id: String(id), reason: reason.slice(0, 300) });
  alert(error ? error.message : t("reported"));
}

async function socialBlock(s) {
  const box = $("#social");
  if (!box) return;
  const [lk, cm] = await Promise.all([
    sb.from("session_likes").select("user_id").eq("session_id", s.id),
    sb.from("session_comments").select("id,user_id,body,created_at,profiles!user_id(display_name,country,avatar_url)").eq("session_id", s.id).order("created_at", { ascending: true }).limit(200),
  ]);
  const likes = lk.data || [], comments = cm.data || [];
  const liked = !!user && likes.some((l) => l.user_id === user.id);
  const can = !!user && isApproved();
  box.innerHTML = `<div class="soc">
    <button class="btn ${liked ? "" : "ghost"} small" id="lk" ${can ? "" : "disabled"}>${liked ? "❤️" : "🤍"} ${likes.length}</button>
    <h3>${t("comments")} (${comments.length})</h3>
    ${comments.map((c) => `<div class="cmt" data-id="${c.id}">${avatar(c.profiles)}<div><b><a href="#/user/${c.user_id}">${esc(c.profiles?.display_name || "?")}</a></b> <small class="muted">${esc(when(c.created_at))}</small>
      <p>${nl2br(c.body)}</p></div>${user && (user.id === c.user_id || isAdmin()) ? `<button class="link cdel" title="${t("del")}">✕</button>` : ""}</div>`).join("")}
    ${can ? `<form id="f-cmt" class="cmt-form"><textarea name="body" rows="2" maxlength="1000" required placeholder="${t("comment_ph")}"></textarea><button class="btn small">${t("send")}</button></form>`
          : `<div class="msg">${t("login_to_react")}</div>`}</div>`;
  if (can) {
    $("#lk").onclick = async () => {
      if (liked) await sb.from("session_likes").delete().eq("session_id", s.id).eq("user_id", user.id);
      else await sb.from("session_likes").insert({ session_id: s.id, user_id: user.id });
      socialBlock(s);
    };
    $("#f-cmt").onsubmit = async (e) => {
      e.preventDefault();
      const body = new FormData(e.target).get("body").trim();
      if (!body) return;
      const { error } = await sb.from("session_comments").insert({ session_id: s.id, user_id: user.id, body });
      if (error) return alert(error.message);
      socialBlock(s);
    };
  }
  box.querySelectorAll(".cdel").forEach((b) => (b.onclick = async () => {
    if (!confirm(t("confirm_del"))) return;
    await sb.from("session_comments").delete().eq("id", b.closest(".cmt").dataset.id);
    socialBlock(s);
  }));
}

/* ---------- share card (canvas PNG) ---------- */
async function shareCard(s) {
  try { await document.fonts.ready; } catch {}
  const W = 1080, H = 1350, c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d");
  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0a2a38"); bg.addColorStop(1, "#0b6e8e");
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.save(); g.globalAlpha = 0.16; g.fillStyle = "#ffd23f";
  for (let i = 0; i < 7; i++) { g.save(); g.transform(1, 0, -0.32, 1, 0, 0); g.fillRect(380 + i * 70, 60 + i * 24, 520 - i * 40, 14); g.restore(); }
  g.restore();
  g.fillStyle = "#fff"; g.font = "italic 900 60px Archivo, 'Arial Black', sans-serif";
  g.fillText("Speed", 70, 120); const w1 = g.measureText("Speed").width;
  g.fillStyle = "#ff5a1f"; g.fillText("Log", 70 + w1 + 6, 120);
  g.fillStyle = "#aab4ff"; g.font = "600 30px 'Barlow Semi Condensed', Arial, sans-serif"; g.fillText("by Zajda", 70, 165);
  const big = sp(s.max_2s, 1);
  g.fillStyle = "#ffd23f"; g.font = "italic 900 300px Archivo, 'Arial Black', sans-serif"; g.fillText(big, 60, 470);
  g.fillStyle = "#fff"; g.font = "italic 800 70px Archivo, 'Arial Black', sans-serif"; g.fillText(`${ul()} · 2 s`, 70, 560);
  g.font = "700 54px 'Barlow Semi Condensed', Arial, sans-serif";
  g.fillText(s.profiles?.display_name || "", 70, 660);
  g.fillStyle = "#aab4ff"; g.font = "500 38px 'Barlow Semi Condensed', Arial, sans-serif";
  g.fillText([s.session_date, s.location, s.sport].filter(Boolean).join(" · "), 70, 715);
  const tr = s.track || [];
  if (tr.length > 1) {
    const lats = tr.map((p) => p[0]), lons = tr.map((p) => p[1]);
    const minLa = Math.min(...lats), maxLa = Math.max(...lats), minLo = Math.min(...lons), maxLo = Math.max(...lons);
    const kx = Math.cos((((minLa + maxLa) / 2) * Math.PI) / 180);
    const bw = (maxLo - minLo) * kx || 1e-6, bh = maxLa - minLa || 1e-6;
    const bx = 70, by = 780, BW = W - 140, BH = 460, sc = Math.min(BW / bw, BH / bh);
    const ox = bx + (BW - bw * sc) / 2, oy = by + (BH - bh * sc) / 2;
    const mx = Math.max(...tr.map((p) => p[2]), 1);
    g.lineWidth = 7; g.lineCap = "round";
    for (let i = 1; i < tr.length; i++) {
      g.strokeStyle = colorFor(tr[i][2], mx); g.beginPath();
      g.moveTo(ox + (tr[i - 1][1] - minLo) * kx * sc, oy + (maxLa - tr[i - 1][0]) * sc);
      g.lineTo(ox + (tr[i][1] - minLo) * kx * sc, oy + (maxLa - tr[i][0]) * sc); g.stroke();
    }
  } else if (s.wind_avg) {
    g.fillStyle = "#fff"; g.font = "italic 900 120px Archivo, 'Arial Black', sans-serif"; g.fillText(`💨 ${sp(s.wind_avg, 0)}${s.wind_gust ? "–" + sp(s.wind_gust, 0) : ""} ${ul()}`, 70, 1000);
  }
  g.fillStyle = "#ffffffaa"; g.font = "600 32px 'Barlow Semi Condensed', Arial, sans-serif"; g.fillText(location.origin + location.pathname, 70, H - 60);
  c.toBlob(async (b) => {
    const file = new File([b], "speedlog.png", { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], title: "SpeedLog" }); return; } catch { return; } }
    const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "speedlog.png"; a.click();
  }, "image/png");
}

/* ---------- compare two sessions ---------- */
async function pageCompare(a, b) {
  const get = async (id) => (await sb.from("sessions").select("*, profiles!user_id(display_name,country)").eq("id", id).maybeSingle()).data;
  const [A, B] = await Promise.all([get(a), get(b)]);
  if (!A || !B) { app.innerHTML = `<p>${t("not_found")}</p>`; return; }
  const name = (x) => `${x.profiles?.display_name || "?"} · ${x.title || x.session_date}`;
  const mx = Math.max(1, ...(A.track || []).map((p) => p[2]), ...(B.track || []).map((p) => p[2]));
  const W = 800, H = 200;
  const line = (x, col) => { const tr = x.track || []; if (tr.length < 2) return ""; return `<polyline fill="none" stroke="${col}" stroke-width="2" points="${tr.map((p, i) => `${(i / (tr.length - 1)) * W},${H - 10 - (p[2] / mx) * (H - 24)}`).join(" ")}"/>`; };
  const row = (k) => `<tr><td>${t(k)} ${SPEED_KEYS.includes(k) ? ul() : k === "distance_km" ? "km" : ""}</td><td class="num">${sv(k, A[k])}</td><td class="num">${sv(k, B[k])}</td></tr>`;
  app.innerHTML = `<h2>${t("compare_title")}</h2>
    <p><a href="#/session/${A.id}"><span class="dot" style="background:#0b6e8e"></span>${esc(name(A))}</a> &nbsp; <a href="#/session/${B.id}"><span class="dot" style="background:#ff5a1f"></span>${esc(name(B))}</a></p>
    <div class="card"><svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${line(A, "#0b6e8e")}${line(B, "#ff5a1f")}</svg><p class="muted">max ${sp(mx, 1)} ${ul()}</p></div>
    <div class="card"><table class="rank"><thead><tr><th></th><th>${esc(A.profiles?.display_name || "A")}</th><th>${esc(B.profiles?.display_name || "B")}</th></tr></thead><tbody>${METRICS.map(row).join("")}</tbody></table></div>`;
}


/* ---------- teams ---------- */
async function bestPerUser(ids, from, to) {
  if (!ids.length) return [];
  let q = sb.from("sessions").select("id,user_id,session_date,max_2s,source,profiles!user_id(display_name,country,avatar_url)").in("user_id", ids).not("max_2s", "is", null).order("max_2s", { ascending: false }).limit(1000);
  if (from) q = q.gte("session_date", from).lte("session_date", to);
  const { data } = await q;
  const seen = new Set(), out = [];
  for (const r of data || []) { if ((r.source || "gpx") === "manual" || seen.has(r.user_id)) continue; seen.add(r.user_id); out.push(r); }
  return out;
}
async function pageTeams() {
  app.innerHTML = `<h2>${t("teams")}</h2><div id="tl">${t("loading")}</div>`;
  const [tm, mb] = await Promise.all([sb.from("teams").select("id,name,description").order("name", { ascending: true }).limit(200), sb.from("team_members").select("team_id,user_id")]);
  const n = {}; (mb.data || []).forEach((m) => (n[m.team_id] = (n[m.team_id] || 0) + 1));
  const can = user && isApproved();
  $("#tl").innerHTML = `<div class="grid">${(tm.data || []).map((x) => `<a class="card teamcard" href="#/team/${x.id}"><h3>👥 ${esc(x.name)}</h3><p class="muted">${esc(x.description || "")}</p><b>${n[x.id] || 0}</b> ${t("team_members")}</a>`).join("") || `<p class="muted">${t("empty")}</p>`}</div>
    ${can ? `<h3>${t("team_new")}</h3><form class="box" id="f-team"><label>${t("team_name")}<input name="name" required minlength="2" maxlength="40"></label><label>${t("team_desc")}<input name="description" maxlength="140"></label><button class="btn">${t("create")}</button></form>` : ""}`;
  if (can) $("#f-team").onsubmit = async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const { data, error } = await sb.from("teams").insert({ name: f.name.trim(), description: f.description || null, created_by: user.id }).select("id").single();
    if (error) return alert(error.message);
    await sb.from("team_members").insert({ team_id: data.id, user_id: user.id });
    location.hash = `#/team/${data.id}`;
  };
}
async function pageTeam(id) {
  const [{ data: tm }, { data: mb }] = await Promise.all([sb.from("teams").select("*").eq("id", id).maybeSingle(), sb.from("team_members").select("user_id,profiles!user_id(display_name,country,avatar_url)").eq("team_id", id)]);
  if (!tm) { app.innerHTML = `<p>${t("not_found")}</p>`; return; }
  const ids = (mb || []).map((m) => m.user_id);
  const mine = user && ids.includes(user.id);
  const rank = await bestPerUser(ids);
  app.innerHTML = `<h2>👥 ${esc(tm.name)}</h2><p class="muted">${esc(tm.description || "")}</p><p><a href="#/teams">← ${t("teams")}</a></p>
    ${user && isApproved() ? `<p><button class="btn small ${mine ? "ghost" : ""}" id="tj">${mine ? t("team_leave") : t("team_join")}</button>${(user.id === tm.created_by || isAdmin()) ? ` <button class="btn small danger" id="td">${t("del")}</button>` : ""}</p>` : ""}
    <h3>${t("team_rank")}</h3><div class="card">${rankTable(rank, "max_2s")}</div>
    <h3>${t("team_members")} (${ids.length})</h3><div class="riders">${(mb || []).map((m) => riderCard({ id: m.user_id, ...m.profiles })).join("")}</div>`;
  if ($("#tj")) $("#tj").onclick = async () => {
    if (mine) await sb.from("team_members").delete().eq("team_id", id).eq("user_id", user.id);
    else await sb.from("team_members").insert({ team_id: +id, user_id: user.id });
    pageTeam(id);
  };
  if ($("#td")) $("#td").onclick = async () => { if (!confirm(t("confirm_del"))) return; await sb.from("teams").delete().eq("id", id); location.hash = "#/teams"; };
}

/* ---------- challenges ---------- */
async function pageChallenges() {
  const { data } = await sb.from("challenges").select("*").order("ends", { ascending: false }).limit(50);
  const today = new Date().toISOString().slice(0, 10);
  app.innerHTML = `<h2>${t("challenges")}</h2>${(data || []).map((c) => `<a class="arow" href="#/challenge/${c.id}"><div><b>🎯 ${esc(c.title)}</b><small class="muted">${esc(c.starts)} → ${esc(c.ends)}${c.ends < today ? " · " + t("ch_ended") : ""}</small></div></a>`).join("") || `<p class="muted">${t("empty")}</p>`}`;
}
async function pageChallenge(id) {
  const { data: c } = await sb.from("challenges").select("*").eq("id", id).maybeSingle();
  if (!c) { app.innerHTML = `<p>${t("not_found")}</p>`; return; }
  const { data } = await sb.from("sessions").select("id,user_id,session_date,max_2s,source,profiles!user_id(display_name,country,avatar_url)").gte("session_date", c.starts).lte("session_date", c.ends).not("max_2s", "is", null).order("max_2s", { ascending: false }).limit(500);
  const seen = new Set(), rank = [];
  for (const r of data || []) { if ((r.source || "gpx") === "manual" || seen.has(r.user_id)) continue; seen.add(r.user_id); rank.push(r); }
  const ended = c.ends < new Date().toISOString().slice(0, 10);
  app.innerHTML = `<h2>🎯 ${esc(c.title)}</h2><p class="muted">${esc(c.starts)} → ${esc(c.ends)}${ended ? " · " + t("ch_ended") : ""}</p><p>${nl2br(c.description || "")}</p>
    ${ended && rank[0] ? `<div class="msg">👑 ${t("ch_winner")}: <b>${esc(rank[0].profiles?.display_name || "?")}</b> – ${sp(rank[0].max_2s)} ${ul()}</div>` : ""}
    <div class="card">${rankTable(rank, "max_2s")}</div><p><a href="#/challenges">← ${t("challenges")}</a></p>`;
}

/* ---------- confetti ---------- */
function confetti() {
  const c = document.createElement("canvas");
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99";
  c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c);
  const g = c.getContext("2d"), cols = ["#ff5a1f", "#ffd23f", "#0b6e8e", "#4b63ff", "#fff"];
  const ps = Array.from({ length: 160 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * 0.5, vx: (Math.random() - 0.5) * 4, vy: 2 + Math.random() * 5, w: 6 + Math.random() * 8, h: 4 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: cols[(Math.random() * cols.length) | 0] }));
  const t0 = performance.now();
  (function tick(now) {
    g.clearRect(0, 0, c.width, c.height);
    ps.forEach((p) => { p.x += p.vx; p.y += p.vy; p.r += p.vr; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore(); });
    if (now - t0 < 3800) requestAnimationFrame(tick); else c.remove();
  })(t0);
}

/* ---------- record with the phone ---------- */
function pageRecord() {
  if (!user) { app.innerHTML = `<h2>${t("record")}</h2><div class="msg">${t("login_first")} <a href="#/login">${t("login")}</a></div>`; return; }
  app.innerHTML = `<h2>${t("record")}</h2><div class="msg warn">${t("rec_hint")}</div>
    <div class="recbox"><div class="rec-big"><b id="rc-now">0.0</b><small>${ul()}</small></div>
    <p class="muted">${t("rec_max")}: <b id="rc-max">0.0</b> ${ul()} · <span id="rc-n">0</span> ${t("rec_pts")}</p>
    <button class="btn" id="rc-go">${t("rec_start")}</button></div><div id="rc-msg"></div>`;
  let pts = [], wid = null, lock = null, mx = 0;
  const stop = async () => {
    if (wid != null) navigator.geolocation.clearWatch(wid);
    try { await lock?.release(); } catch {}
    wid = null;
    if (pts.length < 10) { $("#rc-msg").innerHTML = `<div class="msg err">${t("short")}</div>`; $("#rc-go").textContent = t("rec_start"); return; }
    try {
      const a = analyze(pts);
      sessionStorage.setItem("recorded", JSON.stringify([{ name: "Phone " + new Date().toISOString().slice(0, 16).replace("T", " "), a }]));
      location.hash = "#/upload";
    } catch { $("#rc-msg").innerHTML = `<div class="msg err">${t("short")}</div>`; }
  };
  $("#rc-go").onclick = async () => {
    if (wid != null) return stop();
    if (!navigator.geolocation) { $("#rc-msg").innerHTML = `<div class="msg err">${t("rec_nogps")}</div>`; return; }
    try { lock = await navigator.wakeLock?.request("screen"); } catch {}
    pts = []; mx = 0; $("#rc-go").textContent = t("rec_stop");
    wid = navigator.geolocation.watchPosition((pos) => {
      pts.push({ lat: pos.coords.latitude, lon: pos.coords.longitude, t: pos.timestamp, ...(pos.coords.speed != null && pos.coords.speed >= 0 ? { v: pos.coords.speed } : {}) });
      const v = (pos.coords.speed || 0) * 1.943844;
      mx = Math.max(mx, v);
      $("#rc-now").textContent = sp(v, 1); $("#rc-max").textContent = sp(mx, 1); $("#rc-n").textContent = pts.length;
    }, () => { $("#rc-msg").innerHTML = `<div class="msg err">${t("rec_denied")}</div>`; }, { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 });
  };
}

/* ---------- spots ---------- */
const spotKey = (l) => String(l || "").trim().toLowerCase();
async function spotRows() {
  const { data, error } = await sb.from("sessions").select("id,user_id,location,sport,session_date,max_2s,source,lat,lon,photo_url,photos,profiles!user_id(display_name,country,avatar_url)").order("session_date", { ascending: false }).limit(1000);
  if (error) throw error;
  return (data || []).filter((r) => spotKey(r.location));
}
async function renameSpot(oldName, newName) { // admin: fix a typo or merge two spots (the spot is just the "place" text of its sessions)
  const key = spotKey(oldName), nn = (newName || "").trim().slice(0, 80) || null;
  const pat = oldName.trim().replace(/[\\%_]/g, "\\$&");
  const { data, error } = await sb.from("sessions").select("id,location").ilike("location", `%${pat}%`).limit(3000);
  if (error) throw error;
  const ids = (data || []).filter((r) => spotKey(r.location) === key).map((r) => r.id);
  for (let i = 0; i < ids.length; i += 100) { const { error: e2 } = await sb.from("sessions").update({ location: nn }).in("id", ids.slice(i, i + 100)); if (e2) throw e2; }
  try { await sb.from("profiles").update({ home_spot: nn }).ilike("home_spot", pat); } catch {}
  return ids.length;
}
async function pageSpots() {
  app.innerHTML = `<h2>${t("spots")}<small class="sub">${t("spots_sub")}</small></h2><input id="q" class="search" type="search" placeholder="${t("search")}"><div id="smap" class="smap" hidden></div><div id="spots" class="feed">${t("loading")}</div>`;
  const rows = await spotRows();
  const g = new Map();
  for (const r of rows) {
    const k = spotKey(r.location);
    const o = g.get(k) || { name: r.location.trim(), n: 0, riders: new Set(), best: 0, lat: null, lon: null, photo: null };
    o.n++; o.riders.add(r.user_id);
    if ((r.source || "gpx") !== "manual" && r.max_2s > o.best) o.best = r.max_2s;
    if (o.lat == null && r.lat != null) { o.lat = r.lat; o.lon = r.lon; }
    o.photo = o.photo || galleryOf(r)[0] || null;
    g.set(k, o);
  }
  const list = [...g.values()].sort((a, b) => b.n - a.n);
  const drawSpots = () => { const q = $("#q").value.trim().toLowerCase(); const fl = list.filter((o) => !q || o.name.toLowerCase().includes(q));
  $("#spots").innerHTML = fl.length ? fl.map((o) => `<a class="pcard" href="#/spot/${encodeURIComponent(o.name)}">${cover(o.photo, o.name)}
      <div class="badge">${o.best ? sp(o.best, 1) + " " + ul() : "–"}</div>
      <div class="pinfo"><b>📍 ${esc(o.name)}</b><small>${o.n} ${t("spot_sessions")} · ${o.riders.size} ${t("spot_riders")}</small></div></a>`).join("") : `<p class="muted">${t("empty")}</p>`; };
  $("#q").oninput = drawSpots; drawSpots();
  const pts = list.filter((o) => o.lat != null);
  if (pts.length && window.L) {
    $("#smap").hidden = false;
    const map = L.map("smap");
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "© OpenStreetMap" }).addTo(map);
    pts.forEach((o) => L.marker([o.lat, o.lon]).addTo(map).bindPopup(`<a href="#/spot/${encodeURIComponent(o.name)}"><b>${esc(o.name)}</b></a><br>${o.best ? sp(o.best, 1) + " " + ul() : ""}`));
    map.fitBounds(L.latLngBounds(pts.map((o) => [o.lat, o.lon])), { padding: [30, 30], maxZoom: 9 });
  }
}
async function pageSpot(name) {
  const key = spotKey(name);
  app.innerHTML = `<h2>📍 ${esc(name)}</h2><p><a href="#/spots">← ${t("spots")}</a></p><div id="sp">${t("loading")}</div>`;
  const rows = (await spotRows()).filter((r) => spotKey(r.location) === key);
  const bestBy = new Map();
  for (const r of rows.filter((x) => (x.source || "gpx") !== "manual" && x.max_2s)) { const o = bestBy.get(r.user_id); if (!o || r.max_2s > o.max_2s) bestBy.set(r.user_id, r); }
  const top = [...bestBy.values()].sort((a, b) => b.max_2s - a.max_2s).slice(0, 20);
  const photos = rows.filter((r) => galleryOf(r).length).slice(0, 9);
  $("#sp").innerHTML = `<div class="stats"><div class="stat"><b>${rows.length}</b><small>${t("spot_sessions")}</small></div><div class="stat"><b>${new Set(rows.map((r) => r.user_id)).size}</b><small>${t("spot_riders")}</small></div>
      <div class="stat"><b>${top[0] ? sp(top[0].max_2s, 1) : "–"}</b><small>${t("spot_best")} ${ul()}</small></div></div>
    <h3>${t("spot_ranking")}</h3><div class="card">${rankTable(top, "max_2s")}</div>
    ${isAdmin() ? `<div class="card" id="spadm"><h3>🛠 ${t("spots_admin")}</h3><label>${t("spot_name_new")}<input id="sp-new" maxlength="80" value="${esc(name)}"></label>
      <div class="row"><button class="btn small" id="sp-ren">${t("spot_rename")}</button><button class="btn small danger" id="sp-clr">${t("spot_clear")}</button></div><small class="muted">${t("spot_rename_hint")}</small><div id="sp-msg"></div></div>` : ""}
    ${photos.length ? `<h3>${t("spot_photos")}</h3><div class="feed">${photos.map((r) => `<a class="pcard" href="#/session/${r.id}">${cover(galleryOf(r)[0], r.id)}<div class="badge">${sp(r.max_2s)} ${ul()}</div><div class="pinfo"><b>${esc(r.profiles?.display_name || "?")}</b><small>${esc(r.session_date)}</small></div></a>`).join("")}</div>` : ""}`;
  if ($("#sp-ren")) {
    const run = async (nn) => {
      if (!confirm(`${name} → ${nn || "∅"}`)) return;
      try { const n = await renameSpot(name, nn); $("#sp-msg").innerHTML = `<div class="msg">${t("spot_done").replace("{n}", n)}</div>`; if (nn) setTimeout(() => (location.hash = "#/spot/" + encodeURIComponent(nn)), 700); else setTimeout(() => (location.hash = "#/spots"), 700); }
      catch (err) { $("#sp-msg").innerHTML = `<div class="msg err">${esc(err.message || err)}</div>`; }
    };
    $("#sp-ren").onclick = () => { const nn = $("#sp-new").value.trim(); if (nn && nn !== name) run(nn); };
    $("#sp-clr").onclick = () => run(null);
  }
}



function pbTable(ss) {
  const g = (ss || []).filter((r) => (r.source || "gpx") !== "manual");
  const rows = METRICS.map((k) => {
    let b = null; for (const r of g) if (r[k] != null && r[k] > 0 && (!b || r[k] > b[k])) b = r;
    return b ? `<tr data-href="#/session/${b.id}"><td>${t(k)}</td><td class="num">${sv(k, b[k])} ${SPEED_KEYS.includes(k) ? ul() : k === "distance_km" ? "km" : ""}</td><td class="muted">${esc(b.session_date)}</td><td><a href="#/session/${b.id}">${esc(b.title || b.sport)}</a></td></tr>` : "";
  }).join("");
  return rows ? `<div class="card"><div class="tscroll"><table class="rank sortable"><thead><tr><th>${t("metric")}</th><th>${t("value")}</th><th>${t("date")}</th><th>${t("title")}</th></tr></thead><tbody>${rows}</tbody></table></div></div>` : `<p class="muted">${t("empty")}</p>`;
}

/* click a column header to sort; click a row to open it */
document.addEventListener("click", (e) => {
  const th = e.target.closest("table.sortable th");
  if (th) {
    const tbl = th.closest("table"), i = [...th.parentNode.children].indexOf(th), dir = th.dataset.dir === "asc" ? "desc" : "asc";
    tbl.querySelectorAll("th").forEach((x) => delete x.dataset.dir); th.dataset.dir = dir;
    const val = (tr) => { const x = (tr.children[i]?.textContent || "").trim().replace(",", "."); const n = parseFloat(x); return /^-?[\d.]+/.test(x) && !isNaN(n) && !/^\d{4}-\d\d-\d\d/.test(x) ? n : x.toLowerCase(); };
    const body = tbl.tBodies[0], rows = [...body.rows];
    rows.sort((a, b) => { const x = val(a), y = val(b); const c = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), lang); return dir === "asc" ? c : -c; });
    rows.forEach((r) => body.appendChild(r)); return;
  }
  const tr = e.target.closest("table.sortable tr[data-href]");
  if (tr && !e.target.closest("a,button,input,select")) location.hash = tr.dataset.href;
});

/* ---------- extra data from the track: place name (OpenStreetMap) and wind (Open-Meteo) ---------- */
async function getJson(url, ms = 9000) {
  const ac = new AbortController(), tm = setTimeout(() => ac.abort(), ms);
  try { const r = await fetch(url, { signal: ac.signal }); if (!r.ok) throw new Error(r.status); return await r.json(); } finally { clearTimeout(tm); }
}
async function enrichTrack({ lat, lon, startMs, endMs }) {
  const out = {};
  const day = (ms) => new Date(ms).toISOString().slice(0, 10);
  try {
    const j = await getJson(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=14&accept-language=${lang === "cs" ? "cs" : "en"}&lat=${lat.toFixed(4)}&lon=${lon.toFixed(4)}`);
    const ad = j.address || {}, water = /^(natural|water|waterway)$/.test(j.category || "");
    const town = ad.village || ad.town || ad.city || ad.hamlet || ad.suburb || ad.municipality;
    out.place = ((water && j.name) || town || j.name || "").slice(0, 80) || null;
  } catch {}
  const wind = async (base) => {
    const j = await getJson(`${base}?latitude=${lat.toFixed(3)}&longitude=${lon.toFixed(3)}&start_date=${day(startMs)}&end_date=${day(endMs)}&hourly=wind_speed_10m,wind_gusts_10m&wind_speed_unit=kn&timezone=UTC`);
    const h = j.hourly; if (!h) return null;
    const a0 = Math.floor(startMs / 3600e3) * 3600e3, a1 = Math.ceil(endMs / 3600e3) * 3600e3, sp0 = [], gu = [];
    h.time.forEach((tm, i) => { const ms = Date.parse(tm + "Z"); if (ms >= a0 && ms <= a1 && h.wind_speed_10m[i] != null) { sp0.push(h.wind_speed_10m[i]); if (h.wind_gusts_10m[i] != null) gu.push(h.wind_gusts_10m[i]); } });
    return sp0.length ? { avg: sp0.reduce((x, y) => x + y, 0) / sp0.length, gust: gu.length ? Math.max(...gu) : null } : null;
  };
  try {
    const w = (await wind("https://archive-api.open-meteo.com/v1/archive").catch(() => null)) || (await wind("https://api.open-meteo.com/v1/forecast").catch(() => null));
    if (w) { out.wind_avg = w.avg; out.wind_gust = w.gust; }
  } catch {}
  return out;
}

/* ---------- watch files: .gpx .tcx .fit, also inside .zip and .gz (Strava / Zepp / Garmin exports) ---------- */
const inflate = async (buf, fmt) => new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream(fmt))).arrayBuffer();
async function expandFiles(files) {
  const out = [];
  const add = async (name, buf, depth = 0) => {
    name = name.split("/").pop();
    if (/\.gz$/i.test(name)) { try { buf = await inflate(buf, "gzip"); } catch { return; } name = name.replace(/\.gz$/i, ""); }
    if (/\.(gpx|tcx|fit)$/i.test(name)) out.push({ name, buf });
    else if (/\.zip$/i.test(name) && depth < 2) await unzip(buf, (n, b) => add(n, b, depth + 1));
  };
  for (const f of files) await add(f.name, f.buf || (await f.arrayBuffer()));
  return out;
}
async function unzip(buf, cb) {
  const v = new DataView(buf), u8 = new Uint8Array(buf);
  let e = -1; for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 66000); i--) if (v.getUint32(i, true) === 0x06054b50) { e = i; break; }
  if (e < 0) return;
  const total = v.getUint16(e + 10, true); let p = v.getUint32(e + 16, true);
  for (let k = 0; k < Math.min(total, 500); k++) {
    if (v.getUint32(p, true) !== 0x02014b50) break;
    const method = v.getUint16(p + 10, true), csize = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), el = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true), off = v.getUint32(p + 42, true);
    const name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl)); p += 46 + nl + el + cl;
    if (name.endsWith("/") || /__MACOSX|\/\./.test("/" + name) || !/\.(gpx|tcx|fit|gz|zip)$/i.test(name)) continue;
    const ds = off + 30 + v.getUint16(off + 26, true) + v.getUint16(off + 28, true), raw = buf.slice(ds, ds + csize);
    try { await cb(name, method === 0 ? raw : method === 8 ? await inflate(raw, "deflate-raw") : null); } catch {}
  }
}

/* ---------- photo viewer (lightbox) + photo browsing ---------- */
function openLightbox(items, start = 0) {
  if (!items.length) return;
  let i = Math.max(0, Math.min(start, items.length - 1));
  const el = document.createElement("div");
  el.className = "lb";
  el.innerHTML = `<button class="lb-x" aria-label="${t("pe_close")}">✕</button>
    <button class="lb-n lb-p" aria-label="${t("lb_prev")}">‹</button><button class="lb-n lb-nx" aria-label="${t("lb_next")}">›</button>
    <figure><img alt=""><figcaption></figcaption></figure><div class="lb-c"></div>`;
  document.body.appendChild(el); document.body.classList.add("pe-open");
  const img = el.querySelector("img"), cap = el.querySelector("figcaption"), cnt = el.querySelector(".lb-c");
  const show = () => {
    const it = items[i];
    img.src = safeUrl(it.url); 
    cap.innerHTML = `${it.rider ? `<a href="#/user/${esc(it.uid)}">${flag(it.country)} <b>${esc(it.rider)}</b></a>` : ""}${it.title ? ` · ${esc(it.title)}` : ""}${it.date ? ` · <span class="muted">${esc(it.date)}</span>` : ""}
      ${it.sid ? ` <a class="btn small alt" href="#/session/${esc(it.sid)}">${t("lb_open")}</a>` : it.uid ? ` <a class="btn small alt" href="#/user/${esc(it.uid)}">${t("lb_profile")}</a>` : ""}`;
    cnt.textContent = `${i + 1} / ${items.length}`;
    el.querySelector(".lb-p").hidden = el.querySelector(".lb-nx").hidden = items.length < 2;
    [items[(i + 1) % items.length], items[(i - 1 + items.length) % items.length]].forEach((x) => { const im = new Image(); im.src = safeUrl(x.url); }); // preload neighbours
  };
  const go = (d) => { i = (i + d + items.length) % items.length; show(); };
  const close = () => { el.remove(); document.body.classList.remove("pe-open"); document.removeEventListener("keydown", key); window.removeEventListener("hashchange", close); };
  const key = (e) => { if (e.key === "Escape") close(); else if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1); };
  document.addEventListener("keydown", key); window.addEventListener("hashchange", close);
  el.querySelector(".lb-x").onclick = close; el.querySelector(".lb-p").onclick = () => go(-1); el.querySelector(".lb-nx").onclick = () => go(1);
  el.onclick = (e) => { if (e.target === el || e.target.tagName === "FIGURE") close(); };
  let sx = null; // swipe
  el.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  el.addEventListener("touchend", (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); });
  show();
}

async function pagePhotos(riderId) {
  app.innerHTML = `<h2>${t("photos_title")}</h2><div class="filters"><label>${t("riders")}<select id="ph-r"><option value="">${t("all_riders")}</option></select></label>
    <label>${t("photos_nav")}<select id="ph-k"><option value="">${t("ph_all")}</option><option value="s">${t("ph_sessions")}</option><option value="p">${t("ph_profiles")}</option></select></label></div>
    <div id="ph-grid" class="mason">${t("loading")}</div>`;
  const [{ data: ss }, { data: pr }] = await Promise.all([
    sb.from("sessions").select("id,title,session_date,user_id,photo_url,photos,created_at,profiles!user_id(display_name,country)").order("created_at", { ascending: false }).limit(300),
    sb.from("profiles").select("id,display_name,country,avatar_url,photo_gear,photo_action").limit(300),
  ]);
  const all = [];
  (ss || []).forEach((r) => galleryOf(r).forEach((u) => all.push({ url: u, kind: "s", uid: r.user_id, rider: r.profiles?.display_name, country: r.profiles?.country, title: r.title, date: r.session_date, sid: r.id })));
  (pr || []).forEach((p) => [["photo_action", ph_t("ph_action")], ["photo_gear", ph_t("ph_gear")], ["avatar_url", ph_t("ph_me")]].forEach(([k, l]) => { if (p[k]) all.push({ url: p[k], kind: "p", uid: p.id, rider: p.display_name, country: p.country, title: l }); }));
  function ph_t(k) { return t(k); }
  const riders = [...new Map(all.map((x) => [x.uid, x.rider])).entries()].sort((a, b) => String(a[1]).localeCompare(String(b[1])));
  $("#ph-r").insertAdjacentHTML("beforeend", riders.map(([id, n]) => `<option value="${esc(id)}">${esc(n || "?")}</option>`).join(""));
  if (riderId) $("#ph-r").value = riderId;
  const render = () => {
    const rid = $("#ph-r").value, k = $("#ph-k").value;
    const list = all.filter((x) => (!rid || x.uid === rid) && (!k || x.kind === k));
    $("#ph-grid").innerHTML = list.length ? list.map((x, n) => `<figure class="ph" data-n="${n}"><img src="${eu(x.url)}" alt="" loading="lazy"><figcaption><b>${esc(x.rider || "")}</b><small>${esc(x.title || "")}</small></figcaption></figure>`).join("") : `<p class="muted">${t("empty")}</p>`;
    $("#ph-grid").querySelectorAll(".ph").forEach((f) => (f.onclick = () => openLightbox(list, +f.dataset.n)));
  };
  $("#ph-r").onchange = render; $("#ph-k").onchange = render; render();
}

async function pageEditSession(id) {
  const { data: s } = await sb.from("sessions").select("*").eq("id", id).maybeSingle();
  if (!s || !user || (user.id !== s.user_id && !isAdmin())) { app.innerHTML = `<p>${t("not_found")}</p>`; return; }
  const val = (v) => (v == null ? "" : esc(v));
  const kv = (k) => (s[k] == null ? "" : sp(s[k], 2));
  const sel = (name, list, cur) => `<select name="${name}">${list}</select>`.replace(`<option>${esc(cur || "")}</option>`, `<option selected>${esc(cur || "")}</option>`);
  const manual = s.source === "manual";
  app.innerHTML = `<h2>${t("edit_session")}</h2>
    <form id="f-edit" class="box">
      <label>${t("title")}<input name="title" maxlength="80" value="${val(s.title)}"></label>
      <div class="two"><label>${t("date")}<input type="date" name="session_date" required value="${val(s.session_date)}"></label>
      <label>${t("location")}<input name="location" maxlength="80" value="${val(s.location)}"></label></div>
      <label>${t("sport")}<select name="sport">${SPORTS.map((x) => `<option${x === s.sport ? " selected" : ""}>${x}</option>`).join("")}</select></label>
      <div class="two"><label>${t("sail")}<input type="number" name="sail_m2" step="0.1" min="1" max="15" value="${val(s.sail_m2)}"></label>
      <label>${t("board")}<input name="board" maxlength="60" value="${val(s.board)}"></label></div>
      <div class="two"><label>${t("fin_label")}<input name="fin" maxlength="40" value="${val(s.fin)}"></label>
      <label>${t("mount")}<select name="mount">${Object.keys(MOUNTS).map((k) => `<option value="${k}"${k === s.mount ? " selected" : ""}>${mountName(k)}</option>`).join("")}</select></label></div>
      <details class="gearbox" open><summary>🧵 ${t("gear_mat")}</summary>
        <div class="two">${GEAR_KEYS.slice(0, 2).map((k) => `<label>${t(k)}<select name="${k}">${gearOpts(k).replace(`<option>${esc(s[k] || "")}</option>`, `<option selected>${esc(s[k] || "")}</option>`)}</select></label>`).join("")}</div>
        <div class="two">${GEAR_KEYS.slice(2).map((k) => `<label>${t(k)}<select name="${k}">${gearOpts(k).replace(`<option>${esc(s[k] || "")}</option>`, `<option selected>${esc(s[k] || "")}</option>`)}</select></label>`).join("")}</div></details>
      <label>${t("device")}<select name="device">${DEVICES.map((d) => `<option${d === s.device ? " selected" : ""}>${d}</option>`).join("")}<option value=""${!s.device ? " selected" : ""}>${t("device_other")}</option></select></label>
      <div class="two"><label>${t("wind_avg").replace("kn", ul())}<input type="number" name="wind_avg" step="1" min="0" max="80" value="${kv("wind_avg") && Math.round(sp(s.wind_avg, 0))}"></label>
      <label>${t("wind_gust").replace("kn", ul())}<input type="number" name="wind_gust" step="1" min="0" max="100" value="${kv("wind_gust") && Math.round(sp(s.wind_gust, 0))}"></label></div>
      ${manual ? `<h3>${t("manual_vals")} (${ul()})</h3>
        <div class="two"><label>2 s<input type="number" step="0.01" name="max_2s" value="${kv("max_2s")}"></label><label>10 s<input type="number" step="0.01" name="max_10s" value="${kv("max_10s")}"></label></div>` : ""}
      <label class="check"><input type="checkbox" name="big_day"${s.big_day ? " checked" : ""}> <span><b>${t("big_day")}</b><small>${t("big_day_hint")}</small></span></label>
      <label>${t("notes")}<textarea name="notes" rows="4" maxlength="800">${val(s.notes)}</textarea></label>
      <div id="em"></div>
      <div class="row"><button type="button" class="btn alt" id="eauto">${t("enrich_btn")}</button></div>
      <div class="row"><button class="btn" id="esave">${t("save")}</button><a class="btn ghost" href="#/session/${s.id}">${t("back")}</a></div>
    </form>`;
  $("#eauto").onclick = async () => {
    const lat = s.lat ?? s.track?.[0]?.[0], lon = s.lon ?? s.track?.[0]?.[1];
    if (lat == null) return ($("#em").innerHTML = `<div class="msg warn">${t("auto_fail")}</div>`);
    const d0 = s.started_at ? Date.parse(s.started_at) : Date.parse(s.session_date + "T09:00:00Z"), d1 = s.started_at ? d0 + (s.duration_s || 3600) * 1000 : d0 + 9 * 3600e3;
    $("#eauto").disabled = true; const e = await enrichTrack({ lat, lon, startMs: d0, endMs: d1 }); $("#eauto").disabled = false;
    const q = (n) => $("#f-edit [name=" + n + "]"), done = [];
    if (e.place) { q("location").value = e.place; done.push(t("a_place") + " " + e.place); }
    if (e.wind_avg != null) { q("wind_avg").value = Math.round(sp(e.wind_avg, 0)); if (e.wind_gust != null) q("wind_gust").value = Math.round(sp(e.wind_gust, 0)); done.push(t("a_wind")); }
    $("#em").innerHTML = done.length ? `<div class="msg">${t("auto_done").replace("{x}", done.join(", "))}</div>` : `<div class="msg warn">${t("auto_fail")}</div>`;
  };
  $("#f-edit").onsubmit = async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const num = (v) => (v === "" || v == null ? null : +v);
    const patch = { title: f.title || null, session_date: f.session_date, location: f.location || null, sport: f.sport, sail_m2: num(f.sail_m2), board: f.board || null, fin: f.fin || null, mount: f.mount || null,
      sail_type: f.sail_type || null, mast: f.mast || null, board_mat: f.board_mat || null, fin_mat: f.fin_mat || null, device: f.device || null,
      wind_avg: num(f.wind_avg) == null ? null : toKn(num(f.wind_avg)), wind_gust: num(f.wind_gust) == null ? null : toKn(num(f.wind_gust)), big_day: !!f.big_day, notes: f.notes || null };
    if (manual) {
      const v = num(f.max_2s) == null ? null : toKn(num(f.max_2s));
      if (!v) return ($("#em").innerHTML = `<div class="msg err">${t("speed_needed")}</div>`);
      if (v > 70) return ($("#em").innerHTML = `<div class="msg err">${t("too_fast").replace("70 kn", sp(70, 0) + " " + ul())}</div>`);
      patch.max_2s = v; patch.max_peak = v; patch.max_10s = num(f.max_10s) == null ? null : toKn(num(f.max_10s));
    }
    $("#esave").disabled = true;
    let { error } = await sb.from("sessions").update(patch).eq("id", s.id);
    if (error && /sail_type|mast|board_mat|fin_mat|mount|device|fin/.test(error.message)) { // database not updated yet
      const { sail_type, mast, board_mat, fin_mat, mount, device, fin, ...rest } = patch;
      ({ error } = await sb.from("sessions").update(rest).eq("id", s.id));
    }
    if (error) { $("#esave").disabled = false; return ($("#em").innerHTML = `<div class="msg err">${esc(error.message)}</div>`); }
    location.hash = `#/session/${s.id}`;
  };
}

async function deleteSession(s) { // owner (or admin) deletes a session together with its stored photos
  if (!confirm(t("confirm_del"))) return false;
  const urls = [...new Set([...(galleryOf(s) || []), s.photo_url].filter(Boolean))];
  const { data, error } = await sb.from("sessions").delete().eq("id", s.id).select("id");
  if (error || !data?.length) { alert(t("del_failed") + (error ? "\n" + error.message : "")); return false; }
  const paths = urls.map(storagePath).filter(Boolean);
  if (paths.length) sb.storage.from("photos").remove(paths).catch(() => {});
  return true;
}

async function pageUser(id) {
  const [{ data: p }, { data: ss }] = await Promise.all([
    sb.from("profiles").select("*").eq("id", id).maybeSingle(),
    sb.from("sessions").select("id,title,session_date,sport,location,photo_url,duration_s,max_peak,max_2s,max_10s,best_hour,best_mile,best_alpha,distance_km,source,photos,big_day").eq("user_id", id).order("session_date", { ascending: false }).limit(200),
  ]);
  if (!p) { app.innerHTML = `<p>${t("not_found")}</p>`; return; }
  try {
    const top = await sb.from("sessions").select("max_2s,source").not("max_2s", "is", null).order("max_2s", { ascending: false }).limit(40);
    siteMaxKmh = Math.max(0, ...(top.data || []).filter((r) => (r.source || "gpx") !== "manual").map((r) => r.max_2s * 1.852));
  } catch { siteMaxKmh = 0; }
  const mine = user && user.id === id;
  const best = (k) => Math.max(...(ss || []).filter((r) => (r.source || "gpx") !== "manual").map((r) => r[k] ?? -1));
  const pb = (k) => { const b = best(k); return b > 0 ? `<div class="stat"><b>${sv(k, b)}</b><small>${t(k)}${SPEED_KEYS.includes(k) ? " " + ul() : k === "distance_km" ? " km" : ""}</small></div>` : ""; };
  const fl = user && !mine ? await sb.from("follows").select("followed_id").eq("follower_id", user.id).eq("followed_id", id) : { data: [] };
  const following = !!fl.data?.length;
  const trio = [["avatar_url", "ph_me"], ["photo_gear", "ph_gear"], ["photo_action", "ph_action"]].filter(([k]) => p[k]);
  const photos = (ss || []).filter((r) => galleryOf(r).length);
  app.innerHTML = `
    <section class="pbanner">
      ${p.photo_action ? `<img src="${eu(p.photo_action)}" alt="">` : ""}
      <div class="pbanner-in">${avatar(p, "xl")}
        <div><h2>${flag(p.country)} ${esc(p.display_name)}</h2><small>${p.home_spot ? "📍 " + esc(p.home_spot) : ""}</small>
        ${mine ? `<div style="margin-top:.5rem"><a class="btn small" href="#/editprofile">${t("edit_profile")}</a></div>` : (user && isApproved() ? `<div style="margin-top:.5rem"><button class="btn small ${following ? "alt" : ""}" id="follow">${following ? t("unfollow") : t("follow")}</button></div>` : "")}</div></div>
    </section>
    ${p.bio ? `<p class="bio">${nl2br(p.bio)}</p>` : ""}
    ${p.gear_text ? `<div class="gearline">🧰 ${esc(p.gear_text)}</div>` : ""}
    ${trio.length ? `<div class="trio">${trio.map(([k, l]) => `<figure><img src="${eu(p[k])}" alt="${t(l)}" loading="lazy"><figcaption>${t(l)}</figcaption></figure>`).join("")}</div>` : (mine ? `<div class="msg">${t("photos_hint")} <a href="#/editprofile">${t("edit_profile")}</a></div>` : "")}
    <h3>${t("badges")}</h3>${badgesHtml(ss)}
    ${statsBlock(ss)}
    <h3>${t("pbs")}</h3>${pbTable(ss)}
    ${photos.length ? `<h3>${t("gallery")} <a class="btn ghost small" href="#/photos/${id}">${t("photos_nav")} →</a></h3><div class="feed">${photos.map((r) => `
      <a class="pcard" href="#/session/${r.id}">${cover(galleryOf(r)[0], r.id)}<div class="badge${r.source === "manual" ? " self" : ""}">${sp(r.max_2s)} ${ul()}</div>
      <div class="pinfo"><b>${esc(r.title || r.sport)}</b><small>${esc(r.session_date)}</small></div></a>`).join("")}</div>` : ""}
    <h3>${t("sessions_of")}</h3>
    <div class="card"><div class="tscroll">${ss?.length ? `<table class="rank sortable"><thead><tr><th>#</th><th>${t("date")}</th><th>${t("title")}</th><th>2 s (${ul()})</th><th>10 s (${ul()})</th><th>${t("distance")}</th>${mine ? "<th></th>" : ""}</tr></thead><tbody>
      ${ss.map((r, i) => `<tr data-href="#/session/${r.id}"><td>${i + 1}</td><td class="muted">${esc(r.session_date)}</td><td><a href="#/session/${r.id}">${esc(r.title || r.sport)}</a> ${r.source === "manual" ? `<span class="tag self">${t("self_reported")}</span>` : ""}${r.big_day ? " 💨" : ""}</td><td class="num">${sp(r.max_2s)}</td><td class="num">${sp(r.max_10s)}</td><td>${fmt(r.distance_km, 1)}</td>${mine ? `<td><button class="btn danger small" data-delsess="${r.id}" title="${t("delete")}">🗑</button></td>` : ""}</tr>`).join("")}
      </tbody></table>` : `<p class="muted">${t("empty")}</p>`}</div></div>`;
  { const items = trio.map(([k, l]) => ({ url: p[k], uid: p.id, rider: p.display_name, country: p.country, title: t(l) }));
    document.querySelectorAll(".trio figure").forEach((el, n) => (el.style.cursor = "zoom-in", el.onclick = () => openLightbox(items, n))); }
  document.querySelectorAll("[data-delsess]").forEach((b) => (b.onclick = async (e) => {
    e.preventDefault(); e.stopPropagation();
    const r = ss.find((x) => String(x.id) === b.dataset.delsess);
    if (r && (await deleteSession(r))) pageUser(id);
  }));
  if ($("#follow")) $("#follow").onclick = async () => {
    if (following) await sb.from("follows").delete().eq("follower_id", user.id).eq("followed_id", id);
    else await sb.from("follows").insert({ follower_id: user.id, followed_id: id });
    pageUser(id);
  };
}

function statsBlock(ss) {
  const gpx = (ss || []).filter((r) => (r.source || "gpx") !== "manual" && r.max_2s).slice().sort((a, b) => String(a.session_date).localeCompare(b.session_date));
  if (!(ss || []).length) return "";
  const days = new Set((ss || []).map((r) => r.session_date)).size;
  const km = gpx.reduce((a, r) => a + (r.distance_km || 0), 0);
  const cnt = {}; (ss || []).forEach((r) => { if (r.location) cnt[r.location] = (cnt[r.location] || 0) + 1; });
  const fav = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0]?.[0];
  let chart = "";
  if (gpx.length > 1) {
    const W = 800, H = 160, mx = Math.max(...gpx.map((r) => r.max_2s)), mn = Math.min(...gpx.map((r) => r.max_2s)) * 0.9;
    const pt = (r, i) => `${(i / (gpx.length - 1)) * (W - 20) + 10},${H - 14 - ((r.max_2s - mn) / (mx - mn || 1)) * (H - 34)}`;
    chart = `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><polyline fill="none" stroke="#0b6e8e" stroke-width="3" points="${gpx.map(pt).join(" ")}"/>${gpx.map((r, i) => `<circle cx="${pt(r, i).split(",")[0]}" cy="${pt(r, i).split(",")[1]}" r="4" fill="#ff5a1f"/>`).join("")}</svg>
      <p class="muted">${t("progress")} (${ul()}): ${sp(mn / 0.9, 1)} → ${sp(mx, 1)}</p>`;
  }
  return `<h3>${t("my_stats")}</h3><div class="stats"><div class="stat"><b>${days}</b><small>${t("days_water")}</small></div><div class="stat"><b>${fmt(km, 0)}</b><small>${t("total_km")}</small></div>
    <div class="stat"><b style="font-size:1.2rem">${esc(fav || "–")}</b><small>${t("fav_spot")}</small></div></div>${chart}`;
}

async function pageRiders() {
  app.innerHTML = `<h2>${t("riders")}</h2><input id="q" class="search" type="search" placeholder="${t("search")}"><div id="riders" class="riders">${t("loading")}</div>`;
  const { data } = await sb.from("profiles").select("*").order("created_at", { ascending: false }).limit(300);
  const rows = (data || []).filter((p) => p.approved !== false).sort((a, b) => !!b.photo_action - !!a.photo_action);
  const draw = () => {
    const q = $("#q").value.trim().toLowerCase();
    const f = rows.filter((p) => !q || [p.display_name, p.home_spot, p.country, p.gear_text].some((x) => String(x || "").toLowerCase().includes(q)));
    $("#riders").innerHTML = f.length ? f.map(riderCard).join("") : `<p class="muted">${t("empty")}</p>`;
  };
  $("#q").oninput = draw; draw();
}

async function pageEditProfile() {
  if (!user) { app.innerHTML = `<h2>${t("edit_profile")}</h2><div class="msg">${t("login_first")} <a href="#/login">${t("login")}</a></div>`; return; }
  const { data: p } = await sb.from("profiles").select("*").eq("id", user.id).maybeSingle();
  if (!p) { app.innerHTML = `<p>${t("not_found")}</p>`; return; }
  const slot = (k, label) => `<div class="slot"><div class="slot-img" id="pv-${k}">${p[k] ? `<img src="${eu(p[k])}" alt="">` : "📷"}</div>
    <b>${t(label)}</b><label class="btn ghost small">${t("choose_photo")}<input type="file" accept="image/*" data-slot="${k}" hidden></label> <button type="button" class="btn ghost small" data-ed="${k}" ${p[k] ? "" : "hidden"}>✂ ${t("pe_edit")}</button></div>`;
  app.innerHTML = `
    <h2>${t("edit_profile")}</h2><p class="muted">${t("photos_hint")}</p>
    <form class="box wide" id="f-prof">
      <div class="slots">${slot("avatar_url", "ph_me")}${slot("photo_gear", "ph_gear")}${slot("photo_action", "ph_action")}</div>
      <label>${t("display_name")}<input name="display_name" required maxlength="40" value="${esc(p.display_name)}"></label>
      <label>${t("country_code")}<input name="country" maxlength="2" size="3" value="${esc(p.country || "")}"></label>
      <label>${t("home_spot")}<input name="home_spot" maxlength="80" value="${esc(p.home_spot || "")}"></label>
      <label>${t("bio")}<textarea name="bio" rows="4" maxlength="600">${esc(p.bio || "")}</textarea></label>
      <label>${t("gear_text")}<textarea name="gear_text" rows="3" maxlength="400">${esc(p.gear_text || "")}</textarea></label>
      <button class="btn" id="save-prof">${t("save_profile")}</button> <a class="btn ghost" href="#/password">${t("pw_change")}</a><div id="prof-msg"></div>
    </form>`;
  const files = {}, orig = {};
  const slotRatio = (k) => (k === "avatar_url" ? 1 : 1.3333); // avatar: square, other photos: card format
  const setSlot = (k, f) => { files[k] = f; $(`#pv-${k}`).innerHTML = `<img src="${URL.createObjectURL(f)}" alt="">`; $(`[data-ed="${k}"]`).hidden = false; };
  document.querySelectorAll("input[data-slot]").forEach((inp) => {
    inp.onchange = async () => {
      const f = inp.files[0];
      if (!f) return;
      orig[inp.dataset.slot] = f;
      setSlot(inp.dataset.slot, f);
      const r = await photoEditor(f, { ratio: slotRatio(inp.dataset.slot) }); // crop straight away; Cancel keeps the original
      if (r) setSlot(inp.dataset.slot, r);
    };
  });
  document.querySelectorAll("[data-ed]").forEach((b) => (b.onclick = async () => {
    const k = b.dataset.ed;
    try {
      const r = await photoEditor(orig[k] || files[k] || (await fetchAsFile(p[k])), { ratio: slotRatio(k) });
      if (r) setSlot(k, r);
    } catch (err) { $("#prof-msg").innerHTML = `<div class="msg err">${esc(err.message || err)}</div>`; }
  }));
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
    let q = sb.from("forum_threads").select("id,title,category,created_at,last_post_at,profiles!user_id(display_name,country,avatar_url),forum_posts(count)").order("last_post_at", { ascending: false }).limit(60);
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
    sb.from("forum_threads").select("*, profiles!user_id(display_name,country,avatar_url)").eq("id", id).maybeSingle(),
    sb.from("forum_posts").select("*, profiles!user_id(display_name,country,avatar_url)").eq("thread_id", id).order("created_at", { ascending: true }),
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

function niceErr(e) {
  const m = (e && e.message || "").toLowerCase();
  if (m.includes("not confirmed")) return t("err_unconf");
  if (m.includes("invalid login")) return t("err_bad");
  if (m.includes("already")) return t("err_exists");
  if (m.includes("rate") || m.includes("seconds")) return t("err_rate");
  return e.message;
}
function pageLogin() {
  app.innerHTML = `
    <h2>${t("login")}</h2>
    <form class="box" id="f-in">
      <label>${t("email")}<input type="email" name="email" required></label>
      <label>${t("password")}<input type="password" name="password" required minlength="6"></label>
      <label class="check"><input type="checkbox" id="showpw"> <span>${t("show_pw")}</span></label>
      <button class="btn">${t("signin")}</button>
      <p class="muted" style="margin-top:.8rem"><a href="#" id="forgot">${t("forgot")}</a> &nbsp;·&nbsp; <a href="#" id="resend">${t("resend")}</a></p>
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
    const btn = e.target.querySelector("button.btn"); const lbl = btn.textContent;
    btn.disabled = true; btn.textContent = "…"; $("#auth-msg").innerHTML = "";
    try {
      const res = await Promise.race([
        sb.auth.signInWithPassword({ email: f.email, password: f.password }),
        new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 15000)),
      ]);
      if (res.error) show("err", niceErr(res.error)); else location.hash = "#/";
    } catch (err) {
      show("err", err.message === "timeout" ? t("err_timeout") : String(err.message || err));
    }
    btn.disabled = false; btn.textContent = lbl;
  };
  $("#showpw").onchange = (e) => ($("#f-in [name=password]").type = e.target.checked ? "text" : "password");
  const mailVal = () => ($("#f-in [name=email]").value || $("#f-up [name=email]").value || "").trim();
  $("#forgot").onclick = async (e) => {
    e.preventDefault(); const em = mailVal(); if (!em) return show("err", t("need_email"));
    const { error } = await sb.auth.resetPasswordForEmail(em, { redirectTo: location.origin + location.pathname });
    error ? show("err", niceErr(error)) : show("ok", t("reset_sent"));
  };
  $("#resend").onclick = async (e) => {
    e.preventDefault(); const em = mailVal(); if (!em) return show("err", t("need_email"));
    const { error } = await sb.auth.resend({ type: "signup", email: em, options: { emailRedirectTo: location.origin + location.pathname } });
    error ? show("err", niceErr(error)) : show("ok", t("resend_sent"));
  };
  $("#f-up").onsubmit = async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const { data, error } = await sb.auth.signUp({ email: f.email, password: f.password, options: { data: { display_name: f.display_name, country: f.country } } });
    if (error) show("err", niceErr(error));
    else if (data.user && data.user.identities && data.user.identities.length === 0) show("err", t("err_exists"));
    else if (data.session) location.hash = "#/";
    else show("ok", t("signup_steps"));
  };
}

function pagePassword() {
  if (!user) { location.hash = "#/login"; return; }
  app.innerHTML = `<h2>${t("pw_title")}</h2>
    ${me?.must_change ? `<div class="msg warn">${t("pw_forced")}</div>` : ""}
    <form class="box" id="f-pw">
      <label>${t("pw_new")}<input type="password" name="p1" required minlength="8" autocomplete="new-password"></label>
      <label>${t("pw_new2")}<input type="password" name="p2" required minlength="8" autocomplete="new-password"></label>
      <button class="btn">${t("pw_save")}</button><div id="pw-msg"></div>
    </form>`;
  $("#f-pw").onsubmit = async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target)), out = $("#pw-msg");
    if (f.p1 !== f.p2) { out.innerHTML = `<div class="msg err">${t("pw_mismatch")}</div>`; return; }
    if (f.p1.length < 8) { out.innerHTML = `<div class="msg err">${t("pw_short")}</div>`; return; }
    const { error } = await sb.auth.updateUser({ password: f.p1 });
    if (error) { out.innerHTML = `<div class="msg err">${esc(niceErr(error))}</div>`; return; }
    await sb.rpc("clear_must_change");
    if (me) me.must_change = false;
    out.innerHTML = `<div class="msg ok">${t("pw_saved")}</div>`;
    setTimeout(() => (location.hash = "#/"), 800);
  };
}

function pageUpload(startMode) {
  if (user && !isApproved()) { app.innerHTML = `<h2>${t("upload")}</h2><div class="msg warn">${t("pending_msg")}</div>`; return; }
  if (!user) { app.innerHTML = `<h2>${t("upload")}</h2><div class="msg">${t("login_first")} <a href="#/login">${t("login")}</a></div>`; return; }
  let mode = "gpx", results = [];
  let priorBest = 0;
  sb.from("sessions").select("max_2s").eq("user_id", user.id).not("max_2s", "is", null).order("max_2s", { ascending: false }).limit(1).then(({ data }) => { priorBest = data?.[0]?.max_2s || 0; });
  app.innerHTML = `
    <h2>${t("upload")}</h2>
    <div class="chips" id="modes"><button type="button" class="chip on" data-m="gpx">${t("up_gps")}</button><button type="button" class="chip" data-m="manual">${t("up_manual")}</button></div>
    <form class="box wide" id="f-up">
      <div class="msg" id="mode-hint">${t("gps_hint")}</div>
      <label class="check"><input type="checkbox" id="autochk" checked> <span><b>${t("auto_fill")}</b><small>${t("auto_fill_hint")}</small></span></label>
      <details class="gearbox watchhelp"><summary>⌚ ${t("watch_help")}</summary><ul>${t("watch_steps").map((p) => `<li>${esc(p)}</li>`).join("")}</ul></details>
      <label id="gpx-row">${t("choose_file")}<input type="file" id="file" accept=".gpx,.tcx,.fit,.zip,.gz,application/gpx+xml,text/xml,application/octet-stream,application/zip,application/gzip" multiple required></label>
      <p class="muted" id="imp-hint">${t("import_hint")}</p>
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
        <div class="two"><label>${t("sail")}<input type="number" name="sail_m2" step="0.1" min="1" max="15"></label>
        <label><span id="board-lbl">${t("board")}</span><input name="board" maxlength="60"></label></div>
        <div class="two"><label>${t("fin_label")}<input name="fin" maxlength="40" placeholder="cm"></label>
        <label>${t("mount")}<select name="mount">${Object.keys(MOUNTS).map((k) => `<option value="${k}">${mountName(k)}</option>`).join("")}</select></label></div>
        <details class="gearbox"><summary>🧵 ${t("gear_mat")}</summary>
          <div class="two"><label>${t("sail_type")}<select name="sail_type">${gearOpts("sail_type")}</select></label>
          <label>${t("mast")}<select name="mast">${gearOpts("mast")}</select></label></div>
          <div class="two"><label>${t("board_mat")}<select name="board_mat">${gearOpts("board_mat")}</select></label>
          <label>${t("fin_mat")}<select name="fin_mat">${gearOpts("fin_mat")}</select></label></div></details>
        <label>${t("device")}<select name="device">${DEVICES.map((d) => `<option>${d}</option>`).join("")}<option value="">${t("device_other")}</option></select></label>
        <div class="two"><label>${t("wind_avg").replace("kn", ul())}<input type="number" name="wind_avg" step="1" min="0" max="80"></label>
        <label>${t("wind_gust").replace("kn", ul())}<input type="number" name="wind_gust" step="1" min="0" max="100"></label></div>
        <label class="check"><input type="checkbox" name="big_day"> <span><b>${t("big_day")}</b><small>${t("big_day_hint")}</small></span></label>
        <label>${t("notes")}<textarea name="notes" rows="3" maxlength="800"></textarea></label>
        <label>${t("photos_multi")}<input type="file" id="photos" accept="image/*" multiple></label>
        <div id="pthumbs" class="pthumbs"></div>
        <button class="btn" id="save">${t("save")}</button>
      </div>
    </form>`;
  const fieldsShow = () => { $("#fields").hidden = mode === "gpx" ? !results.length : false; };
  $$("#modes .chip").forEach((c) => (c.onclick = () => {
    mode = c.dataset.m;
    $$("#modes .chip").forEach((x) => x.classList.toggle("on", x === c));
    $("#gpx-row").hidden = $("#preview").hidden = $("#imp-hint").hidden = mode !== "gpx";
    $("#file").required = mode === "gpx";
    $("#manual-row").hidden = mode !== "manual";
    $("#mode-hint").className = "msg" + (mode === "manual" ? " warn" : "");
    $("#mode-hint").textContent = t(mode === "manual" ? "manual_hint" : "gps_hint");
    if (mode === "manual" && !$("#f-up [name=session_date]").value) $("#f-up [name=session_date]").value = new Date().toISOString().slice(0, 10);
    fieldsShow();
  }));
  try { const sv0 = JSON.parse(localStorage.getItem("sl_dev") || "null"); if (sv0) { if (sv0.d != null) $("[name=device]").value = sv0.d; if (sv0.m) $("[name=mount]").value = sv0.m; if (sv0.g) for (const k of GEAR_KEYS) if (sv0.g[k]) $(`[name=${k}]`).value = sv0.g[k]; } } catch {}
  const syncSport = () => { // boats: the "board" field is the boat / sail number
    const boat = BOATS.includes($("[name=sport]").value);
    $("#board-lbl").textContent = boat ? t("boat_name") : t("board");
    $("[name=fin]").closest("label").style.display = boat ? "none" : "";
    $("[name=sail_m2]").closest("label").style.display = "";
  };
  $("[name=sport]").onchange = syncSport; syncSport();
  let pics = [];
  const showThumbs = () => {
    $("#pthumbs").innerHTML = pics.map((p, i) => `<div class="pth"><img src="${URL.createObjectURL(p)}" alt=""><button type="button" class="btn small" data-e="${i}">✂ ${t("pe_edit")}</button><button type="button" class="btn small ghost" data-x="${i}">✕</button></div>`).join("");
    $$("#pthumbs [data-e]").forEach((b) => (b.onclick = async () => { const r = await photoEditor(pics[+b.dataset.e]); if (r) { pics[+b.dataset.e] = r; showThumbs(); } }));
    $$("#pthumbs [data-x]").forEach((b) => (b.onclick = () => { pics.splice(+b.dataset.x, 1); showThumbs(); }));
  };
  $("#photos").onchange = () => { pics = [...$("#photos").files].slice(0, 3); showThumbs(); };
  if (startMode === "manual") $("#modes .chip[data-m=manual]").click();
  const autoFill = async (a) => {
    const done = [t("a_date")], F2 = $("#f-up"), dev = F2.querySelector("[name=device]");
    if (a.creator && dev && !dev.value) {
      const c = a.creator.toLowerCase(), hit = /amazfit|zepp|huami/.test(c) ? "Amazfit (other)" : /garmin/.test(c) ? "Garmin" : /suunto/.test(c) ? "Suunto" : /coros/.test(c) ? "Coros" : /polar/.test(c) ? "Polar" : /apple/.test(c) ? "Apple Watch" : "";
      if (hit) { dev.value = hit; done.push(t("a_device") + " " + hit); }
    }
    let on = true; try { on = localStorage.getItem("sl_auto") !== "0"; } catch {}
    const note = (m, cls = "") => { let el = $("#autonote"); if (!el) { $("#preview").insertAdjacentHTML("beforeend", '<div id="autonote"></div>'); el = $("#autonote"); } el.innerHTML = `<div class="msg ${cls}">${m}</div>`; };
    if (!on || !a.track?.length) return note(t("auto_done").replace("{x}", done.join(", ")));
    note(t("loading") + " …");
    const mid = a.track[Math.floor(a.track.length / 2)], e = await enrichTrack({ lat: mid[0], lon: mid[1], startMs: Date.parse(a.start), endMs: Date.parse(a.end || a.start) });
    const loc = F2.querySelector("[name=location]"), wa = F2.querySelector("[name=wind_avg]"), wg = F2.querySelector("[name=wind_gust]");
    if (e.place && !loc.value) { loc.value = e.place; done.push(t("a_place") + " " + e.place); }
    if (e.wind_avg != null && !wa.value) { wa.value = Math.round(sp(e.wind_avg, 0)); if (e.wind_gust != null && !wg.value) wg.value = Math.round(sp(e.wind_gust, 0)); done.push(t("a_wind") + " " + wa.value + (wg.value ? "–" + wg.value : "") + " " + ul()); }
    if (e.place == null && e.wind_avg == null) return note(t("auto_fail"), "warn");
    note(t("auto_done").replace("{x}", done.join(", ")));
  };
  const showResults = (bad = []) => {
    if (results.length === 1) {
      const a = results[0].a;
      $("#preview").innerHTML = `<div class="stats">${METRICS.map((k) => (a[k] == null ? "" : `<div class="stat"><b>${sv(k, a[k])}</b><small>${t(k)}</small></div>`)).join("")}</div>
        ${a.info ? `<p class="muted">${a.info.doppler ? "✔ " + t("q_doppler") : "⚠ " + t("q_pos")}${a.info.spikes ? " · " + t("q_fixed").replace("{n}", a.info.spikes) : ""}${a.info.interval > 1.4 ? " · ⚠ " + t("q_slow").replace("{s}", a.info.interval) : ""}</p>` : ""}`;
      $("#f-up [name=session_date]").value = new Date(a.start).toLocaleDateString("sv-SE"); // local date of the start
      if (!$("#f-up [name=title]").value) $("#f-up [name=title]").value = results[0].name;
      autoFill(a);
    } else if (results.length > 1) {
      $("#f-up [name=session_date]").value = results[0].a.start.slice(0, 10); // each session keeps its own track date
      $("#preview").innerHTML = `<p><b>${results.length}</b> ${t("files_found")}</p><table class="rank"><tbody>${results.map((r) => `<tr><td>${esc(r.name)}</td><td class="muted">${esc(r.a.start.slice(0, 10))}</td><td class="num">${sp(r.a.max_2s)} ${ul()}</td></tr>`).join("")}</tbody></table>`;
    }
    if (bad.length) $("#preview").insertAdjacentHTML("beforeend", `<div class="msg err">${esc(t("short"))}: ${esc(bad.join(", "))}</div>`);
    fieldsShow();
  };
  { const ck = $("#autochk"); try { ck.checked = localStorage.getItem("sl_auto") !== "0"; } catch {} ck.onchange = () => { try { localStorage.setItem("sl_auto", ck.checked ? "1" : "0"); } catch {} }; }
  const ingest = async (list) => {
    results = [];
    if (!list.length) return fieldsShow();
    $("#preview").innerHTML = `<p class="muted">${t("loading")}</p>`;
    const bad = [];
    const files = await expandFiles(list);
    if (!files.length) bad.push(t("no_track_files"));
    for (const file of files.slice(0, 60)) {
      if (file.buf.byteLength > 60 * 1024 * 1024) { bad.push(file.name + " – max 60 MB"); continue; }
      try { results.push({ name: file.name.replace(/\.(gpx|tcx|fit)$/i, ""), a: analyze(/\.fit$/i.test(file.name) ? parseFIT(file.buf) : parseTrack(new TextDecoder().decode(file.buf))) }); }
      catch (err) { bad.push(file.name + (/interval/.test(err.message) ? " – " + t("q_rate") : /realistic|unreliable/.test(err.message) ? " – " + t("q_bad") : "")); }
    }
    if (results.length) $("#file").required = false;
    showResults(bad);
    $("#f-up").scrollIntoView?.({ behavior: "smooth", block: "start" });
  };
  $("#file").onchange = (e) => ingest([...e.target.files]);
  // drag & drop anywhere on the form (computer)
  const dz = $("#f-up");
  ["dragenter", "dragover"].forEach((ev) => dz.addEventListener(ev, (e) => { if (e.dataTransfer?.types?.includes("Files")) { e.preventDefault(); dz.classList.add("drag"); } }));
  ["dragleave", "drop"].forEach((ev) => dz.addEventListener(ev, () => dz.classList.remove("drag")));
  dz.addEventListener("drop", (e) => { const fs = [...(e.dataTransfer?.files || [])]; if (!fs.length) return; e.preventDefault(); if (mode !== "gpx") $("#modes .chip[data-m=gpx]")?.click(); ingest(fs); });
  // files shared from another app (Android: Share -> SpeedLog)
  if (startMode === "shared") {
    (async () => {
      try {
        const c = await caches.open("speedlog-share"), keys = await c.keys(), list = [];
        for (const k of keys) { const r = await c.match(k); list.push({ name: decodeURIComponent(k.url.split("/").pop()), buf: await r.arrayBuffer() }); await c.delete(k); }
        if (list.length) ingest(list);
      } catch {}
    })();
  }
  try {
    const rec = sessionStorage.getItem("recorded");
    if (rec) { sessionStorage.removeItem("recorded"); results = JSON.parse(rec); $("#file").required = false; showResults(); }
  } catch {}
  const fail = (m) => { $("#save").disabled = false; $("#preview").hidden = false; $("#preview").insertAdjacentHTML("beforeend", `<div class="msg err">${esc(m)}</div>`); };
  $("#f-up").onsubmit = async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const num = (v) => (v === "" || v == null ? null : +v);
    let rows = [];
    if (mode === "gpx") {
      if (!results.length) return;
      rows = results.map((r) => ({ source: "gpx", max_peak: r.a.max_peak, max_2s: r.a.max_2s, max_10s: r.a.max_10s, best_hour: r.a.best_hour, best_mile: r.a.best_mile,
        best_alpha: r.a.best_alpha, distance_km: r.a.distance_km, duration_s: r.a.duration_s, track: r.a.track, runs: r.a.runs || null,
        lat: r.a.track?.[Math.floor(r.a.track.length / 2)]?.[0] ?? null, lon: r.a.track?.[Math.floor(r.a.track.length / 2)]?.[1] ?? null,
        started_at: r.a.start, title: results.length > 1 ? r.name : f.title, session_date: results.length > 1 ? r.a.start.slice(0, 10) : f.session_date }));
    } else {
      const v = num(f.max_2s) && toKn(num(f.max_2s));
      if (!v) return alert(t("speed_needed"));
      if (v > 70) return alert(t("too_fast").replace("70 kn", sp(70, 0) + " " + ul()));
      rows = [{ source: "manual", max_2s: v, max_10s: num(f.max_10s) && toKn(num(f.max_10s)), title: f.title, session_date: f.session_date }];
    }
    $("#save").disabled = true;
    const photos = [];
    try { for (const pf of pics.slice(0, 3)) photos.push(await uploadPhoto(pf)); }
    catch (err) { return fail(err.message || err); }
    for (const row of rows) Object.assign(row, {
      user_id: user.id, location: f.location, sport: f.sport, sail_m2: num(f.sail_m2), board: f.board || null, fin: f.fin || null, mount: f.mount || null, sail_type: f.sail_type || null, mast: f.mast || null, board_mat: f.board_mat || null, fin_mat: f.fin_mat || null, device: f.device || null,
      wind_avg: num(f.wind_avg) && toKn(num(f.wind_avg)), wind_gust: num(f.wind_gust) && toKn(num(f.wind_gust)), big_day: !!f.big_day, notes: f.notes || null,
      photos, photo_url: photos[0] || null,
    });
    rows.forEach((row, i) => { const inf = results[i]?.a?.info; if (inf) { row.doppler = !!inf.doppler; row.rate_s = inf.interval ?? null; } });
    try { localStorage.setItem("sl_dev", JSON.stringify({ d: f.device, m: f.mount, g: Object.fromEntries(GEAR_KEYS.map((k) => [k, f[k] || ""])) })); } catch {}
    let { data, error } = await sb.from("sessions").insert(rows).select("id");
    if (error && /runs|device|mount|fin|doppler|rate_s|sail_type|mast|board_mat|started_at/.test(error.message)) { // database not updated yet -> save without the new columns
      ({ data, error } = await sb.from("sessions").insert(rows.map(({ runs, device, mount, fin, doppler, rate_s, sail_type, mast, board_mat, fin_mat, started_at, ...r }) => r)).select("id"));
    }
    if (error) return fail(error.message);
    const newBest = Math.max(0, ...rows.filter((r) => r.source === "gpx").map((r) => r.max_2s || 0));
    if (newBest > priorBest && priorBest > 0 && data[0]) try { sessionStorage.setItem("pb", String(data[0].id)); } catch {}
    location.hash = rows.length > 1 ? `#/user/${user.id}` : `#/session/${data[0].id}`;
  };
}

async function pageAdmin() {
  if (!isAdmin()) { app.innerHTML = `<h2>${t("admin")}</h2><div class="msg err">${t("admin_only")}</div>`; return; }
  app.innerHTML = `<h2>${t("admin_title")}</h2><div id="adm">${t("loading")}</div>`;
  const { data, error } = await sb.from("profiles").select("id,display_name,country,home_spot,approved,is_admin,created_at,profile_private(email)").order("created_at", { ascending: false }).limit(300);
  if (error) throw error;
  const rows = data || [];
  const sc = await sb.from("sessions").select("user_id").limit(5000);
  const cntBy = new Map(); (sc.data || []).forEach((x) => cntBy.set(x.user_id, (cntBy.get(x.user_id) || 0) + 1));
  const old = (p) => Date.now() - new Date(p.created_at || Date.now()).getTime() > 30 * 864e5;
  const inactive = rows.filter((p) => p.approved !== false && !p.is_admin && !cntBy.get(p.id) && old(p));
  const row = (p) => `<div class="arow" data-id="${esc(p.id)}">
    <div>${avatar(p)}<b>${esc(p.display_name)}</b> ${flag(p.country)} ${p.is_admin ? `<span class="tag ok">${t("is_admin_tag")}</span>` : ""}${inactive.includes(p) ? `<span class="tag self">${t("inactive")}</span>` : ""}
      <small class="muted">${esc(p.profile_private?.email || "")} · ${t("joined")} ${esc((p.created_at || "").slice(0, 10))}${p.home_spot ? " · " + esc(p.home_spot) : ""}</small></div>
    <div>${p.approved ? (p.id === user.id ? "" : `<button class="btn small danger" data-a="0">${t("unblock")}</button>`) : `<button class="btn small" data-a="1">${t("approve")}</button>`}
      ${p.id === user.id ? "" : `<button class="btn small ghost" data-rp="1">🔑 ${t("pw_reset")}</button>`}
      <a class="btn small ghost" href="#/user/${esc(p.id)}">👤</a></div></div>`;
  const pend = rows.filter((p) => p.approved === false), ok = rows.filter((p) => p.approved !== false);
  pendingCount = pend.length; renderNav();
  const rp = await sb.from("reports").select("id,kind,target_id,reason,created_at,profiles!user_id(display_name)").eq("resolved", false).order("created_at", { ascending: false }).limit(50);
  const reps = rp.data || [];
  const [ss, th, bd] = await Promise.all([
    sb.from("sessions").select("id,title,sport,session_date,max_2s,source,big_day,profiles!user_id(display_name)").order("created_at", { ascending: false }).limit(30),
    sb.from("forum_threads").select("id,title,category,created_at,profiles!user_id(display_name)").order("created_at", { ascending: false }).limit(30),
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
    <h3>⚑ ${t("reports")} (${reps.length})</h3>${reps.map((r) => `<div class="arow" data-rid="${r.id}" data-kind="${esc(r.kind)}" data-target="${esc(r.target_id)}"><div>
        <b>${esc(r.kind)} #${esc(r.target_id)}</b>${r.kind === "session" ? ` <a href="#/session/${esc(r.target_id)}">→</a>` : ""}
        <small class="muted">${esc(r.profiles?.display_name || "?")} · ${esc((r.created_at || "").slice(0, 10))} · ${esc(r.reason || "")}</small></div>
        <div><button class="btn small" data-res="1">${t("resolve")}</button> <button class="btn small danger" data-res="del">${t("delete_target")}</button></div></div>`).join("") || `<p class="muted">${t("no_reports")}</p>`}
    <h3>${t("admin_pending")} (${pend.length})</h3>${pend.map(row).join("") || `<p class="muted">${t("nobody_pending")}</p>`}
    <h3>${t("admin_approved")} (${ok.length})</h3>${inactive.length ? `<p><button class="btn small danger" id="inact">${t("inactive_all")} (${inactive.length})</button> <small class="muted">${t("inactive_note")}</small></p>` : ""}${ok.map(row).join("")}
    <h3>📍 ${t("spots_admin")}</h3><div id="spots-box">${t("loading")}</div>
    <h3>🔗 ${t("invites")}</h3><div id="inv-box"></div>
    <h3>🎯 ${t("challenges")}</h3><div id="ch-box"></div>
    <h3>${t("adm_latest_sessions")}</h3>${sRows.map((r) => drow("sessions", r.id, `${sp(r.max_2s)} ${ul()} · ${r.title || r.sport}`, `${r.profiles?.display_name || "?"} · ${r.session_date}${r.source === "manual" ? " · " + t("self_reported") : ""}${r.big_day ? " · 💨" : ""}`)).join("")}
    <h3>${t("adm_latest_threads")}</h3>${tRows.map((r) => drow("forum_threads", r.id, r.title, `${r.profiles?.display_name || "?"} · ${(r.created_at || "").slice(0, 10)}`)).join("") || `<p class="muted">${t("empty")}</p>`}`;
  if ($("#inact")) $("#inact").onclick = async () => {
    if (!confirm(t("inactive_all") + "?")) return;
    for (const p of inactive) await sb.from("profiles").update({ approved: false }).eq("id", p.id);
    pageAdmin();
  };
  (async () => {
    const box = $("#spots-box"); if (!box) return;
    const rows2 = await spotRows(), g = new Map();
    rows2.forEach((r) => { const k = spotKey(r.location), o = g.get(k) || { name: r.location.trim(), n: 0 }; o.n++; g.set(k, o); });
    const list = [...g.values()].sort((x, y) => x.name.localeCompare(y.name));
    box.innerHTML = `<p class="muted">${t("spot_rename_hint")}</p>` + (list.map((o, i) => `<div class="arow" data-i="${i}"><div><a href="#/spot/${encodeURIComponent(o.name)}"><b>📍 ${esc(o.name)}</b></a> <small class="muted">${o.n}×</small></div>
      <div><input class="small-in" value="${esc(o.name)}" maxlength="80"> <button class="btn small" data-ren="1">${t("spot_rename")}</button></div></div>`).join("") || `<p class="muted">${t("empty")}</p>`);
    box.querySelectorAll("[data-ren]").forEach((b) => (b.onclick = async () => {
      const row = b.closest(".arow"), o = list[+row.dataset.i], nn = row.querySelector("input").value.trim();
      if (!nn || nn === o.name || !confirm(`${o.name} → ${nn}`)) return;
      b.disabled = true;
      try { const n = await renameSpot(o.name, nn); alert(t("spot_done").replace("{n}", n)); pageAdmin(); } catch (err) { alert(err.message || err); b.disabled = false; }
    }));
  })();
  const base = location.origin + location.pathname;
  const drawInv = async () => {
    const { data: iv } = await sb.from("invites").select("code,uses,max_uses,created_at").order("created_at", { ascending: false }).limit(20);
    $("#inv-box").innerHTML = `<button class="btn small" id="inv-new">${t("invite_new")}</button>${(iv || []).map((i) => `<div class="arow" data-code="${esc(i.code)}"><div><code>${esc(base)}#/join/${esc(i.code)}</code><small class="muted">${i.uses}/${i.max_uses} ${t("uses")}</small></div><div><button class="btn small ghost" data-cp="1">${t("invite_copy")}</button> <button class="btn small danger" data-idel="1">${t("del")}</button></div></div>`).join("")}`;
    $("#inv-new").onclick = async () => {
      const code = Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => "abcdefghjkmnpqrstuvwxyz23456789"[b % 31]).join("");
      const { error } = await sb.from("invites").insert({ code, created_by: user.id, max_uses: 10 });
      if (error) return alert(error.message);
      drawInv();
    };
    $$("#inv-box [data-cp]").forEach((b) => (b.onclick = async () => { const code = b.closest(".arow").dataset.code; try { await navigator.clipboard.writeText(`${base}#/join/${code}`); b.textContent = t("invite_copied"); } catch { prompt("", `${base}#/join/${code}`); } }));
    $$("#inv-box [data-idel]").forEach((b) => (b.onclick = async () => { await sb.from("invites").delete().eq("code", b.closest(".arow").dataset.code); drawInv(); }));
  };
  drawInv();
  const drawCh = async () => {
    const { data: ch } = await sb.from("challenges").select("*").order("ends", { ascending: false }).limit(10);
    $("#ch-box").innerHTML = `<form class="box wide" id="f-ch"><label>${t("ch_title")}<input name="title" required maxlength="80"></label><label>${t("ch_desc")}<textarea name="description" rows="2" maxlength="400"></textarea></label>
      <div class="two"><label>${t("ch_from")}<input type="date" name="starts" required></label><label>${t("ch_to")}<input type="date" name="ends" required></label></div><button class="btn small">${t("challenge_new")}</button></form>
      ${(ch || []).map((c) => `<div class="arow" data-cid="${c.id}"><div><a href="#/challenge/${c.id}"><b>${esc(c.title)}</b></a><small class="muted">${esc(c.starts)} → ${esc(c.ends)}</small></div><div><button class="btn small danger" data-cdel="1">${t("del")}</button></div></div>`).join("")}`;
    $("#f-ch").onsubmit = async (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.target));
      const { error } = await sb.from("challenges").insert({ title: f.title, description: f.description || null, starts: f.starts, ends: f.ends });
      if (error) return alert(error.message);
      drawCh();
    };
    $$("#ch-box [data-cdel]").forEach((b) => (b.onclick = async () => { await sb.from("challenges").delete().eq("id", b.closest(".arow").dataset.cid); drawCh(); }));
  };
  drawCh();
  $$("#adm [data-res]").forEach((b) => (b.onclick = async () => {
    const r = b.closest(".arow");
    if (b.dataset.res === "del") {
      if (!confirm(t("confirm_del"))) return;
      const tbl = { session: "sessions", thread: "forum_threads", comment: "session_comments" }[r.dataset.kind];
      if (tbl) await sb.from(tbl).delete().eq("id", r.dataset.target);
    }
    await sb.from("reports").update({ resolved: true }).eq("id", r.dataset.rid);
    pageAdmin();
  }));
  $("#adm").insertAdjacentHTML("beforeend", `<h3>${t("export")}</h3><div class="row"><button class="btn small ghost" id="ex-m">${t("export_members")}</button> <button class="btn small ghost" id="ex-s">${t("export_sessions")}</button></div>`);
  $("#ex-m").onclick = () => download("speedlog-members.csv", csvOf([["id", "name", "country", "email", "approved", "admin", "joined"], ...rows.map((p) => [p.id, p.display_name, p.country, p.profile_private?.email, p.approved, p.is_admin, p.created_at])]));
  $("#ex-s").onclick = async () => {
    const { data } = await sb.from("sessions").select("id,user_id,session_date,title,location,sport,source,max_peak,max_2s,max_10s,best_hour,best_mile,best_alpha,distance_km,wind_avg,wind_gust,big_day,sail_m2,board,profiles!user_id(display_name)").order("session_date", { ascending: false }).limit(5000);
    download("speedlog-sessions.csv", csvOf([["id", "rider", "date", "title", "location", "sport", "source", "max_peak_kn", "max_2s_kn", "max_10s_kn", "hour_kn", "mile_kn", "alpha_kn", "km", "wind_avg_kn", "gust_kn", "big_day", "sail_m2", "board"], ...(data || []).map((r) => [r.id, r.profiles?.display_name, r.session_date, r.title, r.location, r.sport, r.source, r.max_peak, r.max_2s, r.max_10s, r.best_hour, r.best_mile, r.best_alpha, r.distance_km, r.wind_avg, r.wind_gust, r.big_day, r.sail_m2, r.board])]));
  };
  $$("#adm [data-del]").forEach((b) => (b.onclick = async () => {
    const r = b.closest(".arow");
    if (!confirm(t("confirm_del"))) return;
    const { error: e } = await sb.from(r.dataset.kind).delete().eq("id", r.dataset.id);
    if (e) return alert(e.message);
    pageAdmin();
  }));
  $$("#adm [data-rp]").forEach((b) => (b.onclick = async () => {
    const r = b.closest(".arow"), id = r.dataset.id, nm = r.querySelector("b")?.textContent || "";
    if (!confirm(t("pw_reset") + ": " + nm + "?")) return;
    const al = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789", a = new Uint32Array(10); crypto.getRandomValues(a);
    const tmp = Array.from(a, (x) => al[x % al.length]).join("");
    const { error } = await sb.rpc("admin_reset_password", { p_user: id, p_pass: tmp });
    const box = document.createElement("div"); box.className = "msg " + (error ? "err" : "ok");
    box.innerHTML = error ? esc(error.message) : `${t("pw_temp")} <b>${esc(nm)}</b>: <code style="font-size:1.2em;user-select:all">${tmp}</code><br><small>${t("pw_temp_hint")}</small>`;
    r.after(box);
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
  app.innerHTML = `<h2>${t("info_title")}</h2><div class="card">${t("info_body").map((p) => `<p>${esc(p)}</p>`).join("")}</div>
    <h3>${t("info_rules_h")}</h3><div class="card"><ul>${t("info_rules").map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
    <h3>${t("info_watch_h")}</h3><div class="card"><ul>${t("info_watch").map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>`;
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
  if (me && me.must_change && page !== "password") { location.hash = "#/password"; return; }
  try {
    if (!page) await pageHome();
    else if (page === "rankings") await pageRankings();
    else if (page === "session") await pageSession(arg);
    else if (page === "photos") await pagePhotos(arg);
    else if (page === "edit") await pageEditSession(arg);
    else if (page === "user") await pageUser(arg);
    else if (page === "login") pageLogin();
    else if (page === "password") pagePassword();
    else if (page === "upload") pageUpload(arg);
    else if (page === "riders") await pageRiders();
    else if (page === "forum") await pageForum();
    else if (page === "thread") await pageThread(arg);
    else if (page === "editprofile") await pageEditProfile();
    else if (page === "teams") await pageTeams();
    else if (page === "team") await pageTeam(arg);
    else if (page === "challenges") await pageChallenges();
    else if (page === "challenge") await pageChallenge(arg);
    else if (page === "record") pageRecord();
    else if (page === "join") { try { localStorage.setItem("invite", arg || ""); } catch {} location.hash = "#/login"; return; }
    else if (page === "spots") await pageSpots();
    else if (page === "spot") await pageSpot(decodeURIComponent(arg || ""));
    else if (page === "compare") await pageCompare(arg, (location.hash.split("/")[3] || ""));
    else if (page === "admin") await pageAdmin();
    else if (page === "info") pageInfo();
    else app.innerHTML = `<p>${t("not_found")}</p>`;
  } catch (e) {
    app.innerHTML = `<div class="msg err">${esc(e.message || e)}</div>`;
  }
  reveal();
  window.scrollTo(0, 0);
  try { window.goatcounter?.count?.({ path: location.hash || "#/" }); } catch {}
}

window.addEventListener("hashchange", route);
{
  const { data } = await sb.auth.getSession();
  user = data.session?.user ?? null;
  await loadMe();
  // NOTE: never await other Supabase calls directly inside this callback (it deadlocks sign-in) -> defer with setTimeout
  sb.auth.onAuthStateChange((_e, session) => {
    const changed = (session?.user?.id ?? null) !== (user?.id ?? null);
    user = session?.user ?? null;
    if (changed) setTimeout(async () => { try { await loadMe(); } catch (e) { console.error(e); } route(); }, 0);
  });
}
document.documentElement.lang = lang;
if (CFG.GOATCOUNTER) {
  window.goatcounter = { no_onload: true };
  const sc = document.createElement("script");
  sc.async = true; sc.src = "https://gc.zgo.at/count.js";
  sc.dataset.goatcounter = `https://${CFG.GOATCOUNTER}.goatcounter.com/count`;
  document.head.appendChild(sc);
}
route();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
