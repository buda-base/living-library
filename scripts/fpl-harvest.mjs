// Harvest real Fragile Palm Leaves metadata from BDRC (collection bdr:PR1FPL01).
// Usage: node scripts/fpl-harvest.mjs [limit]
// Writes NDJSON records to mockups/FPL Exhibition mockup/assets/fpl/records.ndjson
import fs from "node:fs";
import path from "node:path";

const OUT_DIR = process.env.FPL_OUT || "mockups/FPL Exhibition mockup/assets/fpl";
const COLLECTION = "PR1FPL01";
const CONCURRENCY = 8;
const limit = Number(process.argv[2]) || Infinity;

const CORE = "http://purl.bdrc.io/ontology/core/";
const TMP = "http://purl.bdrc.io/ontology/tmp/";
const SKOS = "http://www.w3.org/2004/02/skos/core#";

const vals = (node, prop) => (node?.[prop] || []).map((v) => v.value);
const one = (node, prop) => vals(node, prop)[0];

async function getJson(id, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(`https://purl.bdrc.io/resource/${id}.json`, {
        headers: { Accept: "application/json" },
      });
      if (r.ok) return await r.json();
      if (r.status === 404) return null;
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 500 * (i + 1)));
  }
  return null;
}

function labels(node, prop) {
  return (node?.[prop] || []).map((v) => ({ value: v.value, lang: v.lang || "" }));
}

async function record(wid) {
  const mid = "M" + wid;
  const [w, m] = await Promise.all([getJson(wid), getJson(mid)]);
  const wn = w?.[`http://purl.bdrc.io/resource/${wid}`];
  const mn = m?.[`http://purl.bdrc.io/resource/${mid}`];
  if (!wn && !mn) return null;
  const thumb = one(mn, TMP + "thumbnailIIIFService") || one(wn, TMP + "thumbnailIIIFService");
  return {
    w: wid,
    mw: mid,
    titles: labels(mn, SKOS + "prefLabel"),
    script: (one(mn, CORE + "script") || "").split("/").pop(),
    language: (one(mn, CORE + "language") || "").split("/").pop(),
    material: (one(mn, CORE + "material") || "").split("/").pop(),
    biblioNote: vals(mn, CORE + "biblioNote").join(" "),
    note: vals(mn, CORE + "note").join(" "),
    volumes: vals(wn, CORE + "instanceHasVolume").map((v) => v.split("/").pop()),
    thumb,
    scanInfo: one(wn, CORE + "scanInfo") || "",
  };
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const coll = await getJson(COLLECTION);
  const members = vals(coll[`http://purl.bdrc.io/resource/${COLLECTION}`], CORE + "collectionMember")
    .map((u) => u.split("/").pop())
    .sort();
  console.error(`collection members: ${members.length}`);
  const todo = members.slice(0, limit === Infinity ? members.length : limit);

  const outPath = path.join(OUT_DIR, "records.ndjson");
  const out = fs.createWriteStream(outPath, { flags: "w" });
  let done = 0;
  let cursor = 0;
  async function worker() {
    while (cursor < todo.length) {
      const wid = todo[cursor++];
      const rec = await record(wid);
      if (rec) out.write(JSON.stringify(rec) + "\n");
      if (++done % 200 === 0) console.error(`${done}/${todo.length}`);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  out.end();
  console.error(`wrote ${outPath}`);
}

main();
