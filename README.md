# Ratnasāgara — BDRC Landing

Landing page for the Buddhist Digital Resource Center, built from the design mockups
in [`mockups/`](mockups/).

## Stack

- [Vite](https://vite.dev/) + React 19 + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`)
- Package manager: **yarn**

## Getting started

```bash
yarn install
yarn dev      # dev server
yarn build    # type-check + production build
yarn preview  # preview the build
```

## Sharing the site root with the BUDA library app

The library app ([`public-digital-library`](../public-digital-library), React 17 +
CRA) is served from the **same root** as this landing page, with no prefix — its
permalinks keep the URLs they always had:

```
/show/bdr:MW12827        /tradition/pali        /search        /osearch/search
```

No URL was rewritten, no redirect was added for them. The two codebases stay
separate; only the URL space is shared, and the split is declared in one file:

**[`landing-namespace.json`](landing-namespace.json)** lists what this landing owns
— its routes, `/assets/`, `/version.json`, and its own font files. Everything else
belongs to BUDA, whose `index.html` answers as the fallback. That is what keeps
unknown paths (any BUDA route, present or future) working without listing them.

> Adding a route to [`src/App.tsx`](src/App.tsx) means adding it to
> `landing-namespace.json` too, or the server will hand that path to BUDA.

Both [`scripts/build-serve-root.mjs`](scripts/build-serve-root.mjs) (deploy) and
[`vite.config.ts`](vite.config.ts) (dev proxy) read that file, so the two
environments cannot drift apart.

### Which app owns what

| | landing | BUDA |
|---|---|---|
| routes | `/`, `/getting-started`, `/getting-started/*`, `/reading`, `/exhibition`, `/exhibition/*`, `/publications`, `/tools` | everything else, incl. `/show/:IRI`, `/tradition/*`, `/search`, `/user`, `/login` |
| home | `/` | `/buda` — the landing owns `/`, so BUDA's home moved there (`src/routes.js`) |
| assets | `/assets/**`, `/version.json`, `/fonts/ogg-*` | `/static/`, `/icons/`, `/images/`, `/scripts/`, `/tbrc/`, `/tradi/`, `/buda-user-guide/`, `/fonts/Noto*`, ~76 root files (`/config_v2.json`, `/meta.json`, `/library-hero.jpg`, …) |

`fonts/` is the one directory both apps claim; the deploy script merges it file by
file, this app winning on same-name collisions.

### Dev

```bash
cd ../public-digital-library && npx serve -s build -l 3000   # or: yarn start
yarn dev
```

Anything outside the landing's namespace is forwarded to that port by the
`buda-dev-proxy` plugin in [`vite.config.ts`](vite.config.ts) — override the target
with `BUDA_DEV_TARGET`. A plain `server.proxy` entry cannot express this: the split
is "everything except this list", not a path prefix. The middleware is registered
in `configureServer`'s body so it runs *before* Vite's static and SPA-fallback
middlewares, which would otherwise answer `/show/…` with this app's `index.html`.

`optimizeDeps.entries` is pinned to `index.html` for a related reason: the
dependency scanner crawls every `*.html` under the project, which now includes
`serve-root/` (symlinks into BUDA's build) and `mockups/`, and then fails on
imports that only resolve inside those apps.

### Deploy

`yarn build` builds this app and then merges both into `serve-root/` — symlinks
only, ~120 KB, nothing copied:

```bash
yarn build
yarn serve                     # = serve serve-root
BUDA_BUILD=/srv/public-digital-library/build SERVE_ROOT=/srv/www yarn build
```

Because it only links top-level names, rebuilding either app is picked up with no
re-run — with one exception: `index.html` embeds both apps' asset tags, so re-run
the script (or `yarn build`) after rebuilding BUDA.

On the dev server (`buda4`), nginx serves a single directory,
`public-digital-library/prod`, so that is where the merged tree goes:

```bash
cd /usr/local/pdl-dev/public-digital-library && nvm use 14 && yarn build
cd ../living-library
BUDA_BUILD=../public-digital-library/build \
  SERVE_ROOT=/usr/local/pdl-dev/public-digital-library/prod yarn build
```

Mind the order: BUDA's own `postbuild` republishes `build/` into `prod/`, which
would otherwise leave BUDA alone there — the merge script must run **after** it,
and it replaces `prod/` (deleting whatever it was, symlink included).

Three things in that script are not obvious, and each cost a debugging round:

- **`index.html` is a dispatcher.** A server may only offer one SPA fallback for
  paths that are not files — the dev server's nginx does, and its vhost is not
  ours to change — so a single document has to serve both apps. It embeds both
  `index.html` files as strings and `document.write`s the one the path calls for.
  The apps' own documents stay available as `_landing.html` and `_buda.html` for
  servers that *can* route the fallback per path.
  Keeping one app's markup as the static skeleton does **not** work:
  `document.open()` clears the document, but the rest of the original markup stays
  in the parser's input stream, so that app's bundle loads on top of the one just
  written and both mount into the same `#root`. Symptom: the right `<title>`, the
  wrong page.
  Consequence to keep in mind: do not cache `index.html` aggressively — it changes
  with every build, since it carries both apps' hashed asset tags.
- **A self-destroying `service-worker.js` is written** at that URL. BUDA's CRA
  build registers a worker whose navigation route answers *every* navigation with
  the cached `index.html` — this app's, on a shared root — so `/show/…` would never
  reach BUDA. The app now calls `unregister()`, but visitors who already have the
  old worker are served the old app from cache and would never run that code; the
  browser's update check for `/service-worker.js` is the only reliable hook, and it
  requires valid JS (HTML or a 404 leaves the old worker in place). Keep serving it
  as long as old clients may still appear.

### Server config (nginx)

Both variants below are **untested against a real nginx** — paths are
placeholders and TLS is omitted.

nginx can serve the two builds straight from where they are, with no merge step
and no extra process. Prefer this when nginx is already serving BUDA:

```nginx
root /srv/landing;                 # this app's dist/

location = / { }                   # index.html — the landing

# The landing's routes, mirroring landing-namespace.json.
location ~ ^/(reading|exhibition(/(pali|skilling))?)$ {
    try_files /index.html =404;
}

# Everything else: a file of this app if there is one, otherwise BUDA.
location / {
    try_files $uri @buda;
}

location @buda {
    root /srv/buda/prod;           # BUDA's build
    try_files $uri /index.html;    # its index is the fallback for BUDA routes
}
```

Checking this app's root first is what resolves the `fonts/` collision on its own:
`/fonts/ogg-*` is found here, `/fonts/Noto*` falls through to BUDA. It is also why
`public/service-worker.js` matters — it must win over BUDA's own worker file.

If instead you serve the merged `serve-root/` (as `npx serve` does), the fallback
is BUDA's index published as `_buda.html`:

```nginx
root /srv/www;                     # the serve-root/ produced by the build
location = / { }
location ~ ^/(reading|exhibition(/(pali|skilling))?)$ { try_files /index.html =404; }
location / { try_files $uri /_buda.html; }
```

### Reverting to a `/buda/` sub-path

The prefix machinery in BUDA is still in place and idle. Set `homepage` in its
`package.json` back to `/buda` and rebuild: its bundles, router `basename`,
react-clear-cache `basePath`, `src/lib/appPath.js` and the `prefix-public-paths`
post-build pass all follow that one value.

## Translations

Languages: `en` (source), `bo`, `zh` — i18next, set up in
[`src/i18n/config.ts`](src/i18n/config.ts).

- `src/i18n/locales/<lang>.json` — the landing page and the shared UI (header,
  footer…), bundled.
- `src/i18n/locales/<namespace>/<lang>.json` — long-form pages, one namespace per
  page set (`gettingStarted`, `exhibition`), fetched on first visit. A missing string falls back
  to English, so a page can be translated piece by piece.

Translators work in a spreadsheet, not in the JSON:

```bash
yarn i18n:export                  # → translations.csv (all namespaces)
yarn i18n:export gettingStarted   # one namespace only
yarn i18n:import translations.csv # back into the JSON files
```

The sheet has one row per string (`key | en | bo | bo status | zh | zh status`).
Status, tracked in `src/i18n/locales/sources.json`:

- `missing` — not translated yet;
- `auto` — machine translation, not reviewed yet (imported with
  `yarn i18n:import --auto file.csv`);
- `update` — the English changed since this was translated;
- empty — done.

A reviewer accepts a cell by correcting its text, or by clearing its status (or
writing `ok`) when it is fine as it is. A row left untouched keeps its status, so
re-importing a sheet nobody worked on changes nothing. Markup stays in the
sentence as named tags — `<strong>…</strong>`, `<guide>…</guide>` — and the import
refuses a cell whose tags or `{{placeholders}}` do not match the English.

Long-form content is built from `t`: the page builders in
[`src/gettingStarted/pages.tsx`](src/gettingStarted/pages.tsx) and
[`src/exhibition/content.tsx`](src/exhibition/content.tsx). New text goes into the
English JSON, never inline. What stays in code on purpose: URLs, shelfmarks,
record-number prefixes, Roman numerals, and transliterated or native-script titles.

## Fonts

The page uses three typefaces, matching the mockup:

- **Hanken Grotesk** (body) — loaded from Google Fonts
- **Material Symbols Outlined** (icons) — loaded from Google Fonts
- **Ogg** (serif headings, default) — self-hosted from [`public/fonts/`](public/fonts/)

> **⚠️ Ogg licensing note**
> Ogg (Ogg Roman) is a **commercial typeface by Sharp Type** (© Lucas Sharp).
> The font file was extracted from the original standalone mockup and is committed
> here for development convenience only. Before shipping to production / any public
> deployment, confirm we hold a valid web license for Ogg, or switch the serif font
> to a licensed / open alternative (see below). The `--font-serif` token in
> `src/index.css` falls back to Georgia if the file is removed.

### Trying other serif fonts (`?font=`)

The heading serif can be swapped at runtime with the `?font=` URL param
(handled in [`src/lib/serifFont.ts`](src/lib/serifFont.ts)):

- Presets: `?font=ogg` (default), `?font=prata`, `?font=playfair`, `?font=newsreader`
- Any Google Fonts family, loaded on the fly: `?font=Cormorant+Garamond`
- A full Google Fonts URL (host restricted to `fonts.googleapis.com`):
  `?font=https://fonts.googleapis.com/css2?family=Lora:wght@400..700`

This is meant for previewing/choosing a font; the default stays Ogg.
