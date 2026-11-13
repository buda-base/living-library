// Count what an exhibition's harvest holds, for its "facts" row and to choose
// objects. Every figure printed on an exhibition page should come from here.
// Usage: node scripts/exh-stats.mjs <slug>
import fs from "node:fs"

const slug = process.argv[2]
const file = `mockups/exhibitions/${slug}/records.ndjson`
const recs = fs.readFileSync(file, "utf8").trim().split("\n").map((l) => JSON.parse(l))

function tally(values) {
  const m = new Map()
  for (const v of values) m.set(v || "(none)", (m.get(v || "(none)") || 0) + 1)
  return [...m].sort((a, b) => b[1] - a[1])
}
function show(title, values, max = 15) {
  console.log(`\n${title}`)
  for (const [k, n] of tally(values).slice(0, max)) console.log(`  ${String(n).padStart(6)}  ${k}`)
}

const year = (r) => {
  const d = r.dates.find((d) => d.year || d.notBefore)
  return d ? Number((d.year || d.notBefore).slice(0, 4)) : null
}
const years = recs.map(year).filter((y) => y)

console.log(`${recs.length} records`)
console.log(`volumes: ${recs.reduce((s, r) => s + (r.numberOfVolumes || r.volumes.length || 0), 0)}`)
console.log(`dated: ${years.length}, range ${Math.min(...years)}–${Math.max(...years)}`)
show("century", years.map((y) => `${Math.floor((y - 1) / 100) + 1}th c.`))
show("script", recs.flatMap((r) => (r.script.length ? r.script : [""])))
show("language", recs.flatMap((r) => (r.language.length ? r.language : [""])))
show("material", recs.map((r) => r.material))
show("printMethod", recs.map((r) => r.printMethod))
show("note genre (before first comma)", recs.flatMap((r) => r.notes.map((n) => n.split(",")[0].trim())), 30)
show("from the collection of", recs.flatMap((r) => r.notes.map((n) => (n.match(/collection of\s+(.+)$/) || [])[1]?.trim())))
show("scanInfo", recs.map((r) => r.scanInfo.slice(0, 120)), 5)
