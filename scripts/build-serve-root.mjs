#!/usr/bin/env node
/*
 * Merges this landing page and the BUDA library app (public-digital-library)
 * into one directory served at a single root, so that BUDA's permalinks keep
 * their historical URLs — /show/bdr:MW12827, /tradition/…, /search — with no
 * /buda/ prefix and no URL rewriting anywhere.
 *
 * Who owns what: landing-namespace.json lists the landing's routes and assets;
 * everything else is BUDA's, and BUDA's index.html (published here as
 * _buda.html) is the fallback for unknown paths.
 *
 * Only symlinks are created — nothing is copied, so a rebuild of either app is
 * picked up without re-running this script, as long as top-level names are
 * unchanged (hashed files live inside static/ and assets/).
 *
 *   node scripts/build-serve-root.mjs
 *   BUDA_BUILD=/srv/public-digital-library/build SERVE_ROOT=/srv/www node scripts/build-serve-root.mjs
 */
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, symlinkSync, existsSync, statSync } from "fs"
import { join, resolve, relative, dirname } from "path"
import { fileURLToPath } from "url"

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const LANDING_DIST = resolve(ROOT, process.env.LANDING_DIST ?? "dist")
const BUDA_BUILD = resolve(ROOT, process.env.BUDA_BUILD ?? "../public-digital-library/build")
const SERVE_ROOT = resolve(ROOT, process.env.SERVE_ROOT ?? "serve-root")

const ns = JSON.parse(readFileSync(join(ROOT, "landing-namespace.json"), "utf8"))

// BUDA's index.html cannot sit at /index.html — the landing's does — so it is
// published under a name the landing will never use.
const BUDA_FALLBACK = "_buda.html"

// BUDA's own worker is not shipped: scoped at "/" it would answer every
// navigation with the cached index.html — the landing's. A self-destroying
// worker is written at the same URL instead (see KILL_SWITCH_WORKER).
const BUDA_SKIP = new Set(["index.html", "service-worker.js", "fonts"])
const isPrecacheManifest = (name) => name.startsWith("precache-manifest.")

/*
 * Visitors who already installed BUDA's worker are stuck with it: it serves the
 * app from cache, so the app code that now calls unregister() may never run. The
 * browser does re-fetch /service-worker.js to check for updates, and that is the
 * only reliable hook — but it must return valid JS, or the update fails and the
 * old worker survives. This one unregisters itself, drops the caches and reloads
 * open tabs. Keep serving it for as long as old clients may still show up.
 */
const KILL_SWITCH_WORKER = `/* Retires the service worker this app used to install. */
self.addEventListener("install", () => self.skipWaiting())
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await self.registration.unregister()
      const keys = await caches.keys()
      await Promise.all(keys.map((key) => caches.delete(key)))
      const clients = await self.clients.matchAll({ type: "window" })
      for (const client of clients) client.navigate(client.url)
    })(),
  )
})
`

// fonts/ exists in both (Ogg here, Noto* in BUDA) — merged file by file below.
const LANDING_SKIP = new Set(["fonts", "serve.json", "buda"])

for (const [label, dir] of [["landing dist", LANDING_DIST], ["BUDA build", BUDA_BUILD]]) {
  if (!existsSync(dir)) {
    console.error(`build-serve-root: ${label} not found at ${dir}`)
    process.exit(1)
  }
}

rmSync(SERVE_ROOT, { recursive: true, force: true })
mkdirSync(SERVE_ROOT, { recursive: true })

/** Relative symlink, so the tree stays valid if the whole layout moves. */
function link(target, linkName) {
  const linkPath = join(SERVE_ROOT, linkName)
  symlinkSync(relative(dirname(linkPath), target), linkPath)
}

let budaCount = 0
for (const entry of readdirSync(BUDA_BUILD)) {
  if (BUDA_SKIP.has(entry) || isPrecacheManifest(entry)) continue
  link(join(BUDA_BUILD, entry), entry)
  budaCount++
}
link(join(BUDA_BUILD, "index.html"), BUDA_FALLBACK)

const conflicts = []
let landingCount = 0
for (const entry of readdirSync(LANDING_DIST)) {
  if (LANDING_SKIP.has(entry)) continue
  if (existsSync(join(SERVE_ROOT, entry))) {
    // The landing wins: it owns the root document and its own assets.
    rmSync(join(SERVE_ROOT, entry))
    conflicts.push(entry)
  }
  link(join(LANDING_DIST, entry), entry)
  landingCount++
}

// fonts/: a real directory holding links to both apps' files.
const fontsDir = join(SERVE_ROOT, "fonts")
mkdirSync(fontsDir)
let fontCount = 0
for (const [dir, owner] of [
  [join(BUDA_BUILD, "fonts"), "buda"],
  [join(LANDING_DIST, "fonts"), "landing"],
]) {
  if (!existsSync(dir)) continue
  for (const file of readdirSync(dir)) {
    const linkPath = join(fontsDir, file)
    if (existsSync(linkPath)) {
      if (owner === "landing") rmSync(linkPath)
      else continue
    }
    symlinkSync(relative(fontsDir, join(dir, file)), linkPath)
    fontCount++
  }
}

/*
 * serve-handler applies rewrites cumulatively: after a rule matches it re-runs
 * the remaining rules on the result. A plain "**" catch-all would therefore take
 * /reading -> /index.html -> /_buda.html and undo itself, hence the
 * "/!(index.html|_buda.html)" exclusions. The two variants cover single- and
 * multi-segment paths, which one glob cannot do.
 */
const NOT_AN_INDEX = "!(index.html|_buda.html)"
const serveConfig = {
  symlinks: true,
  directoryListing: false,
  rewrites: [
    { source: "/", destination: "/index.html" },
    ...ns.routes.map((route) => ({ source: route, destination: "/index.html" })),
    { source: `/${NOT_AN_INDEX}**`, destination: `/${BUDA_FALLBACK}` },
    { source: `/${NOT_AN_INDEX}/**`, destination: `/${BUDA_FALLBACK}` },
  ],
}
writeFileSync(join(SERVE_ROOT, "serve.json"), JSON.stringify(serveConfig, null, 2) + "\n")
writeFileSync(join(SERVE_ROOT, "service-worker.js"), KILL_SWITCH_WORKER)

console.log(`build-serve-root: ${SERVE_ROOT}`)
console.log(`  BUDA    ${budaCount} entries + ${BUDA_FALLBACK} (fallback for unlisted paths)`)
console.log(`  landing ${landingCount} entries, routes: ${ns.routes.join(" ") || "(none)"}`)
console.log(`  fonts   ${fontCount} files merged`)
console.log(`  worker  service-worker.js written as a self-destroying stub`)
if (conflicts.length) console.log(`  landing won over BUDA for: ${conflicts.join(", ")}`)
const stats = statSync(join(SERVE_ROOT, BUDA_FALLBACK))
if (!stats.isFile()) console.error("  WARNING: BUDA fallback does not resolve to a file")
