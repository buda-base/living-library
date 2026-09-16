// Download the exhibition images from BDRC's IIIF server, using the selection
// in scripts/fpl-selection.json and the metadata harvested by fpl-harvest.mjs.
// Usage: node scripts/fpl-assets.mjs
import fs from "node:fs";

const OUT = "mockups/exhibition/assets/fpl";
const sel = JSON.parse(fs.readFileSync("scripts/fpl-selection.json", "utf8"));
const recs = new Map(
  fs
    .readFileSync(`${OUT}/records.ndjson`, "utf8")
    .trim()
    .split("\n")
    .map((l) => JSON.parse(l))
    .map((r) => [r.w, r]),
);

// `region` is a IIIF region ("full", or e.g. "pct:0,0,45,100" to keep the left
// 45% of the frame — used to crop the archive's catalogue card out of a shot).
const imageUrl = (w, page, width, region = "full") => {
  const rec = recs.get(w);
  if (!rec?.thumb) throw new Error(`no thumbnail service for ${w}`);
  const vol = rec.thumb.split("bdr:")[1].split("::")[0];
  const img = `${vol}${String(page).padStart(4, "0")}.jpg`;
  return `https://iiif.bdrc.io/bdr:${vol}::${img}/${region}/!${width},${width}/0/default.jpg`;
};

const jobs = [
  { ...sel.hero, width: sel.hero.width || 1600 },
  { ...sel.anatomy, width: sel.anatomy.width || 2400 },
  ...sel.plates.map((p) => ({ ...p, width: 1200 })),
  ...sel.chapter3.map((p) => ({ ...p, width: 1400 })),
];

for (const job of jobs) {
  const url = imageUrl(job.w, job.page, job.width, job.region);
  const res = await fetch(url);
  if (!res.ok) {
    console.error(`FAIL ${job.file} ${res.status} ${url}`);
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(`${OUT}/${job.file}`, buf);
  console.log(`${job.file}  ${job.w} img.${job.page}  ${(buf.length / 1024) | 0} KB`);
}
