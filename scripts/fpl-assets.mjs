// Download the exhibition images from BDRC's IIIF server, using the selection
// in scripts/fpl-selection.json and the metadata harvested by fpl-harvest.mjs.
// Usage: node scripts/fpl-assets.mjs
import fs from "node:fs";

const OUT = "mockups/FPL Exhibition mockup/assets/fpl";
const sel = JSON.parse(fs.readFileSync("scripts/fpl-selection.json", "utf8"));
// The harvest cache is optional: it saves a request per object, but the volume
// id can always be resolved from the image instance record itself.
const CACHE = `${OUT}/records.ndjson`;
const recs = new Map(
  fs.existsSync(CACHE)
    ? fs
        .readFileSync(CACHE, "utf8")
        .trim()
        .split("\n")
        .map((l) => JSON.parse(l))
        .map((r) => [r.w, r])
    : [],
);

async function volumeId(w) {
  const cached = recs.get(w)?.thumb;
  if (cached) return cached.split("bdr:")[1].split("::")[0];
  const res = await fetch(`https://purl.bdrc.io/resource/${w}.json`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`${w}: ${res.status}`);
  const node = (await res.json())[`http://purl.bdrc.io/resource/${w}`];
  const vol = node?.["http://purl.bdrc.io/ontology/core/instanceHasVolume"]?.[0]?.value;
  if (!vol) throw new Error(`no volume for ${w}`);
  return vol.split("/").pop();
}

// `region` is a IIIF region ("full", or e.g. "pct:0,0,45,100" to keep the left
// 45% of the frame — used to crop the archive's catalogue card out of a shot).
// `size` overrides the default "fit inside width x width" — pass "max" for the
// full-resolution original.
const imageUrl = async (w, page, width, region = "full", size) => {
  const vol = await volumeId(w);
  const img = `${vol}${String(page).padStart(4, "0")}.jpg`;
  const dim = size || `!${width},${width}`;
  return `https://iiif.bdrc.io/bdr:${vol}::${img}/${region}/${dim}/0/default.jpg`;
};

const jobs = [
  { ...sel.hero, width: sel.hero.width || 1600 },
  { ...sel.anatomy, width: sel.anatomy.width || 2400 },
  ...sel.plates.map((p) => ({ ...p, width: 1200 })),
  ...sel.chapter3.map((p) => ({ ...p, width: 1400 })),
  ...(sel.chapterHeroes || []).map((p) => ({ ...p, width: p.width || 2400 })),
  ...(sel.frontispieces || []).map((p) => ({ ...p, width: p.width || 2400 })),
  ...(sel.frontispieceEntry || []).map((p) => ({ ...p, width: p.width || 2400 })),
  ...(sel.frontispieceCh3 || []).map((p) => ({ ...p, width: p.width || 2400 })),
  ...(sel.frontispieceCh4 || []).map((p) => ({ ...p, width: p.width || 1600 })),
  ...(sel.chapterI ? [{ ...sel.chapterI, width: sel.chapterI.width || 2400 }] : []),
];

for (const job of jobs) {
  const url = await imageUrl(job.w, job.page, job.width, job.region, job.size);
  const res = await fetch(url);
  if (!res.ok) {
    console.error(`FAIL ${job.file} ${res.status} ${url}`);
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(`${OUT}/${job.file}`, buf);
  console.log(`${job.file}  ${job.w} img.${job.page}  ${(buf.length / 1024) | 0} KB`);
}
