# SpeedLog – GPS speed tracking for windsurfers

Statický web (HTML + JS) + Supabase (databáze a přihlášení). Celé zdarma, bez platební karty.
Hosting: GitHub Pages v **samostatném novém repozitáři** (tvůj stávající web se nijak nemění).

## 1) Supabase (databáze + přihlášení) – 5 minut

1. Zaregistruj se na https://supabase.com (stačí e-mail nebo GitHub, karta se nechce).
2. **New project** → zvol region **Frankfurt (eu-central-1)**, vymysli heslo k databázi.
3. Otevři **SQL Editor** → vlož celý obsah `supabase/schema.sql` → **Run**.
4. **Project Settings → API**: zkopíruj *Project URL* a *anon public key* a vlož je do `js/config.js`.
5. (Volitelně pro testování) **Authentication → Providers → Email**: vypni "Confirm email", ať se můžeš hned přihlásit.
6. **Authentication → URL Configuration**: do *Site URL* dej adresu svého webu z kroku 2 níže.

> Anon key je veřejný z principu, data chrání pravidla Row Level Security ze `schema.sql`.

## 2) GitHub Pages (hosting) – samostatný repozitář

1. Na GitHubu: **New repository** → např. `speedlog` → **Public** (GitHub Pages zdarma vyžaduje veřejný repozitář).
2. Nahraj do něj obsah této složky (**Add file → Upload files**, přetáhni všechno včetně složek `js`, `css`, `supabase`).
3. **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, složka `/ (root)` → Save.
4. Za minutu běží na `https://TVUJ-UCET.github.io/speedlog/`.

Tvůj původní web zůstane nedotčený, protože je v jiném repozitáři. Chceš-li pryč od adresy `github.io`, můžeš později přidat vlastní doménu.

## 3) Důležité upozornění: free Supabase se po týdnu nečinnosti pozastaví

Data zůstanou, projekt se jednoduše znovu spustí tlačítkem v dashboardu. Při pravidelném provozu to nehrozí.

## Co web umí

- Registrace a přihlášení (e-mail + heslo)
- Nahrání GPX session; analýza běží v prohlížeči: nejlepší 2 s, 10 s, 1 hodina, námořní míle, Alpha 500 (aproximace) a vzdálenost
- Žebříčky: kategorie × období (rok / měsíc / vše) × sport × země; nejlepší session každého surfaře
- Detail session s mapou trasy (barva podle rychlosti) a grafem
- Profily s osobními rekordy, čeština/angličtina

## Další kroky (nápady)

- Import FIT souborů (Garmin/Coros), události (eventy), novinky, odznaky
- Skutečný Alpha 500 s gybe-detekcí, porovnání s přesnými Doppler rychlostmi

## Deploy (GitHub Pages)

Repozitář: `surfspeed` → web poběží na `https://<owner>.github.io/surfspeed/`.

1. Nahraj všechny soubory do kořene repozitáře (včetně `.nojekyll`, `404.html`, složek `js`, `css`, `supabase`).
2. **Settings → Pages** → *Deploy from a branch* → `main` → `/ (root)`.
3. Dokud je `js/config.js` s placeholdery, web běží v **DEMO režimu** (žlutý pruh, ukázková data).
4. Po vyplnění `config.js` (Supabase URL + anon/publishable klíč) se demo vypne samo.
5. V Supabase nastav **Authentication → URL Configuration → Site URL** na adresu webu.
6. Volitelně: secrets `SUPABASE_URL` a `SUPABASE_ANON_KEY` pro workflow `keepalive.yml` (zabrání pozastavení free projektu).
