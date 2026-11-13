// Harvest BDRC metadata for one exhibition, generalizing fpl-harvest.mjs.
// Usage: node scripts/exh-harvest.mjs <slug> [limit]
//
// The source is set per slug in SOURCES below: a collection (bdr:PR…), whose
// members are image instances (W…), harvested together with the manuscript or
// print record they reproduce (MW…).
// Writes NDJSON records to mockups/exhibitions/<slug>/records.ndjson
import fs from "node:fs"
import path from "node:path"

const SOURCES = {
  nepal: { collection: "PR1NEPAL00" },
  khmer: { collection: "PR1KDPP00" },
  "gene-smith": { collection: "PR3KG13" },
  mongolia: { collection: "PR1NLM00" },
}

const slug = process.argv[2]
const limit = Number(process.argv[3]) || Infinity
if (!SOURCES[slug]) {
  console.error(`usage: node scripts/exh-harvest.mjs <${Object.keys(SOURCES).join("|")}> [limit]`)
  process.exit(1)
}
const OUT_DIR = `mockups/exhibitions/${slug}`
const CONCURRENCY = 8

const RES = "http://purl.bdrc.io/resource/"
const CORE = "http://purl.bdrc.io/ontology/core/"
const TMP = "http://purl.bdrc.io/ontology/tmp/"
const SKOS = "http://www.w3.org/2004/02/skos/core#"
const RDFS = "http://www.w3.org/2000/01/rdf-schema#"

const vals = (node, prop) => (node?.[prop] || []).map((v) => v.value)
const one = (node, prop) => vals(node, prop)[0]
const local = (uri) => (uri || "").split("/").pop()
const labels = (node, prop) =>
  (node?.[prop] || []).map((v) => ({ value: v.value, lang: v.lang || "" }))

async function getJson(id, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(`https://purl.bdrc.io/resource/${id}.json`, {
        headers: { Accept: "application/json" },
      })
      if (r.ok) return await r.json()
      if (r.status === 404) return null
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 500 * (i + 1)))
  }
  return null
}

/** Linked nodes (notes, events, titles) come in the same graph, keyed by URI. */
const linked = (graph, node, prop) => vals(node, prop).map((u) => graph?.[u]).filter(Boolean)

function dates(graph, node) {
  return linked(graph, node, CORE + "instanceEvent").map((ev) => ({
    type: local(ev["http://www.w3.org/1999/02/22-rdf-syntax-ns#type"]?.[0]?.value),
    year: one(ev, CORE + "onYear") || "",
    notBefore: one(ev, CORE + "notBefore") || "",
    notAfter: one(ev, CORE + "notAfter") || "",
    when: one(ev, CORE + "eventWhen") || "",
  }))
}

async function record(wid) {
  const w = await getJson(wid)
  const wn = w?.[RES + wid]
  if (!wn) return null
  const mid = local(one(wn, CORE + "instanceReproductionOf")) || "M" + wid
  const m = await getJson(mid)
  const mn = m?.[RES + mid]
  return {
    w: wid,
    mw: mid,
    wa: local(one(mn || wn, CORE + "instanceOf")),
    titles: labels(mn, SKOS + "prefLabel"),
    script: vals(mn, CORE + "script").map(local),
    language: vals(mn, CORE + "language").map(local),
    material: local(one(mn, CORE + "material")),
    printMethod: local(one(mn, CORE + "printMethod")),
    publisherName: vals(mn, CORE + "publisherName").join(" / "),
    publisherLocation: vals(mn, CORE + "publisherLocation").join(" / "),
    dims: [one(mn, CORE + "dimHeight"), one(mn, CORE + "dimWidth")].filter(Boolean),
    dates: dates(m, mn),
    notes: linked(m, mn, CORE + "note").flatMap((n) => vals(n, CORE + "noteText")),
    biblioNote: vals(mn, CORE + "biblioNote").join(" "),
    catalogInfo: vals(mn, CORE + "catalogInfo").join(" "),
    comment: vals(mn, RDFS + "comment").join(" "),
    volumes: vals(wn, CORE + "instanceHasVolume").map(local),
    numberOfVolumes: Number(one(wn, CORE + "numberOfVolumes")) || null,
    thumb: one(mn, TMP + "thumbnailIIIFService") || one(wn, TMP + "thumbnailIIIFService") || "",
    scanInfo: one(wn, CORE + "scanInfo") || "",
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  const { collection } = SOURCES[slug]
  const coll = await getJson(collection)
  const members = vals(coll[RES + collection], CORE + "collectionMember").map(local).sort()
  console.error(`${collection}: ${members.length} members`)
  const todo = members.slice(0, limit === Infinity ? members.length : limit)

  const outPath = path.join(OUT_DIR, "records.ndjson")
  const out = fs.createWriteStream(outPath, { flags: "w" })
  let done = 0
  let cursor = 0
  async function worker() {
    while (cursor < todo.length) {
      const wid = todo[cursor++]
      const rec = await record(wid)
      if (rec) out.write(JSON.stringify(rec) + "\n")
      if (++done % 200 === 0) console.error(`${done}/${todo.length}`)
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker))
  out.end()
  console.error(`wrote ${outPath}`)
}

main()
