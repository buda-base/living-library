#!/usr/bin/env node
/**
 * buda-links-map.mjs — map of the links leaving the landing for the BUDA app.
 *
 * The landing and BUDA share one origin (see landing-namespace.json): every link
 * that is not one of the landing's own routes lands in the app, most often on a
 * filtered result page. This map shows which section sends the visitor to which
 * family of destination — the starting point for deciding where a relay page is
 * worth writing.
 *
 *   node scripts/buda-links-map.mjs [--out file.html] [--ui-lang fr|en] [--open]
 *   node scripts/buda-links-map.mjs --draft [--reanchor] → draft + anchors
 *   node scripts/buda-links-map.mjs --doc-base <url>     → switch to the real doc
 *   node scripts/buda-links-map.mjs --anchors doc.html|doc.md → anchors from Docs
 *
 * Links are re-read from src/ on every run: nothing is frozen in this file.
 */

import { readFileSync, writeFileSync, readdirSync } from "node:fs"
import { join, resolve, relative, basename } from "node:path"
import { fileURLToPath } from "node:url"
import { execFileSync } from "node:child_process"

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..")
// The landing and BUDA share one origin, so a single host serves both: the left
// column (landing sections) and the right one (BUDA routes) point at the same
// place. Use --host to target production or another server.
const DEFAULT_HOST = "https://library-dev.bdrc.io"
const SRC = join(ROOT, "src")

// --- 1. Extraction ---------------------------------------------------------

// Routes the landing owns: they are not outgoing links.
const OWN = new Set(
  JSON.parse(readFileSync(join(ROOT, "landing-namespace.json"), "utf8")).routes,
)
const LINK_RE = /"(\/(?:osearch|tradition|buda|show|collection|search)[^"]*)"/g
const I18N_KEY_RE = /\b(?:key|titleKey|labelKey|i18nKey)\s*:\s*"([^"]+)"/
/**
 * The i18n key of the enclosing object. We never leave that object: upwards we
 * stop at its opening brace or at the end of the previous object, downwards at
 * its closing one. Otherwise a lone `const X = "/buda"` would borrow the key of
 * the card that follows it.
 */
function nearbyKey(lines, at) {
  const onLine = I18N_KEY_RE.exec(lines[at])
  if (onLine) return onLine[1]
  for (let i = at - 1; i >= 0; i--) {            // upwards, within the object
    const m = I18N_KEY_RE.exec(lines[i])
    if (m) return m[1]
    if (/[}\]]/.test(lines[i])
      || /^\s*(const|let|var|export|function|import)\b/.test(lines[i])) break
    if (/\{\s*$/.test(lines[i])) break
  }
  for (let i = at + 1; i < lines.length; i++) {  // then downwards
    const m = I18N_KEY_RE.exec(lines[i])
    if (m) return m[1]
    if (/[}\]]/.test(lines[i]) || /[{[]\s*$/.test(lines[i])) break
  }
  return null
}

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name))
      : /\.tsx?$/.test(e.name) ? [join(dir, e.name)] : [],
  )
}

/**
 * Parse a link into a kind and its parameters, with no natural language at all.
 * describe() below turns that into words, so --ui-lang also translates facet
 * descriptions and family names.
 */
function classify(href) {
  const [path, query = ""] = href.split("?")
  const q = decodeURIComponent(query).replace(/%5B0%5D|\[0\]/g, "")
  const facet = (name) => new RegExp(`${name}=([^&]+)`).exec(q)?.[1]

  if (path.startsWith("/tradition/")) {
    return { kind: "tradition", params: {
      tradition: path.split("/")[2],
      newest: facet("sortBy")?.includes("firstScanSyncDate") || false,
      language: facet("language")?.replace("Lang", "") || null,
    } }
  }
  if (path.startsWith("/osearch/associated/")) {
    return { kind: "associated", params: { work: path.split("/")[3] } }
  }
  if (path.startsWith("/osearch/search")) {
    if (!q) return { kind: "free", params: {} }
    return { kind: "faceted", params: {
      type: facet("type") || null,
      printMethod: facet("printMethod")?.replace("PrintMethod_", "") || null,
      tradition: facet("associatedTradition")?.replace("Tradition", "") || null,
      collection: facet("inCollection") || null,
      etext: facet("etext_access") || null,
      raw: q,
    } }
  }
  if (path.startsWith("/buda")) {
    return { kind: "home", params: {
      anchor: href.includes("#") ? href.split("#")[1] : null,
    } }
  }
  return { kind: "other", params: { path } }
}

// Vocabulary: one entry per language, no hardcoded string inside classify().
const WORDS = {
  fr: {
    families: {
      faceted: "Recherche à facettes", tradition: "Parcours par tradition",
      home: "Accueil BUDA", associated: "Œuvre associée",
      free: "Recherche libre", other: "Autre route BUDA",
    },
    types: { Person: "personnes", Place: "lieux", Topic: "sujets",
      Collection: "collections", Instance: "éditions", Work: "œuvres" },
    prints: { Manuscript: "manuscrits", Woodblock: "xylographies",
      Print_Relief: "impressions en relief", Print: "imprimés",
      Facsimile: "fac-similés" },
    traditions: { bo: "tibétaine", pi: "pali", sa: "sanskrite", zh: "chinoise" },
    tradition: (t) => `tradition ${t}`, newest: "nouveautés d'abord",
    language: (l) => `langue ${l}`, collection: (c) => `collection ${c}`,
    etext: (n) => `accès etext ${n}`, work: (w) => `œuvre ${w}`,
    anchor: (a) => `ancre #${a}`, homePage: "page d'accueil",
    noFilter: "aucun filtre",
  },
  en: {
    families: {
      faceted: "Faceted search", tradition: "Tradition browse",
      home: "BUDA home", associated: "Associated work",
      free: "Open search", other: "Other BUDA route",
    },
    types: { Person: "persons", Place: "places", Topic: "topics",
      Collection: "collections", Instance: "instances", Work: "works" },
    prints: { Manuscript: "manuscripts", Woodblock: "woodblock prints",
      Print_Relief: "relief prints", Print: "prints", Facsimile: "facsimiles" },
    traditions: { bo: "Tibetan", pi: "Pali", sa: "Sanskrit", zh: "Chinese" },
    tradition: (t) => `${t} tradition`, newest: "newest first",
    language: (l) => `language ${l}`, collection: (c) => `collection ${c}`,
    etext: (n) => `etext access ${n}`, work: (w) => `work ${w}`,
    anchor: (a) => `anchor #${a}`, homePage: "home page",
    noFilter: "no filter",
  },
}

function describe(link, lang) {
  const w = WORDS[lang], p = link.params
  switch (link.kind) {
    case "tradition": {
      const bits = [w.tradition(w.traditions[p.tradition] ?? p.tradition)]
      if (p.newest) bits.push(w.newest)
      if (p.language) bits.push(w.language(p.language))
      return bits.join(" · ")
    }
    case "associated": return w.work(p.work)
    case "free": return w.noFilter
    case "home": return p.anchor ? w.anchor(p.anchor) : w.homePage
    case "faceted": {
      const bits = []
      if (p.type) bits.push(w.types[p.type] ?? p.type)
      if (p.printMethod) bits.push(w.prints[p.printMethod] ?? p.printMethod.toLowerCase())
      if (p.tradition) bits.push(w.tradition(p.tradition))
      if (p.collection) bits.push(w.collection(p.collection))
      if (p.etext) bits.push(w.etext(p.etext))
      return bits.join(" · ") || p.raw
    }
    default: return p.path
  }
}

/**
 * Order in which sections appear on the page, read from Landing.tsx's JSX. A
 * component rendered by another (SearchBox inside Hero) inherits its parent's
 * position, right after it.
 */
function pageOrder() {
  const landing = join(SRC, "pages", "Landing.tsx")
  let jsx = ""
  try { jsx = readFileSync(landing, "utf8") } catch { return new Map() }
  const body = jsx.slice(jsx.indexOf("return ("))
  const names = [...body.matchAll(/<([A-Z][A-Za-z0-9]*)\s*\/?>/g)].map((m) => m[1])
  const rank = new Map()
  names.forEach((n, i) => { if (!rank.has(n)) rank.set(n, (i + 1) * 10) })
  // Nested components: slot them in behind their parent
  for (const parent of [...rank.keys()]) {
    let text = ""
    try { text = readFileSync(join(SRC, "components", `${parent}.tsx`), "utf8") } catch { continue }
    let k = 1
    for (const m of text.matchAll(/<([A-Z][A-Za-z0-9]*)\s*\/?>/g)) {
      const child = m[1]
      if (!rank.has(child)) rank.set(child, rank.get(parent) + k++)
    }
  }
  return rank
}
const PAGE_RANK = pageOrder()

/** The section's anchor on the landing: the component's first id. */
function landingAnchors() {
  const out = new Map()
  let files = []
  try { files = readdirSync(join(SRC, "components")) } catch { return out }
  for (const f of files) {
    if (!/\.tsx?$/.test(f)) continue
    const name = f.replace(/\.tsx?$/, "")
    const text = readFileSync(join(SRC, "components", f), "utf8")
    const m = /\bid="([A-Za-z][\w-]*)"/.exec(text)
    if (m) out.set(name, m[1])
  }
  // A component without an id inherits its parent's (SearchBox inside Hero)
  for (const [name] of PAGE_RANK) {
    if (out.has(name)) continue
    for (const [parent, anchor] of out) {
      let text = ""
      try { text = readFileSync(join(SRC, "components", `${parent}.tsx`), "utf8") } catch { continue }
      if (new RegExp(`<${name}\\s*/?>`).test(text)) { out.set(name, anchor); break }
    }
  }
  return out
}
const LANDING_ANCHOR = landingAnchors()
const landingUrl = (section) => {
  const a = LANDING_ANCHOR.get(section)
  return a ? `${SITE}/#${a}` : `${SITE}/`
}

/**
 * A link's visible text. Components never spell the label out: they call
 * t(`access.facets.${facet.key}`) or store a titleKey. So we read the call
 * patterns from the component itself, then resolve against the locales.
 */
const LOCALE = (() => {
  for (const code of ["en", "fr", "bo", "zh"]) {
    try { return JSON.parse(readFileSync(join(SRC, "i18n", "locales", `${code}.json`), "utf8")) }
    catch { /* langue absente */ }
  }
  return {}
})()
const lookup = (path) => path.split(".").reduce(
  (o, k) => (o && typeof o === "object" ? o[k] : undefined), LOCALE)

/** Prefixes/suffixes of the t(`…${x}…`) calls found in a file. */
const templateCache = new Map()
function templates(file) {
  if (!templateCache.has(file)) {
    const text = readFileSync(file, "utf8")
    templateCache.set(file, [...text.matchAll(/t\(`([^`$]*)\$\{[^}]*\}([^`]*)`\)/g)]
      .map((m) => [m[1], m[2]]))
  }
  return templateCache.get(file)
}

/** A t("key") sitting in the same JSX element as the link. */
function literalKey(lines, at) {
  for (let i = at; i < Math.min(lines.length, at + 14); i++) {
    const m = /\bt\("([^"]+)"\)/.exec(lines[i])
    if (m) return m[1]
    if (i > at && /<\/a>|<a\s/.test(lines[i])) break
  }
  for (let i = at - 1; i >= Math.max(0, at - 4); i--) {
    const m = /\bt\("([^"]+)"\)/.exec(lines[i])
    if (m) return m[1]
  }
  return null
}

/** An href kept in a constant: look for the label where that constant is used. */
function constUsageKey(lines, at) {
  const decl = /^\s*(?:const|let|var)\s+([A-Z_][A-Z0-9_]*)\s*=/.exec(lines[at])
  if (!decl) return null
  const name = decl[1]
  for (let i = 0; i < lines.length; i++) {
    if (i === at || !new RegExp(`\\b${name}\\b`).test(lines[i])) continue
    const k = literalKey(lines, i)
    if (k) return k
  }
  return null
}

function linkText(file, key) {
  if (!key) return null
  if (key.includes(".")) {                       // titleKey: "curated.khmer"
    const v = lookup(key)
    if (typeof v === "string") return v
    if (v && typeof v.title === "string") return v.title
    return null
  }
  for (const [pre, post] of templates(file)) {   // t(`access.facets.${k}`)
    const v = lookup(pre + key + post)
    if (typeof v === "string") return v
  }
  return null
}

const links = []
for (const file of walk(SRC)) {
  const text = readFileSync(file, "utf8")
  const lines = text.split("\n")
  lines.forEach((line, i) => {
    if (line.trimStart().startsWith("//") || line.trimStart().startsWith("*")) return
    for (const m of line.matchAll(LINK_RE)) {
      const href = m[1]
      if (OWN.has(href.split(/[?#]/)[0])) continue
      links.push({
        section: basename(file).replace(/\.tsx?$/, ""),
        file: relative(ROOT, file),
        line: i + 1,
        key: nearbyKey(lines, i) ?? constUsageKey(lines, i) ?? literalKey(lines, i),
        href,
        ...classify(href),
      })
    }
  })
}
if (links.length === 0) {
  console.error("aucun lien vers BUDA trouvé dans src/ — le motif a-t-il changé ?")
  process.exit(1)
}

// The page's language, resolved before aggregation because it names the
// destination families the diagram is ordered by.
const args = process.argv.slice(2)
const argOf = (name, dflt) => {
  const i = args.indexOf(name)
  return i >= 0 && args[i + 1] ? args[i + 1] : dflt
}
// A given --out resolves from the current directory, so an absolute path stays
// absolute (unlike join). Default: the repository root.
const outArg = argOf("--out", null)
const outPath = outArg ? resolve(outArg) : join(ROOT, "buda-links-map.html")
const LANG = argOf("--ui-lang", "fr") in WORDS ? argOf("--ui-lang", "fr") : "fr"
const SITE = (argOf("--host", DEFAULT_HOST)).replace(/\/$/, "")
for (const l of links) {
  l.family = WORDS[LANG].families[l.kind]
  l.detail = describe(l, LANG)
  l.label = linkText(join(ROOT, l.file), l.key)   // texte visible sur la landing
}

// --- 2. Aggregation into flows ---------------------------------------------

const order = (arr, key) =>
  [...new Set(arr.map((l) => l[key]))].sort(
    (a, b) => arr.filter((l) => l[key] === b).length - arr.filter((l) => l[key] === a).length,
  )
// Two reading orders for the left column: the order sections appear on the page
// (the visitor's actual path), or the number of links.
const SECTIONS_BY_PAGE = [...new Set(links.map((l) => l.section))]
  .sort((a, b) => (PAGE_RANK.get(a) ?? 9999) - (PAGE_RANK.get(b) ?? 9999))
const SECTIONS_BY_COUNT = order(links, "section")

// Family order: the one that crosses the fewest ribbons. There are few families,
// so every permutation is tried rather than approximated.
const famList = [...new Set(links.map((l) => l.family))]
function familyOrder(sections) {
  const pairs = []
  for (const a of famList) {
    for (const s of sections) {
      const n = links.filter((l) => l.family === a && l.section === s).length
      if (n) pairs.push({ fam: a, si: sections.indexOf(s), n })
    }
  }
  const crossings = (perm) => {
    const ri = new Map(perm.map((f, i) => [f, i]))
    let total = 0
    for (let i = 0; i < pairs.length; i++) {
      for (let j = i + 1; j < pairs.length; j++) {
        const a = pairs[i], b = pairs[j]
        const da = a.si - b.si, dr = ri.get(a.fam) - ri.get(b.fam)
        if (da * dr < 0) total += a.n * b.n
      }
    }
    return total
  }
  return famList.length <= 8
    ? permutations(famList).reduce((best, p) =>
        crossings(p) < crossings(best) ? p : best)
    : order(links, "family")
}
function permutations(arr) {
  if (arr.length <= 1) return [arr]
  return arr.flatMap((x, i) =>
    permutations([...arr.slice(0, i), ...arr.slice(i + 1)]).map((p) => [x, ...p]))
}

// --- 3. Rendering ----------------------------------------------------------

const UI = {
  fr: {
    title: "Liens de la landing vers BUDA", lang: "fr",
    sub: (n, s, f) => `${n} liens sortants · ${s} sections de la landing · ${f} familles de destination`,
    left: "Section de la landing", center: "Nom du bandeau (page-relais)",
    right: "Liens vers BUDA",
    linksWord: "liens", linkWord: "lien",
    note: "Chaque lien quitte la landing pour l'application. Un bandeau = un lien = une page-relais possible ; survolez-le pour l'isoler. Les noms en italique sont automatiques : buda-links-names.json permet de les remplacer.",
    table: "Voir les liens un par un", colSection: "Section", colLink: "Lien",
    colFamily: "Famille", colDetail: "Ce que le visiteur trouve", colSource: "Source",
    toggle: "Thème clair / sombre",
    orderLabel: "Ordre des sections :",
    orderPage: "ordre de la page", orderCount: "par nombre de liens",
    openDoc: "ouvrir la page-relais", colDoc: "Page-relais", noDoc: "—",
  },
  en: {
    title: "Landing links into BUDA", lang: "en",
    sub: (n, s, f) => `${n} outgoing links · ${s} landing sections · ${f} destination families`,
    left: "Landing section", center: "Band name (relay page)",
    right: "Links into BUDA",
    linksWord: "links", linkWord: "link",
    note: "Every link leaves the landing for the application. One band = one link = one candidate relay page; hover it to isolate it. Italic names are auto-generated: override them in buda-links-names.json.",
    table: "See the links one by one", colSection: "Section", colLink: "Link",
    colFamily: "Family", colDetail: "What the visitor gets", colSource: "Source",
    toggle: "Light / dark theme",
    orderLabel: "Section order:",
    orderPage: "page order", orderCount: "by link count",
    openDoc: "open the relay page", colDoc: "Relay page", noDoc: "—",
  },
}


const T = UI[LANG]

// --- Band names ------------------------------------------------------------
// One band = one link = one candidate relay page. The automatic name describes
// its destination; buda-links-names.json replaces it with the editorial name.
// The key is "Section → /path": independent of the display language, so the
// same file serves --ui-lang fr and en.
const NAMES_FILE = join(ROOT, "buda-links-names.json")
let overrides = {}
try { overrides = JSON.parse(readFileSync(NAMES_FILE, "utf8")) } catch { /* absent */ }

// Each entry is either a name or { name, doc }, where "doc" is the URL of the
// written relay page (a Google Doc, or an anchor inside one). The "_doc" key
// gives a default document to the bands that do not have their own yet.
// _doc = the target document (a local draft today, a Google Doc tomorrow).
// A band only stores "#anchor" and _doc decides where that anchor points, so
// moving to another document is a one-line change (or a --doc-base run).
const DOC_BASE_ARG = argOf("--doc-base", null)
const DEFAULT_DOC = DOC_BASE_ARG
  ?? (typeof overrides._doc === "string" ? overrides._doc : null)
const resolveDoc = (raw) => {
  if (!raw) return DEFAULT_DOC || null
  if (raw.startsWith("#")) return DEFAULT_DOC ? DEFAULT_DOC + raw : null
  return raw
}

// One section can repeat the same link (Carousel points at /buda three times),
// so duplicates get a suffix andeach band stays nameable on its own.
const seenKeys = new Map()
for (const l of links) {
  const base = `${l.section} → ${l.href}`
  const n = (seenKeys.get(base) ?? 0) + 1
  seenKeys.set(base, n)
  l.bandKey = n > 1 ? `${base} (${n})` : base
  const entry = overrides[l.bandKey]
  const conf = typeof entry === "string" ? { name: entry } : (entry ?? {})
  l.named = typeof conf.name === "string" && conf.name.length > 0
  l.name = l.named ? conf.name : (l.label || l.detail || l.family)
  l.doc = resolveDoc(conf.doc)
}

// --- Geometry: three columns ----------------------------------------------
// left = sections · centre = each band's name · right = one link per row
const W = 1500, PAD = 28, COL_W = 14, ROW = 36, GAP = 3, HEAD = 34
const X_LEFT = 300, X_CENTER = 700, X_RIGHT = 1010
const groupGap = 18

const shorten = (t, max) => (t.length > max ? t.slice(0, max - 1) + "…" : t)
const esc = (s) => String(s).replace(/[&<>"]/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])

/** A complete view (SVG) for a given section order. */
function buildView(sections) {
  const families = familyOrder(sections)
  const flows = []
  for (const s of sections) {
    for (const f of families) {
      const items = links.filter((l) => l.section === s && l.family === f)
      if (items.length) flows.push({ section: s, family: f, n: items.length, items })
    }
  }

  // Right-hand rows: one link each, grouped by family
  const rows = []
  let y = PAD + HEAD
  for (const f of families) {
    rows.push({ header: f, y })
    y += 20
    for (const s of sections) {
      for (const l of links.filter((k) => k.section === s && k.family === f)) {
        rows.push({ link: l, y })
        y += ROW
      }
    }
    y += groupGap
  }
  const H = y - groupGap + PAD
  const rowOf = new Map(rows.filter((r) => r.link).map((r) => [r.link, r.y]))

  // Left column: height ∝ number of links, vertically centred
  const leftTotal = links.length * ROW + (sections.length - 1) * groupGap
  let ly = PAD + HEAD + Math.max(0, (H - PAD * 2 - HEAD - leftTotal) / 2)
  const L = new Map()
  for (const s of sections) {
    const n = links.filter((l) => l.section === s).length
    L.set(s, { y0: ly, h: n * ROW, n })
    ly += n * ROW + groupGap
  }

  // One band per link: from the section's stack to that link's row
  const cl = new Map(sections.map((s) => [s, L.get(s).y0]))
  const ribbons = []
  for (const fl of flows) {
    for (const l of fl.items) {
      const y1 = cl.get(fl.section)
      cl.set(fl.section, y1 + ROW)
      const y2 = rowOf.get(l)
      const xa = X_LEFT + COL_W, xb = X_RIGHT, mid = (xa + xb) / 2
      const h = ROW - GAP
      ribbons.push({
        bundle: l.bandKey, name: l.name, section: fl.section, family: fl.family,
        item: l, y1, y2,
        d: `M${xa},${y1} C${mid},${y1} ${mid},${y2} ${xb},${y2}`
          + ` L${xb},${y2 + h} C${mid},${y2 + h} ${mid},${y1 + h} ${xa},${y1 + h} Z`,
      })
    }
  }

  // One label per band, placed at its midpoint, then neighbours pushed apart
  const centers = ribbons.map((r) => ({
    key: r.bundle, name: r.name, named: r.item.named, section: r.section,
  doc: r.item.doc,
    y: (r.y1 + r.y2) / 2 + ROW / 2,
  })).sort((a, b) => a.y - b.y)
  for (let pass = 0; pass < 60; pass++) {
    let moved = false
    for (let i = 1; i < centers.length; i++) {
      const gap = centers[i].y - centers[i - 1].y
      if (gap < 30) {
        const push = (30 - gap) / 2
        centers[i - 1].y -= push
        centers[i].y += push
        moved = true
      }
    }
    if (!moved) break
  }

  const svg = `<svg viewBox="0 0 ${W} ${H}" role="img"
     aria-label="${esc(T.left)} → ${esc(T.right)}">
  <text class="colhead" x="${X_LEFT + COL_W}" y="${PAD + 12}" text-anchor="end">${esc(T.left)}</text>
  <text class="colhead" x="${X_CENTER}" y="${PAD + 12}" text-anchor="middle">${esc(T.center)}</text>
  <text class="colhead" x="${X_RIGHT}" y="${PAD + 12}">${esc(T.right)}</text>
  ${ribbons.map((r, i) =>
    (() => {
      const p = `<path class="ribbon${r.item.doc ? " linked" : ""}" data-i="${i}"`
        + ` data-bundle="${esc(r.bundle)}" d="${r.d}">`
        + `<title>${esc(r.name)}${r.item.doc ? " — " + esc(T.openDoc) : ""}`
        + `\n${esc(r.section)} → ${esc(r.item.detail || r.family)}`
        + `\n${esc(r.item.file)}:${r.item.line}</title></path>`
      return r.item.doc
        ? `<a href="${esc(r.item.doc)}" target="_blank" rel="noopener">${p}</a>`
        : p
    })(),
  ).join("\n  ")}
  ${sections.map((s) => {
    const b = L.get(s)
    return `<rect class="nodebar" x="${X_LEFT}" y="${b.y0}" width="${COL_W}" height="${b.h - GAP}" rx="2"></rect>
  <a href="${esc(landingUrl(s))}" target="_blank" rel="noopener"><text class="nodelabel out" x="${X_LEFT - 10}" y="${b.y0 + b.h / 2 - 2}" text-anchor="end">${esc(s)}${LANDING_ANCHOR.get(s) ? " ↗" : ""}</text></a>
  <text class="nodecount" x="${X_LEFT - 10}" y="${b.y0 + b.h / 2 + 14}" text-anchor="end">${b.n} ${b.n > 1 ? esc(T.linksWord) : esc(T.linkWord)}</text>`
  }).join("\n  ")}
  ${centers.map((c) =>
    `<text class="bundlename${c.named ? "" : " auto"}" data-bundle="${esc(c.key)}"
     x="${X_CENTER}" y="${c.y - 3}" text-anchor="middle">${esc(c.name)}${c.doc ? " ↗" : ""}</text>
  <text class="bundlecount" data-bundle="${esc(c.key)}"
     x="${X_CENTER}" y="${c.y + 12}" text-anchor="middle">${esc(c.section)}</text>`,
  ).join("\n  ")}
  ${rows.map((r) => r.header
    ? `<text class="famhead" x="${X_RIGHT}" y="${r.y + 12}">${esc(r.header)}</text>`
    : `<rect class="rowbar" x="${X_RIGHT}" y="${r.y}" width="${COL_W}" height="${ROW - GAP}" rx="2"></rect>
  <a href="${esc(SITE + r.link.href)}" target="_blank" rel="noopener">
  <text class="linkdetail out" x="${X_RIGHT + COL_W + 9}" y="${r.y + 12}">${esc(r.link.detail || r.link.family)} ↗</text>
  <text class="linkpath" x="${X_RIGHT + COL_W + 9}" y="${r.y + 24}">${esc(shorten(r.link.href, 62))}</text></a>`,
  ).join("\n  ")}
</svg>`
  return { svg, H }
}
const VIEWS = {
  page: buildView(SECTIONS_BY_PAGE),
  count: buildView(SECTIONS_BY_COUNT),
}
const view = VIEWS.page

// --- 4. Relay pages draft (--draft) -----------------------------------------
// One level-1 heading per band, with a stable anchor, plus the writing prompts.
// Meant to be pasted into the target Google Doc — note that Docs replaces these
// anchors with its own (#heading=h.…), so the URLs in buda-links-names.json get
// updated then, never the keys.
if (args.includes("--draft")) {
  const draftArg = argOf("--draft", null)
  const draftName = draftArg && !draftArg.startsWith("--")
    ? draftArg : "relay-pages-draft.html"
  const draftPath = resolve(ROOT, draftName)

  // The draft follows the "Links into BUDA" column: by family, then by order of
  // appearance on the page. So the document reads like the map.
  const draftFamilies = familyOrder(SECTIONS_BY_PAGE)
  const ORDERED = []
  for (const f of draftFamilies) {
    for (const sec of SECTIONS_BY_PAGE) {
      for (const l of links.filter((k) => k.section === sec && k.family === f)) {
        ORDERED.push(l)
      }
    }
  }

  const slugOf = (l) => {
    const base = `${l.section}-${l.detail || l.family}`
      .toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    return base.slice(0, 60)
  }
  const used = new Map()
  for (const l of ORDERED) {
    const base = slugOf(l)
    const n = (used.get(base) ?? 0) + 1
    used.set(base, n)
    l.slug = n > 1 ? `${base}-${n}` : base
  }

  const D = LANG === "en" ? {
    docTitle: "Relay pages — draft",
    intro: "One heading per link leaving the landing for BUDA. Each section is the"
      + " minimum context to give before handing the visitor over to the application."
      + " Paste into the target Google Doc, then replace the anchors in"
      + " buda-links-names.json with the ones Docs generates.",
    toc: "Contents", from: "Comes from", to: "Leads to", source: "Source",
    prompts: ["What the visitor will find there", "Why we send them there",
      "How to read the arrival page"], todo: "to write",
  } : {
    docTitle: "Pages-relais — brouillon",
    intro: "Un titre par lien quittant la landing vers BUDA. Chaque section est le"
      + " minimum de contexte à donner avant de confier le visiteur à l'application."
      + " À coller dans le Google Doc cible, puis remplacer les ancres dans"
      + " buda-links-names.json par celles générées par Docs.",
    toc: "Sommaire", from: "Vient de", to: "Mène à", source: "Source",
    prompts: ["Ce que le visiteur va y trouver", "Pourquoi on l'y envoie",
      "Comment lire la page d'arrivée"], todo: "à écrire",
  }

  const draft = `<!doctype html>
<html lang="${T.lang}">
<head>
<meta charset="utf-8">
<title>${esc(D.docTitle)}</title>
<style>
  body { max-width: 46rem; margin: 3rem auto; padding: 0 1.5rem;
    font: 16px/1.65 system-ui, -apple-system, "Segoe UI", sans-serif; color: #0b0b0b; }
  .doc-title { font-size: 1.9rem; font-weight: 700; margin: 0 0 .5rem; }
  .intro { color: #52514e; margin-bottom: 2.5rem; }
  h1 { font-size: 1.35rem; margin: 3rem 0 .25rem; padding-top: .5rem;
    border-top: 1px solid #e1e0d9; }
  .meta { color: #52514e; font-size: .85rem; margin: 0 0 1rem; }
  .meta code { font-size: .8rem; }
  h2 { font-size: .8rem; text-transform: uppercase; letter-spacing: .05em;
    color: #898781; margin: 1.5rem 0 .25rem; }
  .todo { color: #898781; font-style: italic; }
  nav ol { columns: 2; gap: 2rem; padding-left: 1.2rem; }
  nav a { color: inherit; }
  @media print { nav { display: none; } h1 { page-break-before: always; } }
</style>
</head>
<body>
<div class="doc-title">${esc(D.docTitle)}</div>
<p class="intro">${esc(D.intro)}</p>

<nav>
  <h2>${esc(D.toc)}</h2>
  <ol>
${ORDERED.map((l) => `    <li><a href="#${l.slug}">${esc(l.name)}</a></li>`).join("\n")}
  </ol>
</nav>

${ORDERED.map((l) => `<h1 id="${l.slug}">${esc(l.name)}</h1>
<p class="meta">
  ${esc(D.from)} : <strong>${esc(l.section)}</strong> ·
  ${esc(D.to)} : <a href="${esc(SITE + l.href)}">${esc(l.detail || l.family)}</a>
  <code>${esc(l.href)}</code><br>
  ${esc(D.source)} : <code>${esc(l.file)}:${l.line}</code>
</p>
${D.prompts.map((q) => `<h2>${esc(q)}</h2>\n<p class="todo">${esc(D.todo)}</p>`).join("\n")}`).join("\n\n")}
</body>
</html>
`
  writeFileSync(draftPath, draft)

  // The JSON keeps the names already chosen and points each band at its anchor
  // An anchor that is already set is never overwritten: once the real Google
  // Docs "#heading=h.…" values are in, regenerating the draft leaves them alone.
  // --reanchor forces a clean slate.
  const force = args.includes("--reanchor")
  const merged = { _doc: DEFAULT_DOC ?? `./${draftName}` }
  let kept = 0
  for (const l of ORDERED) {
    const prev = overrides[l.bandKey]
    const prevName = typeof prev === "string" ? prev : prev?.name
    const prevDoc = typeof prev === "string" ? null : prev?.doc
    const keep = !force && typeof prevDoc === "string" && prevDoc.length > 0
    if (keep) kept++
    merged[l.bandKey] = {
      name: prevName ?? "",
      doc: keep ? prevDoc : `#${l.slug}`,
    }
  }
  writeFileSync(NAMES_FILE, JSON.stringify(merged, null, 2) + "\n")
  // The map from this same run already points at the freshly created anchors
  for (const l of links) l.doc = (merged._doc || "") + merged[l.bandKey].doc
  console.error(`brouillon : ${relative(process.cwd(), draftPath)}`
    + ` (${links.length} titres ancrés)`)
  console.error(`ancres reportées dans ${relative(process.cwd(), NAMES_FILE)}`
    + ` (base : ${merged._doc})`
    + (kept ? ` · ${kept} ancre(s) existante(s) conservée(s), --reanchor pour les remplacer` : ""))
  console.error(`pour viser le document final :`
    + ` node scripts/buda-links-map.mjs --doc-base "https://docs.google.com/document/d/…/edit"`)
}

// --- 5. Anchors harvested from a Google Docs export (--anchors) -------------
// Docs accepts no author-defined anchor, but its "Web page (.html)" export
// exposes the ids it assigned itself: <h1 id="h.9k2m4x">. They are matched to
// the bands by heading text, then by resemblance for the rest, and written out
// as ready-to-use "#heading=h.…" fragments.
const anchorsArg = argOf("--anchors", null)
if (anchorsArg) {
  const file = resolve(anchorsArg)
  let raw = ""
  try { raw = readFileSync(file, "utf8") } catch {
    console.error(`export introuvable : ${file}`)
    console.error("Dans Docs : Fichier › Télécharger › Page web (.html), puis dézipper.")
    process.exit(1)
  }

  const strip = (t) => t.replace(/<[^>]*>/g, "")
  const unesc = (t) => t.replace(/&amp;/g, "&").replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
  const norm = (t) => unesc(strip(t)).toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim()

  const isMd = /\.(md|markdown|txt)$/i.test(file) || !/<h[1-6][\s>]/i.test(raw)
  let heads = []
  if (isMd) {
    // Markdown export: headings carry no id. The "#heading=h.…" values only
    // live in internal links — that is, in the table of contents, if one was
    // inserted with links. We use it as a dictionary.
    const toc = new Map()
    for (const m of raw.matchAll(
      /\[([^\]]+)\]\(\s*[^)\s]*#(heading=h\.[A-Za-z0-9]+|bookmark=id\.[A-Za-z0-9]+)\s*\)/g,
    )) {
      const key = norm(m[1])
      if (key && !toc.has(key)) toc.set(key, m[2])   // « heading=h.… » ou « bookmark=id.… »
    }
    for (const m of raw.matchAll(/^\s{0,3}#{1,6}\s+(.+?)\s*#*\s*$/gm)) {
      const text = unesc(m[1].replace(/\\([#*_[\]])/g, "$1")).trim()
      heads.push({ id: toc.get(norm(text)) ?? null, text })
    }
    // Neither headings nor a table of contents: a plain list of copied links
    // ("Copy link to heading"), one per line, in document order. A label may
    // precede the link, in which case it drives the matching.
    if (heads.length === 0) {
      for (const line of raw.split(/\r?\n/)) {
        const m = /#(heading=h\.[A-Za-z0-9]+|bookmark=id\.[A-Za-z0-9]+)/.exec(line)
        if (!m) continue
        const label = line.slice(0, m.index).replace(/https?:\/\/\S*$/, "")
          .replace(/[\t;,|]+/g, " ").trim()
        heads.push({ id: m[1], text: label })
      }
      if (heads.length) {
        console.error(`liste de liens : ${heads.length} ancre(s)`
          + (heads.some((h) => h.text) ? " (libellés présents)"
            : " · sans libellé, appariement par ordre du document"))
      }
    }
    const withId = heads.filter((h) => h.id).length
    if (heads.length && withId === heads.length && !/^\s{0,3}#{1,6}\s/m.test(raw)) {
      // plain list: skip the "Markdown without anchors" warning
    } else {
      console.error(`export Markdown : ${heads.length} titre(s), ${withId} avec ancre`)
    }
    if (withId === 0) {
      console.error("Le Markdown de Docs n'ancre pas les titres. Deux issues :")
      console.error("  · insérer dans Docs une table des matières avec liens, puis réexporter")
      console.error("  · ou utiliser Fichier › Télécharger › Page web (.html)")
      process.exit(1)
    }
  } else {
    // "Web page" export: the id sits on the heading itself…
    heads = [...raw.matchAll(
      /<h([1-6])[^>]*\bid="(h\.[A-Za-z0-9]+)"[^>]*>([\s\S]*?)<\/h[1-6]>/g,
    )].map((m) => ({ level: +m[1], id: m[2], text: unesc(strip(m[3])).trim() }))
    // …or, on older exports, on an <a id="h.…"> just before it
    if (heads.length === 0) {
      heads = [...raw.matchAll(
        /<a[^>]*\bid="((?:h|id)\.[A-Za-z0-9]+)"[^>]*>\s*<\/a>([\s\S]{0,400}?)<\/h[1-6]>/g,
      )].map((m) => ({ id: m[1], text: unesc(strip(m[2])).trim() }))
    }
    if (heads.length === 0) {
      console.error(`aucun titre ancré dans ${relative(process.cwd(), file)}`)
      console.error("Attendu : <h1 id=\"h.…\">Titre</h1> (export « Page web » de Docs)")
      process.exit(1)
    }
  }

  // Document order = draft order = right-hand column order
  const draftFamilies = familyOrder(SECTIONS_BY_PAGE)
  const ORDERED = []
  for (const f of draftFamilies) {
    for (const sec of SECTIONS_BY_PAGE) {
      for (const l of links.filter((k) => k.section === sec && k.family === f)) {
        ORDERED.push(l)
      }
    }
  }

  heads.forEach((h, i) => { h.at = i })
  const free = new Set(heads)
  const chosen = new Map()

  // 1. by heading text: safe, and unaffected by a heading that moved. Both
  //    languages' descriptions are compared, so a document written in English
  //    still matches when the map runs in French.
  const candidates = (l) => [
    l.name, describe(l, "fr"), describe(l, "en"),
    WORDS.fr.families[l.kind], WORDS.en.families[l.kind],
  ].filter(Boolean).map(norm)
  for (const l of ORDERED) {
    const want = candidates(l)
    const hit = [...free].find((h) => want.includes(norm(h.text)))
    if (hit) { chosen.set(l.bandKey, hit); free.delete(hit) }
  }
  const byText = chosen.size
  // No heading recognised: falling back to position would shift everything by
  // one at the first foreign heading. Better to stop and say so.
  const allBlank = heads.every((h) => !h.text)
  if (byText === 0 && !allBlank) {
    console.error(`aucun titre de l'export ne correspond aux bandeaux.`)
    console.error(`  export : ${heads.slice(0, 3).map((h) => `« ${h.text.slice(0, 40)} »`).join(", ")}…`)
    console.error(`  attendu : ${ORDERED.slice(0, 3).map((l) => `« ${l.name.slice(0, 40)} »`).join(", ")}…`)
    console.error(`  vérifiez --ui-lang (le brouillon collé était-il en fr ou en en ?)`)
    process.exit(1)
  }

  // 2. heading rewritten in Docs: look for word overlap, within the window left
  //    by the neighbours already matched. Position alone is not enough — a
  //    "Contents" or a writing prompt would slip in.
  const topLevel = Math.min(...heads.map((h) => h.level ?? 1))
  const words = (t) => new Set(norm(t).split(" ").filter((w) => w.length > 2))
  const overlap = (a, b) => {
    if (!a.size || !b.size) return 0
    let shared = 0
    for (const w of a) if (b.has(w)) shared++
    return shared / Math.min(a.size, b.size)
  }
  ORDERED.forEach((l, i) => {
    if (chosen.has(l.bandKey)) return
    let lo = -1, hi = heads.length
    for (let k = i - 1; k >= 0; k--) {
      const c = chosen.get(ORDERED[k].bandKey)
      if (c) { lo = c.at; break }
    }
    for (let k = i + 1; k < ORDERED.length; k++) {
      const c = chosen.get(ORDERED[k].bandKey)
      if (c) { hi = c.at; break }
    }
    const want = words(candidates(l).join(" "))
    let best = null, bestScore = 0
    for (const h of free) {
      if ((h.level ?? 1) !== topLevel) continue        // skip sub-headings
      const inWindow = h.at > lo && h.at < hi
      const score = overlap(words(h.text), want) + (inWindow ? 0.25 : 0)
      if (score > bestScore) { best = h; bestScore = score }
    }
    if (best && bestScore >= 0.5) {                     // resemblance required
      chosen.set(l.bandKey, best)
      free.delete(best)
      console.error(`  ~ « ${l.name.slice(0, 34)} » apparié à « ${best.text.slice(0, 34)} »`)
    }
  })

  const merged = { _doc: DEFAULT_DOC ?? "" }
  for (const l of ORDERED) {
    const prev = overrides[l.bandKey]
    const prevName = typeof prev === "string" ? prev : prev?.name
    const hit = chosen.get(l.bandKey)
    merged[l.bandKey] = {
      name: prevName ?? "",
      doc: hit?.id
        ? (hit.id.includes("=") ? `#${hit.id}` : `#heading=${hit.id}`)
        : (typeof prev === "object" ? prev.doc ?? "" : ""),
    }
  }
  writeFileSync(NAMES_FILE, JSON.stringify(merged, null, 2) + "\n")
  for (const l of ORDERED) l.doc = resolveDoc(merged[l.bandKey].doc)

  const hit = ORDERED.filter((l) => chosen.get(l.bandKey)?.id).length
  console.error(`${heads.length} titre(s) ancré(s) dans l'export`
    + ` · ${hit}/${ORDERED.length} bandeau(x) reliés`
    + ` (${byText} par le titre, ${hit - byText} par ressemblance)`)
  if (free.size) {
    console.error(`  ${free.size} titre(s) de l'export sans bandeau :`
      + ` ${[...free].map((h) => h.text.slice(0, 30)).join(" · ")}`)
  }
  const miss = ORDERED.filter((l) => !chosen.get(l.bandKey)?.id)
  if (miss.length) {
    console.error(`  ${miss.length} bandeau(x) sans ancre : `
      + miss.map((l) => l.name).join(" · "))
  }
}

const html = `<!doctype html>
<html lang="${T.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(T.title)}</title>
<style>
:root {
  color-scheme: light;
  --surface-1: #fcfcfb; --plane: #f9f9f7;
  --text-primary: #0b0b0b; --text-secondary: #52514e; --muted: #898781;
  --grid: #e1e0d9; --axis: #c3c2b7; --border: rgba(11,11,11,0.10);
  --flow: #2a78d6;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
    --surface-1: #1a1a19; --plane: #0d0d0d;
    --text-primary: #ffffff; --text-secondary: #c3c2b7; --muted: #898781;
    --grid: #2c2c2a; --axis: #383835; --border: rgba(255,255,255,0.10);
    --flow: #3987e5;
  }
}
:root[data-theme="dark"] {
  color-scheme: dark;
  --surface-1: #1a1a19; --plane: #0d0d0d;
  --text-primary: #ffffff; --text-secondary: #c3c2b7; --muted: #898781;
  --grid: #2c2c2a; --axis: #383835; --border: rgba(255,255,255,0.10);
  --flow: #3987e5;
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--plane); color: var(--text-primary);
  font: 15px/1.5 system-ui, -apple-system, "Segoe UI", sans-serif; }
header { padding: 22px 26px 6px; }
h1 { font-size: 20px; margin: 0 0 4px; }
.sub, .note { color: var(--text-secondary); font-size: 13px; }
.note { padding: 0 26px 12px; }
button { font: inherit; font-size: 13px; padding: 5px 10px; cursor: pointer;
  border: 1px solid var(--axis); border-radius: 6px;
  background: var(--surface-1); color: var(--text-primary); margin: 8px 26px; }
.orderswitch { display: flex; gap: 8px; align-items: center;
  padding: 0 26px 10px; font-size: 13px; color: var(--text-secondary); }
.orderswitch button { margin: 0; }
.orderswitch button.on { border-color: var(--text-primary);
  font-weight: 600; }
figure { margin: 0 26px 8px; background: var(--surface-1);
  border: 1px solid var(--border); border-radius: 10px; overflow: hidden; }
svg { display: block; width: 100%; height: auto; }
.colhead { fill: var(--muted); font-size: 12px; font-weight: 600;
  text-transform: uppercase; letter-spacing: .04em; }
.nodebar { fill: var(--axis); }
.nodelabel { fill: var(--text-primary); font-size: 14px; }
.nodecount { fill: var(--text-secondary); font-size: 12px;
  font-variant-numeric: tabular-nums; }
.bundlename { fill: var(--text-primary); font-size: 13px; font-weight: 600;
  paint-order: stroke; stroke: var(--surface-1); stroke-width: 4px;
  stroke-linejoin: round; }
.bundlename.auto { fill: var(--text-secondary); font-weight: 400;
  font-style: italic; }
.bundlecount { fill: var(--muted); font-size: 11px;
  font-variant-numeric: tabular-nums; paint-order: stroke;
  stroke: var(--surface-1); stroke-width: 4px; }
.famhead { fill: var(--muted); font-size: 11px; font-weight: 600;
  text-transform: uppercase; letter-spacing: .04em; }
.rowbar { fill: var(--axis); }
.linkdetail { fill: var(--text-primary); font-size: 13px; }
.linkpath { fill: var(--muted); font-size: 11px; font-family: ui-monospace,
  SFMono-Regular, Menlo, monospace; }
.ribbon { fill: var(--flow); fill-opacity: .38; stroke: var(--surface-1);
  stroke-width: 2; cursor: default; }
.ribbon:hover { fill-opacity: .72; }
.dim { fill-opacity: .08 !important; }
.faint { opacity: .25; }
.bundlename, .bundlecount { pointer-events: none; }
a .nodelabel.out, a .linkdetail.out { cursor: pointer; }
a:hover .nodelabel.out, a:hover .linkdetail.out { text-decoration: underline; }
a:hover .linkpath { fill: var(--text-secondary); }
.ribbon.linked { cursor: pointer; }
.ribbon.linked:hover { fill-opacity: .8; }
.tooltip { position: fixed; z-index: 9; max-width: 380px; pointer-events: none;
  background: var(--surface-1); border: 1px solid var(--border);
  border-radius: 8px; padding: 10px 12px; font-size: 13px;
  box-shadow: 0 6px 24px rgba(0,0,0,.18); opacity: 0; transition: opacity .1s; }
.tooltip h3 { margin: 0 0 6px; font-size: 13px; }
.tooltip ul { margin: 0; padding-left: 16px; }
.tooltip li { margin-bottom: 4px; }
.tooltip code { font-size: 12px; word-break: break-all; }
details { margin: 12px 26px 40px; }
summary { cursor: pointer; color: var(--text-secondary); font-size: 13px; }
table { border-collapse: collapse; width: 100%; margin-top: 12px; font-size: 13px; }
th, td { text-align: left; padding: 6px 10px; border-bottom: 1px solid var(--grid);
  vertical-align: top; }
th { color: var(--text-secondary); font-weight: 600; }
code { background: none; }
</style>
</head>
<body>
<header>
  <h1>${esc(T.title)}</h1>
  <div class="sub">${esc(T.sub(links.length, SECTIONS_BY_PAGE.length, famList.length))}
    · <a href="${esc(SITE)}/" target="_blank" rel="noopener">${esc(SITE.replace(/^https?:\/\//, ""))}</a></div>
</header>
<div class="note">${esc(T.note)}</div>
<button id="toggle" type="button">${esc(T.toggle)}</button>

<div class="orderswitch">
  <span>${esc(T.orderLabel)}</span>
  <button id="order-page" class="on" type="button">${esc(T.orderPage)}</button>
  <button id="order-count" type="button">${esc(T.orderCount)}</button>
</div>

<figure id="view-page">
${VIEWS.page.svg}
</figure>
<figure id="view-count" hidden>
${VIEWS.count.svg}
</figure>

<details>
  <summary>${esc(T.table)} (${links.length})</summary>
  <table>
    <thead><tr><th>${esc(T.colSection)}</th><th>${esc(T.colLink)}</th>
      <th>${esc(T.colFamily)}</th><th>${esc(T.colDetail)}</th>
      <th>${esc(T.colSource)}</th><th>${esc(T.colDoc)}</th></tr></thead>
    <tbody>
${links.map((l) => `      <tr><td>${esc(l.section)}</td><td><code>${esc(l.href)}</code></td>`
  + `<td>${esc(l.family)}</td><td>${esc(l.detail)}</td>`
  + `<td><code>${esc(l.file)}:${l.line}</code></td>`
  + `<td>${l.doc ? `<a href="${esc(l.doc)}" target="_blank" rel="noopener">${esc(T.openDoc)}</a>` : esc(T.noDoc)}</td></tr>`).join("\n")}
    </tbody>
  </table>
</details>

<script>
// Every link is on screen already, so hovering only isolates a band: it stays
// sharp while the others fade. Works from the ribbon and from its centre name.
const pageView = document.getElementById("view-page");
const countView = document.getElementById("view-count");
const btnPage = document.getElementById("order-page");
const btnCount = document.getElementById("order-count");
function showOrder(which) {
  pageView.hidden = which !== "page";
  countView.hidden = which !== "count";
  btnPage.classList.toggle("on", which === "page");
  btnCount.classList.toggle("on", which === "count");
}
btnPage.onclick = () => showOrder("page");
btnCount.onclick = () => showOrder("count");

const tagged = [...document.querySelectorAll("[data-bundle]")];
function focus(key) {
  tagged.forEach((el) => {
    const on = key === null || el.dataset.bundle === key;
    el.classList.toggle(el.classList.contains("ribbon") ? "dim" : "faint", !on);
  });
}
tagged.forEach((el) => {
  el.addEventListener("mouseenter", () => focus(el.dataset.bundle));
  el.addEventListener("mouseleave", () => focus(null));
});
document.getElementById("toggle").onclick = () => {
  const root = document.documentElement;
  const dark = getComputedStyle(root).colorScheme.includes("dark");
  root.dataset.theme = dark ? "light" : "dark";
};
</script>
</body>
</html>
`

// --doc-base without --draft: only the document base is rewritten
if (DOC_BASE_ARG && !args.includes("--draft") && Object.keys(overrides).length) {
  writeFileSync(NAMES_FILE, JSON.stringify(
    { ...overrides, _doc: DOC_BASE_ARG }, null, 2) + "\n")
  console.error(`document cible : ${DOC_BASE_ARG}`)
}

writeFileSync(outPath, html)
console.error(`${links.length} liens · ${SECTIONS_BY_PAGE.length} sections · ${famList.length} familles`)
for (const f of familyOrder(SECTIONS_BY_PAGE)) {
  console.error(`   ${String(links.filter((l) => l.family === f).length).padStart(3)}  ${f}`)
}
// A ready-to-paste skeleton for naming the bands still on automatic names
const unnamed = links.filter((l) => !l.named)
if (unnamed.length) {
  console.error(`\n${unnamed.length} bandeau(x) sans nom éditorial.`
    + ` Pour les nommer, créez ${relative(process.cwd(), NAMES_FILE)} :`)
  console.error(JSON.stringify(
    Object.fromEntries([
      ["_doc", DEFAULT_DOC ?? "https://docs.google.com/document/d/…"],
      ...Object.entries(overrides).filter(([k]) => k !== "_doc"),
      ...unnamed.map((l) => [l.bandKey, { name: "", doc: "#ancre" }]),
    ]), null, 2))
  console.error("\n  _doc = document cible · doc = \"#ancre\" dans ce document,"
    + " ou une URL complète pour sortir du lot · vide = document sans ancre")
}
console.log(outPath)
if (args.includes("--open")) {
  try { execFileSync("xdg-open", [outPath]) } catch { /* pas de navigateur */ }
}
