// Add fields that exh-harvest.mjs did not collect yet (publisher name and
// place) to an existing harvest, without fetching it all again.
// Usage: node scripts/exh-enrich.mjs <slug> [printMethod]
//   printMethod: only enrich records with this print method, e.g.
//   PrintMethod_Relief_WoodBlock (the ones that have a printery). Default: all.
import fs from "node:fs"

const [slug, only] = process.argv.slice(2)
const FILE = `mockups/exhibitions/${slug}/records.ndjson`
const CORE = "http://purl.bdrc.io/ontology/core/"
const RES = "http://purl.bdrc.io/resource/"
const CONCURRENCY = 8

const recs = fs.readFileSync(FILE, "utf8").trim().split("\n").map((l) => JSON.parse(l))
const todo = recs.filter((r) => r.publisherLocation === undefined && (!only || r.printMethod === only))
console.error(`${todo.length} of ${recs.length} records to enrich`)

async function getJson(id, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(`https://purl.bdrc.io/resource/${id}.json`, { headers: { Accept: "application/json" } })
      if (r.ok) return await r.json()
      if (r.status === 404) return null
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 500 * (i + 1)))
  }
  return null
}
const vals = (node, prop) => (node?.[prop] || []).map((v) => v.value)

let cursor = 0
let done = 0
async function worker() {
  while (cursor < todo.length) {
    const r = todo[cursor++]
    const node = (await getJson(r.mw))?.[RES + r.mw]
    r.publisherName = vals(node, CORE + "publisherName").join(" / ")
    r.publisherLocation = vals(node, CORE + "publisherLocation").join(" / ")
    if (++done % 200 === 0) console.error(`${done}/${todo.length}`)
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker))
fs.writeFileSync(FILE, recs.map((r) => JSON.stringify(r)).join("\n") + "\n")
console.error(`enriched ${done} records in ${FILE}`)
