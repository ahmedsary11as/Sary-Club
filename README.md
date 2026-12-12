# SARY'S CLUB — site + player portal + admin panel

Static site (no build step, no server). Everything is rendered in the browser from one
content file, and the admin panel edits that file.

## Files

```
index.html          home
programs.html       the four delivery modes, steps, levels, FAQ
packages.html       packages, add-ons, payment/absence FAQ
evaluation.html     the 4 axes x 20 criteria, scale, what the report contains
templates.html      4-week programme templates per level, evaluation sheets, video library
login.html          player sign-in (code + password)
portal.html         the player's own page (redirects to login.html without a session)
contact.html        booking form (opens WhatsApp), place, hours, FAQ
admin.html          coach/admin panel (content + players + publish)
404.html

assets/css/style.css
assets/js/content.js     <- all copy, prices, packages, criteria, templates, videos (AR + EN)
assets/js/site.js        core renderer: header, footer, home, radar, score maths
assets/js/pages.js       page renderers + boot + forms
assets/js/player.js      player sign-in (SHA-256 of code+password -> file name)
assets/js/editor.js      generic JSON -> form engine used by the admin panel
assets/js/admin.js       admin panel: password gate, content editor, player CRUD, GitHub publish
assets/data/players/     one JSON file per player, file name = SHA-256("CODE:password")
assets/logo-mark.svg     AS monogram, redrawn as vector
assets/favicon.svg
assets/fonts/michroma.woff2  extended display face (OFL) for the Latin wordmark/numbers
assets/img/*.jpg         video thumbnails
```

## How content works

`assets/js/content.js` sets `window.SC`. Every user-visible string is either a plain
string or `{ar, en}`. Language is a `data-lang` on `<html>` plus a toggle that stores the
choice in `localStorage` and reloads.

Nothing else needs editing to change the site: copy, prices, packages, evaluation
criteria, programme templates, videos, the demo player and the footer all live there.

## Admin panel (`admin.html`)

1. Password gate. The password is stored as a SHA-256 hash in `content.js` under
   `admin.passHash`. Default password: `SaryAdmin2026` (change it in Settings).
2. **Content** tab: pick a section (brand, contact, home, programmes, packages,
   evaluation, templates, videos, portal, login, contact page, form, UI strings, nav,
   footer) and edit fields. `Save draft` -> `Preview` -> `Publish content`.
3. **Players** tab: lists the player files in the repo, opens one for editing (identity,
   every score, notes, plan, sessions), saves it back. `+ New player` takes a code and a
   password and creates the hashed file.
4. **Settings**: GitHub token, owner/repo/branch, admin password.

Publishing and player editing need a GitHub fine-grained token with
**Contents: Read and write** on this repository. The token is kept in the browser's
`localStorage` and only ever sent to `api.github.com`. Without a token the panel can
still edit and download `content.js`, but it cannot read or write player files.

## Player sign-in

`login.html` -> `SC_PLAYER.login(code, password)` -> `SHA-256("CODE:password")` (hex) ->
`GET assets/data/players/<hash>.json`. Wrong credentials mean no file, so there is no
password stored anywhere and no directory of players to enumerate. The session lives in
`sessionStorage` and dies with the tab.

### Honest limits of the static setup

- GitHub Pages serves files; it cannot check a password. The admin gate is a UI lock,
  not server-side authentication: anyone who reads the site's JavaScript can see the
  hash and the content file.
- Player data is protected by an unguessable file name derived from code + password.
  Someone who knows a player's code could in principle script guesses against the
  password. Use long passwords, or move players to a server.
- Real privacy (server-side auth, audit log, no brute force, per-request permissions)
  needs the Express + SQLite app, not GitHub Pages.

## Local preview

```
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. Use `localhost` (not `file://`): player sign-in needs
`crypto.subtle`, which browsers only expose in a secure context.

## Deploy

Upload the folder contents through the GitHub web UI (Add file -> Upload files), commit,
and Pages rebuilds from `main` / `/root`. See `DEPLOY-AR.md` for the click path.
