// Download an exhibition's images from BDRC's IIIF server, generalizing
// fpl-assets.mjs. Usage: node scripts/exh-assets.mjs <slug> [file…]
//
// Reads scripts/exhibitions/<slug>.json: { "images": [ { w, page, file,
// width?, region?, size? } ] }, writes public/assets/exhibitions/<slug>/<file>.
// `iiif` gives an image service URL directly (as scripts/exh-work.mjs lists
// them), in place of w/volume/page. Name files to download only those. `volume` (e.g. "I0TT2") overrides the
// instance's first listed volume. `region` is a IIIF region ("full", or e.g.
// "pct:0,0,45,100"); `size` overrides the default "fit inside width x width".
//
// An entry with `stack: [ { w, page, region? }, … ]` instead of w/page is a
// composite: each image at `width`, stacked top to bottom on black with a `gap`
// (ImageMagick's convert), for leaves too long and thin to show one by one.
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { execFileSync } from "node:child_process"

const slug = process.argv[2]
const only = new Set(process.argv.slice(3))
const SEL = `scripts/exhibitions/${slug}.json`
if (!slug || !fs.existsSync(SEL)) {
  console.error(`usage: node scripts/exh-assets.mjs <slug> [file…]  (needs ${SEL})`)
  process.exit(1)
}
const OUT = `public/assets/exhibitions/${slug}`
const { images } = JSON.parse(fs.readFileSync(SEL, "utf8"))
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const volumes = new Map()
async function volumeId(w) {
  if (volumes.has(w)) return volumes.get(w)
  const res = await fetch(`https://purl.bdrc.io/resource/${w}.json`, {
    headers: { Accept: "application/json" },
  })
  if (!res.ok) throw new Error(`${w}: ${res.status}`)
  const node = (await res.json())[`http://purl.bdrc.io/resource/${w}`]
  const vol = node?.["http://purl.bdrc.io/ontology/core/instanceHasVolume"]?.[0]?.value
  if (!vol) throw new Error(`no volume for ${w}`)
  volumes.set(w, vol.split("/").pop())
  return volumes.get(w)
}

/** The page's real file name, from the volume's image list (names are not always 0001…). */
const lists = new Map()
async function fileName(vol, page) {
  if (!lists.has(vol)) {
    const res = await fetch(`https://iiifpres.bdrc.io/il/v:bdr:${vol}`)
    if (!res.ok) throw new Error(`image list ${vol}: ${res.status}`)
    lists.set(vol, (await res.json()).map((x) => x.filename))
  }
  const name = lists.get(vol)[page - 1]
  if (!name) throw new Error(`${vol} has no page ${page}`)
  return name
}

/** One IIIF image to `dest`. The server answers JSON ("under very heavy load") when busy: wait, retry. */
async function download(part, width, dest) {
  const size = part.size || `!${width},${width}`
  let service = part.iiif
  if (!service) {
    // `volume` picks a volume other than the instance's first listed one
    const vol = part.volume || (await volumeId(part.w))
    service = `https://iiif.bdrc.io/bdr:${vol}::${await fileName(vol, part.page)}`
  }
  const url = `${service}/${part.region || "full"}/${size}/0/default.jpg`
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url)
    const type = res.headers.get("content-type") || ""
    if (res.ok && type.startsWith("image/")) {
      fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()))
      break
    }
    if (attempt >= 6) throw new Error(`${dest}: ${res.status} ${type} after ${attempt} tries`)
    await sleep(3000 * attempt)
  }
  await sleep(800)
}

fs.mkdirSync(OUT, { recursive: true })
for (const job of images) {
  if (only.size && !only.has(job.file)) continue
  const width = job.width || 1600
  if (job.stack) {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "exh-stack-"))
    const parts = []
    for (const [i, part] of job.stack.entries()) {
      const dest = path.join(tmp, `${i}.jpg`)
      await download({ ...part, size: `${width},` }, width, dest)
      parts.push(dest)
    }
    const gap = job.gap ?? 24
    // -splice adds the gap above every part but the first; -append stacks them
    execFileSync("convert", [
      parts[0],
      ...parts.slice(1).flatMap((p) => ["(", p, "-background", "black", "-gravity", "north", "-splice", `0x${gap}`, ")"]),
      "-background", "black", "-append",
      "-bordercolor", "black", "-border", `${gap}x${gap}`,
      "-quality", "84", `${OUT}/${job.file}`,
    ])
    fs.rmSync(tmp, { recursive: true })
    console.log(`${job.file} ← stack of ${job.stack.map((p) => (p.iiif ? p.iiif.split("::").pop() : `${p.w} p.${p.page}`)).join(", ")}`)
  } else {
    await download(job, width, `${OUT}/${job.file}`)
    console.log(`${job.file} ← ${job.iiif ? job.iiif.split("::").pop() : `${job.w} p.${job.page}`}`)
  }
}
