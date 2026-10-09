#!/usr/bin/env node
/*
 * Round-trip the site's translations through a spreadsheet, so translators edit
 * a table instead of JSON files.
 *
 *   yarn i18n:export [namespace…] [--out translations.csv]
 *   yarn i18n:import translations.csv
 *   yarn i18n:import --auto machine.csv   (machine translations, flagged "auto")
 *
 * One row per string: key | en | bo | bo status | zh | zh status.
 * The CSV opens in Excel, LibreOffice and Google Sheets (File > Import); save
 * it back as CSV (comma, semicolon or tab separated, UTF-8) and import it.
 *
 * Namespaces: "translation" is the landing page (locales/<lang>.json), every
 * other one is a folder (locales/<namespace>/<lang>.json). Keys in the sheet
 * read "<namespace>:<path>", e.g. "gettingStarted:welcome.title".
 *
 * English is the source and is never written by an import. A translation is
 * stamped with a hash of the English it was made from (locales/sources.json),
 * so the next export can flag it "update" once the English changes.
 *
 * Status column, per language:
 *   missing  no translation yet
 *   auto     machine translation nobody has reviewed yet
 *   update   the English changed since this was translated
 *   (empty)  done
 * A reviewer accepts a cell by editing its text, or by clearing its status
 * (or writing "ok") when the text is fine as it is. A row left untouched keeps
 * its status, so importing a sheet nobody worked on changes nothing.
 *
 * The import refuses a cell whose tags or {{placeholders}} differ from the
 * English (a lost </strong> or a translated <guide> would break the page), and
 * says which ones; an empty cell leaves the current translation alone.
 */
import { createHash } from "node:crypto"
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const LOCALES = join(dirname(fileURLToPath(import.meta.url)), "../src/i18n/locales")
const SOURCES = join(LOCALES, "sources.json")
const SOURCE_LANG = "en"
const TARGETS = ["bo", "zh"]
const DEFAULT_NS = "translation"

// ---------------------------------------------------------------- files

const nsFile = (ns, lang) =>
  ns === DEFAULT_NS ? join(LOCALES, `${lang}.json`) : join(LOCALES, ns, `${lang}.json`)

function namespaces() {
  const dirs = readdirSync(LOCALES, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(LOCALES, d.name, `${SOURCE_LANG}.json`)))
    .map((d) => d.name)
  return [DEFAULT_NS, ...dirs]
}

const readJson = (file, fallback = {}) =>
  existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : fallback

const writeJson = (file, data) => writeFileSync(file, JSON.stringify(data, null, 2) + "\n")

/** { "a.b": "text" } from nested objects. */
function flatten(obj, prefix = "", out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k
    if (v && typeof v === "object") flatten(v, key, out)
    else out[key] = v
  }
  return out
}

/** Nested object in the key order of the English file; extra keys go last. */
function unflatten(flat, order) {
  const out = {}
  const keys = [...order.filter((k) => k in flat), ...Object.keys(flat).filter((k) => !order.includes(k))]
  for (const key of keys) {
    const parts = key.split(".")
    let node = out
    for (const p of parts.slice(0, -1)) node = node[p] ??= {}
    node[parts.at(-1)] = flat[key]
  }
  return out
}

const hash = (text) => createHash("sha1").update(text).digest("hex").slice(0, 10)

/** sources.json entry: { en: <hash of the English>, auto?: true }. */
function statusOf(entry, source, value) {
  if (!value) return "missing"
  if (entry && entry.en !== hash(String(source))) return "update"
  return entry?.auto ? "auto" : ""
}

// ---------------------------------------------------------------- CSV

function csvCell(v) {
  const s = String(v ?? "")
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

/** RFC 4180, with the separator guessed from the header line. */
function parseCsv(text) {
  text = text.replace(/^﻿/, "")
  const header = text.slice(0, text.search(/\r?\n|$/))
  const sep = [",", ";", "\t"].sort((a, b) => header.split(b).length - header.split(a).length)[0]
  const rows = []
  let row = [], cell = "", quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') (cell += '"'), i++
      else if (c === '"') quoted = false
      else cell += c
    } else if (c === '"') quoted = true
    else if (c === sep) row.push(cell), (cell = "")
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++
      row.push(cell), rows.push(row), (row = []), (cell = "")
    } else cell += c
  }
  if (cell || row.length) row.push(cell), rows.push(row)
  return rows.filter((r) => r.some((c) => c.trim()))
}

// ---------------------------------------------------------------- checks

/** The tags and placeholders a translation must keep, as a sorted signature. */
function markers(text) {
  const found = String(text).match(/<\/?[A-Za-z0-9]+\s*\/?>|\{\{\s*[\w.]+\s*\}\}/g) ?? []
  return found.map((m) => m.replace(/\s+/g, "")).sort()
}

function markerProblem(source, translation) {
  const want = markers(source), got = markers(translation)
  if (want.join() === got.join()) return null
  const missing = want.filter((m) => !got.includes(m))
  const extra = got.filter((m) => !want.includes(m))
  return [missing.length && `missing ${missing.join(" ")}`, extra.length && `unexpected ${extra.join(" ")}`]
    .filter(Boolean)
    .join(", ")
}

// ---------------------------------------------------------------- export

function exportSheet(nsList, outFile) {
  const sources = readJson(SOURCES)
  const head = ["key", SOURCE_LANG, ...TARGETS.flatMap((l) => [l, `${l} status`])]
  const lines = [head]
  const counts = Object.fromEntries(
    TARGETS.map((l) => [l, { missing: 0, auto: 0, update: 0, total: 0 }]),
  )

  for (const ns of nsList) {
    const en = flatten(readJson(nsFile(ns, SOURCE_LANG)))
    const langs = Object.fromEntries(TARGETS.map((l) => [l, flatten(readJson(nsFile(ns, l)))]))
    for (const [path, text] of Object.entries(en)) {
      const key = `${ns}:${path}`
      const row = [key, text]
      for (const l of TARGETS) {
        const value = langs[l][path] ?? ""
        const status = statusOf(sources[l]?.[key], text, value)
        counts[l].total++
        if (status) counts[l][status]++
        row.push(value, status)
      }
      lines.push(row)
    }
  }

  // the BOM is what makes Excel read the file as UTF-8 (Tibetan, Chinese)
  writeFileSync(outFile, "﻿" + lines.map((r) => r.map(csvCell).join(",")).join("\r\n") + "\r\n")
  console.log(`${outFile}: ${lines.length - 1} strings from ${nsList.join(", ")}`)
  for (const l of TARGETS) {
    const c = counts[l]
    const done = c.total - c.missing - c.auto - c.update
    console.log(`  ${l}: ${c.missing} missing, ${c.auto} auto, ${c.update} to update, ${done} done`)
  }
}

// ---------------------------------------------------------------- import

function importSheet(file, { auto = false } = {}) {
  const [head, ...rows] = parseCsv(readFileSync(file, "utf8"))
  const col = Object.fromEntries(head.map((h, i) => [h.trim(), i]))
  if (col.key === undefined) throw new Error(`${file}: no "key" column`)

  const sources = readJson(SOURCES)
  const bundles = new Map() // "ns/lang" -> flat translations
  const sourceOf = new Map() // ns -> flat English
  const bundle = (ns, lang) => {
    const id = `${ns}/${lang}`
    if (!bundles.has(id)) bundles.set(id, flatten(readJson(nsFile(ns, lang))))
    return bundles.get(id)
  }
  const problems = []
  let changed = 0

  for (const row of rows) {
    const key = row[col.key]?.trim()
    if (!key) continue
    const [ns, path] = key.includes(":") ? key.split(/:(.*)/s) : [DEFAULT_NS, key]
    if (!existsSync(nsFile(ns, SOURCE_LANG))) {
      problems.push(`${key}: unknown namespace "${ns}"`)
      continue
    }
    if (!sourceOf.has(ns)) sourceOf.set(ns, flatten(readJson(nsFile(ns, SOURCE_LANG))))
    const source = sourceOf.get(ns)[path]
    if (source === undefined) {
      problems.push(`${key}: no such key in English (renamed or removed?)`)
      continue
    }
    for (const lang of TARGETS) {
      if (col[lang] === undefined) continue
      const value = (row[col[lang]] ?? "").trim()
      if (!value) continue
      const problem = markerProblem(source, value)
      if (problem) {
        problems.push(`${key} [${lang}]: ${problem}`)
        continue
      }
      const flat = bundle(ns, lang)
      const entry = sources[lang]?.[key]
      const status = (row[col[`${lang} status`]] ?? "").trim().toLowerCase()
      // untouched text keeps its status unless the reviewer cleared it
      const unchanged = flat[path] === value
      if (!auto && unchanged && status && status !== "ok") continue
      const next = auto ? { en: hash(String(source)), auto: true } : { en: hash(String(source)) }
      if (unchanged && entry?.en === next.en && !entry.auto === !next.auto) continue
      flat[path] = value
      ;(sources[lang] ??= {})[key] = next
      changed++
    }
  }

  for (const [id, flat] of bundles) {
    const [ns, lang] = id.split("/")
    const order = Object.keys(sourceOf.get(ns) ?? {})
    writeJson(nsFile(ns, lang), unflatten(flat, order))
  }
  writeJson(SOURCES, sources)

  console.log(`${changed} translation(s) written`)
  if (problems.length) {
    console.log(`\n${problems.length} cell(s) skipped:`)
    for (const p of problems) console.log(`  ${p}`)
    process.exitCode = 1
  }
}

// ---------------------------------------------------------------- cli

const [command, ...args] = process.argv.slice(2)
if (command === "export") {
  const at = args.indexOf("--out")
  const out = at >= 0 ? args[at + 1] : "translations.csv"
  const wanted = args.filter((a, i) => a !== "--out" && args[i - 1] !== "--out")
  const all = namespaces()
  const unknown = wanted.filter((ns) => !all.includes(ns))
  if (unknown.length) throw new Error(`unknown namespace(s): ${unknown.join(", ")} (have: ${all.join(", ")})`)
  exportSheet(wanted.length ? wanted : all, out)
} else if (command === "import" && args.some((a) => a !== "--auto")) {
  importSheet(args.find((a) => a !== "--auto"), { auto: args.includes("--auto") })
} else {
  console.log("usage: i18n-sheet.mjs export [namespace…] [--out file.csv]\n       i18n-sheet.mjs import [--auto] file.csv")
  process.exitCode = 1
}
