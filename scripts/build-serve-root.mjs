#!/usr/bin/env node
/*
 * Merges this landing page and the BUDA library app (public-digital-library)
 * into one directory served at a single root, so that BUDA's permalinks keep
 * their historical URLs — /show/bdr:MW12827, /tradition/…, /search — with no
 * /buda/ prefix and no URL rewriting anywhere.
 *
 * Who owns what: landing-namespace.json lists the landing's routes and assets;
 * everything else is BUDA's.
 *
 * The generated index.html is a dispatcher, because the server may only offer a
 * single SPA fallback (the dev server's nginx does: try_files … /index.html, and
 * its vhost is not ours to change). It ships this app's markup as-is — so "/"
 * costs nothing extra — plus one inline script that swaps in BUDA's document
 * when the path is not one of the landing's. The swap happens before the parser
 * reaches this app's bundles, so nothing of it is fetched on BUDA pages.
 * _buda.html holds the same document for servers that *can* point their fallback
 * at it directly (see README).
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
// navigation with the cached index.html — the landing's. This app ships a
// self-destroying worker at that URL instead (public/service-worker.js, which
// the nginx setup also relies on); it is linked from the landing side below.
const BUDA_SKIP = new Set(["index.html", "service-worker.js", "fonts"])
const isPrecacheManifest = (name) => name.startsWith("precache-manifest.")

// fonts/ exists in both (Ogg here, Noto* in BUDA) — merged file by file below.
// index.html is not linked either: the dispatcher is generated from it.
const LANDING_SKIP = new Set(["fonts", "serve.json", "buda", "index.html"])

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
 * The dispatcher holds *both* documents as strings and writes the one the path
 * calls for. Keeping either app's markup as the static skeleton does not work:
 * document.open() clears the document but the rest of the original markup stays
 * in the parser's input stream, so that app's bundle would load on top of the
 * one just written — both apps mounting into the same #root.
 *
 * document.write is what makes the swap clean: the scripts written in run like
 * parser-inserted ones, in order. Injecting nodes by hand instead would need
 * async=false juggling to keep BUDA's three chunks in order.
 *
 * Both literals are escaped twice over: "</script>" would close the inline
 * script early, and non-ASCII is written as \uXXXX so the file needs no charset
 * declaration of its own.
 */
const asLiteral = (html) =>
  JSON.stringify(html)
    .replace(/<\/script/gi, "<\\/script")
    .replace(/[-￿]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"))

const landingIndex = readFileSync(join(LANDING_DIST, "index.html"), "utf8")
const budaIndex = readFileSync(join(BUDA_BUILD, "index.html"), "utf8")

const dispatcher = `<!doctype html>
<html>
<head><meta charset="utf-8"></head>
<body>
<script>
/* Generated by scripts/build-serve-root.mjs — do not edit.
   Serves the landing page on its own paths, the BUDA library app on all others. */
(function () {
  var LANDING_PATHS = ${JSON.stringify(["/", ...ns.routes])};
  var LANDING_PREFIXES = ${JSON.stringify(ns.routePrefixes ?? [])};
  var path = location.pathname.replace(/\\/+$/, "") || "/";
  var isLanding = LANDING_PATHS.indexOf(path) !== -1 || LANDING_PREFIXES.some(function (p) { return path.indexOf(p) === 0 });
  var doc = isLanding ? ${asLiteral(landingIndex)} : ${asLiteral(budaIndex)};
  document.open();
  document.write(doc);
  document.close();
})();
</script>
</body>
</html>
`
writeFileSync(join(SERVE_ROOT, "index.html"), dispatcher)
// The same documents as files, for servers that can pick the fallback per path.
writeFileSync(join(SERVE_ROOT, "_landing.html"), landingIndex)

// Mirrors the dev server's nginx: one fallback for everything that is not a
// file, which is exactly what the dispatcher is there to handle.
const serveConfig = {
  symlinks: true,
  directoryListing: false,
  rewrites: [{ source: "**", destination: "/index.html" }],
}
writeFileSync(join(SERVE_ROOT, "serve.json"), JSON.stringify(serveConfig, null, 2) + "\n")

if (!existsSync(join(SERVE_ROOT, "service-worker.js"))) {
  console.error("build-serve-root: WARNING no service-worker.js — BUDA's own worker would hijack navigations")
}

console.log(`build-serve-root: ${SERVE_ROOT}`)
console.log(`  BUDA    ${budaCount} entries + ${BUDA_FALLBACK} (same document as the dispatcher swaps in)`)
console.log(`  landing ${landingCount} entries, routes: ${ns.routes.join(" ") || "(none)"}`)
console.log(`  index   dispatcher: landing markup, swaps to BUDA outside ${["/", ...ns.routes].length} paths + ${(ns.routePrefixes ?? []).length} prefixes`)
console.log(`  fonts   ${fontCount} files merged`)
console.log(`  worker  service-worker.js from this app (self-destroying stub)`)
if (conflicts.length) console.log(`  landing won over BUDA for: ${conflicts.join(", ")}`)
const stats = statSync(join(SERVE_ROOT, BUDA_FALLBACK))
if (!stats.isFile()) console.error("  WARNING: BUDA fallback does not resolve to a file")
