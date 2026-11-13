// Harvest every edition (instance) of one work, for the "Works" exhibitions.
// Usage: node scripts/exh-work.mjs <slug> <WA id>
// Writes mockups/exhibitions/<slug>/editions.ndjson: per instance its title,
// publisher, place, dates, print method, script, notes, the image instance
// that reproduces it (and, for a text inside a larger set, where it sits),
// and the IIIF image services of its first pages.
import fs from "node:fs"

const [slug, wa] = process.argv.slice(2)
if (!slug || !wa) {
  console.error("usage: node scripts/exh-work.mjs <slug> <WA id>")
  process.exit(1)
}
const RES = "http://purl.bdrc.io/resource/"
const CORE = "http://purl.bdrc.io/ontology/core/"
const TMP = "http://purl.bdrc.io/ontology/tmp/"
const SKOS = "http://www.w3.org/2004/02/skos/core#"
const local = (u) => (u || "").split("/").pop()
const vals = (n, p) => (n?.[p] || []).map((v) => v.value)
const one = (n, p) => vals(n, p)[0]

async function getJson(id, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(`https://purl.bdrc.io/resource/${id}.json`, { headers: { Accept: "application/json" } })
      if (r.ok) return await r.json()
      if (r.status === 404) return null
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 600 * (i + 1)))
  }
  return null
}
const linked = (g, n, p) => vals(n, p).map((u) => g?.[u]).filter(Boolean)

/**
 * The first images of the text itself, as BUDA's reader opens it: the IIIF
 * "wio" collection points at the manifest of the right volume, starting at
 * the text (for a text inside a Kangyur, say), and its canvases name the files.
 */
async function firstImages(mw, n = 8) {
  try {
    const coll = await (await fetch(`https://iiifpres.bdrc.io/collection/wio:bdr:${mw}`)).json()
    const url = (coll.manifests || [])[0]?.["@id"]
    if (!url) return []
    const man = await (await fetch(url)).json()
    const canvases = man.sequences?.[0]?.canvases || []
    return canvases.slice(0, n).map((c) => c.images?.[0]?.resource?.service?.["@id"]).filter(Boolean)
  } catch {
    return []
  }
}

const work = (await getJson(wa))?.[RES + wa]
const instances = vals(work, CORE + "workHasInstance").map(local).filter((id) => id.startsWith("MW"))
console.error(`${wa}: ${instances.length} instances`)

const out = []
for (const mw of [...new Set(instances)]) {
  const g = await getJson(mw)
  const n = g?.[RES + mw]
  if (!n) continue
  const loc = linked(g, n, CORE + "contentLocation")[0]
  const rec = {
    mw,
    titles: (n[SKOS + "prefLabel"] || []).map((v) => ({ value: v.value, lang: v.lang || "" })),
    publisherName: vals(n, CORE + "publisherName").join(" / "),
    publisherLocation: vals(n, CORE + "publisherLocation").join(" / "),
    dates: linked(g, n, CORE + "instanceEvent").map((e) =>
      [one(e, CORE + "eventWhen"), one(e, CORE + "onYear"), one(e, CORE + "notBefore"), one(e, CORE + "notAfter")]
        .filter(Boolean)
        .join(" "),
    ),
    printMethod: local(one(n, CORE + "printMethod")),
    script: vals(n, CORE + "script").map(local),
    notes: linked(g, n, CORE + "note").flatMap((x) => vals(x, CORE + "noteText")),
    biblioNote: vals(n, CORE + "biblioNote").join(" "),
    partOf: local(one(n, CORE + "partOf")),
    reproductions: vals(n, CORE + "instanceHasReproduction").map(local),
    location: loc
      ? {
          instance: local(one(loc, CORE + "contentLocationInstance")),
          volume: one(loc, CORE + "contentLocationVolume"),
          page: one(loc, CORE + "contentLocationPage"),
          endPage: one(loc, CORE + "contentLocationEndPage"),
        }
      : null,
    thumb: one(n, TMP + "thumbnailIIIFService") || "",
  }
  rec.images = await firstImages(mw)
  out.push(rec)
  await new Promise((r) => setTimeout(r, 150))
}
fs.mkdirSync(`mockups/exhibitions/${slug}`, { recursive: true })
fs.writeFileSync(`mockups/exhibitions/${slug}/editions.ndjson`, out.map((r) => JSON.stringify(r)).join("\n") + "\n")
console.error(`wrote ${out.length} editions`)
