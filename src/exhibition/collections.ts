/*
 * The collection exhibitions: one page each at /exhibition/<slug>, built by
 * pages/CollectionExhibition.tsx from the entry below and the text in
 * src/i18n/locales/exhibition-<slug>/<lang>.json. The pipeline that made them:
 *
 *   node scripts/exh-harvest.mjs <slug>   → mockups/exhibitions/<slug>/records.ndjson
 *   node scripts/exh-stats.mjs <slug>     → every figure shown on the page
 *   node scripts/exh-assets.mjs <slug>    → public/assets/exhibitions/<slug>/,
 *                                           from scripts/exhibitions/<slug>.json
 *
 * Title, eyebrow and lead are in the default bundle (exhibitions.<slug>.*): the
 * landing slider and the doors between exhibitions show them too.
 *
 * Objects are image instances' records: `mw` is the manuscript (MW…), which is
 * what a citation should point at; its scans hang off W… with the same number.
 */

export type ExhibitionPlate = {
  /** The object's record; its caption is plates.items.<mw>, or plates.items.<caption>. */
  mw?: string
  /** Caption key, when one object gives several plates. */
  caption?: string
  /**
   * Or a photograph from BDRC's own reporting, linking to the article: caption
   * and alt under plates.items.<key>, credit line under plates.items.<key>.credit.
   */
  photo?: { key: string; href: string }
  file: string
  /** Columns out of six, and the tile height that keeps the crop light. */
  span: number
  height: number
  /** object-position of the crop, when the centre is not the point. */
  position?: string
}

/** A figure beside a chapter's essay: an object, or a photograph from BDRC's reporting. */
export type ExhibitionFigure = {
  mw?: string
  photo?: { href: string }
  file: string
}

/**
 * A chapter: its own page at /exhibition/<slug>/<chapter>. Text under
 * chapters.<chapter>.* in the exhibition's namespace; its title and one-line
 * description are in the default bundle (exhibitions.<slug>.chapters.<chapter>.*),
 * shared with the landing slide.
 */
export type ExhibitionChapter = {
  slug: string
  hero: string
  /** Picture of the door to this chapter, on the exhibition's entry page. */
  door: string
  /** Keys under chapters.<chapter>.facts.<key>. */
  facts?: string[]
  sequence?: { mw: string; count: number; files: string[] }
  /** Number of chapters.<chapter>.essay.p1…pN paragraphs. */
  essayParagraphs: number
  figure?: ExhibitionFigure
  /**
   * Cards; name, meta and alt under chapters.<chapter>.objects.items.<mw>, or
   * .<caption> when one object gives several cards.
   */
  objects: { mw: string; file: string; caption?: string }[]
}

export type CollectionExhibition = {
  slug: string
  /** A work followed through its editions and copies, rather than a collection. */
  kind?: "collection" | "work"
  /** Kept out of the landing band, /exhibitions, the doors and the chevrons; its page still answers at its URL. */
  hidden?: boolean
  /** Where "open the collection" goes: a BUDA page, same origin. */
  collection: string
  /** Hero image of the page. */
  hero: string
  /**
   * The landing slide and the door from other exhibitions: a behind-the-scenes
   * photograph, as for Fragile Palm Leaves. `position` is its object-position.
   * Alt and credit are exhibitions.<slug>.alt / .credit in the default bundle.
   */
  slide: { file: string; position?: string }
  /** Keys under facts.<key> in the hero, values counted by exh-stats. */
  facts: string[]
  /** Opening sequence: one object, images 1…n of it. */
  sequence: { mw: string; count: number; files: string[] }
  /** Number of note.p1…pN paragraphs. */
  noteParagraphs: number
  /** Keys under credits.<key>. */
  credits: string[]
  /**
   * Genre grid, keys under genres.items.<key>; counts from exh-stats. A cell
   * links to the genre in BUDA, or to one example of it: `title` is the
   * example's catalogue title, not translated.
   */
  genres?: {
    key: string
    count: number
    /** Where the cell goes when the catalogue has the genre as data: a BUDA search. */
    href?: string
    /** Otherwise one example of the genre. */
    example?: { mw: string; title: string }
    /** With href: a key in the exhibition's namespace for the link's label, instead of "All N in the library". */
    linkKey?: string
    /** A small picture at the top of the cell, from scripts/exh-assets.mjs. */
    image?: string
  }[]
  plates: ExhibitionPlate[]
  chapters?: ExhibitionChapter[]
}

const REMEMBERING_GENE = "https://www.bdrc.io/blog/2023/12/15/remembering-bdrc-founder-gene-smith/"
const GENE_TEXTS_2025 =
  "https://www.bdrc.io/blog/2025/05/09/bdrc-to-digitize-invaluable-tibetan-texts-from-gene-smiths-personal-collection/"
const NLM_2018 = "https://www.bdrc.io/blog/2018/09/11/digitizing-the-national-library-of-mongolia/"
const MATHO_POST = "https://www.bdrc.io/blog/2024/01/10/matho-fragments/"
const SECURING_FUTURE = "https://www.bdrc.io/securing-the-future-of-buddhist-wisdom/"
const KHMER_SEARCH = "/osearch/search?inCollection%5B0%5D=PR1KDPP00"
const NEPAL_DISPATCH = "https://www.bdrc.io/blog/2018/08/13/dispatch-from-the-field-nepal/"

/** An image downloaded by scripts/exh-assets.mjs. */
export const exhImg = (slug: string, file: string) => `/assets/exhibitions/${slug}/${file}`

export const EXHIBITIONS: CollectionExhibition[] = [
  {
    // 200 manuscripts, bdr:PR1NEPAL00. Objects in scripts/exhibitions/nepal.json.
    slug: "nepal",
    collection: "/show/bdr:PR1NEPAL00",
    hero: "hero.jpg",
    // BDRC blog, 2018-08-13, "Dispatch From the Field: Nepal"
    slide: { file: "process-station.jpg", position: "85% center" },
    facts: ["online", "dated", "newa", "where"],
    // The Saṃvarodaya tantra: illuminated opening folio, then a plain and a yellow leaf
    sequence: { mw: "MW1NPL14", count: 190, files: ["seq-1.jpg", "seq-2.jpg", "seq-3.jpg"] },
    noteParagraphs: 4,
    credits: ["collection", "partners", "funding", "owners"],
    // Genre is only in a free-text note of each record (the first words of
    // bdo:note), which BUDA's search does not index, so a cell cannot link to
    // "all the pūjāvidhi" yet. TODO(catalogue): record genre as workGenre on
    // these 200 records, then link each cell to the BUDA facet instead.
    genres: [
      { key: "pujavidhi", count: 42, example: { mw: "MW1NPL104", title: "Saptavidhānuttara pūjā, 1863" } },
      { key: "katha", count: 40, example: { mw: "MW1NPL116", title: "Svayambhū utpatti kathā, 1894" } },
      { key: "stotra", count: 29, example: { mw: "MW1NPL107", title: "Ārya tārā sragdharā stotra, 1891" } },
      { key: "avadana", count: 9, example: { mw: "MW1NPL89", title: "Viśvantara avadāna, 1865" } },
      { key: "sutra", count: 8, example: { mw: "MW1NPL13", title: "Saptaśatikā prajñāpāramitā, 1892" } },
      { key: "jyotisa", count: 7, example: { mw: "MW1NPL171", title: "Ṣaṭpañcāśikā" } },
      { key: "tantra", count: 6, example: { mw: "MW1NPL42", title: "Bhūtaḍāmara tantra" } },
      { key: "dharani", count: 5, example: { mw: "MW1NPL120", title: "Uṣṇīṣavijaya dhāraṇī" } },
      { key: "caryagita", count: 3, example: { mw: "MW1NPL10", title: "Caryāgīta evaṃ pūjā saphū" } },
    ],
    plates: [
      { mw: "MW1NPL48", file: "plate-01.jpg", span: 6, height: 340 },
      { mw: "MW1NPL151", file: "plate-02.jpg", span: 3, height: 250 },
      { mw: "MW1NPL189", file: "plate-03.jpg", span: 3, height: 250 },
      { mw: "MW1NPL187", file: "plate-04.jpg", span: 2, height: 420 },
      { mw: "MW1NPL132", file: "plate-05.jpg", span: 2, height: 420 },
      { mw: "MW1NPL77", file: "plate-06.jpg", span: 2, height: 420 },
      { mw: "MW1NPL72", file: "plate-07.jpg", span: 3, height: 250 },
      { mw: "MW1NPL86", file: "plate-08.jpg", span: 3, height: 250 },
      { mw: "MW1NPL199", file: "plate-09.jpg", span: 3, height: 250 },
      { mw: "MW1NPL60", file: "plate-10.jpg", span: 3, height: 250 },
      { mw: "MW1NPL5", file: "plate-12.jpg", span: 3, height: 250 },
      { mw: "MW1NPL108", file: "plate-11.jpg", span: 3, height: 250 },
      { photo: { key: "team", href: NEPAL_DISPATCH }, file: "process-team.jpg", span: 6, height: 420, position: "center 28%" },
    ],
  },
  {
    // 16,374 records, 12,179 with images online, bdr:PR1KDPP00. Objects in
    // scripts/exhibitions/khmer.json. Genre is catalogued here (the FEMC
    // taxonomy, as workIsAbout), so each genre cell opens the full list in BUDA;
    // its count is the one that list shows.
    slug: "khmer",
    collection: "/show/bdr:PR1KDPP00",
    hero: "hero.jpg",
    // "Securing the Future of Buddhist Wisdom", bdrc.io, 2024
    slide: { file: "process-scanning.jpg", position: "70% center" },
    facts: ["online", "images", "works", "pali"],
    // A folding paper book (krāṃṅ) of meditation, painted: cover, then two paintings
    sequence: { mw: "MW1FEMC039097", count: 78, files: ["seq-1.jpg", "seq-2.jpg", "seq-3.jpg"] },
    noteParagraphs: 4,
    credits: ["collection", "partners", "sponsor", "auspices"],
    genres: [
      { key: "doctrinal", count: 820, href: `${KHMER_SEARCH}&workIsAbout%5B0%5D=FEMC_Scheme_III_1` },
      { key: "novels", count: 513, href: `${KHMER_SEARCH}&workIsAbout%5B0%5D=FEMC_Scheme_II_1` },
      { key: "codes", count: 446, href: `${KHMER_SEARCH}&workIsAbout%5B0%5D=FEMC_Scheme_I_1` },
      { key: "anisamsa", count: 405, href: `${KHMER_SEARCH}&workIsAbout%5B0%5D=FEMC_Scheme_III_6` },
      { key: "jataka", count: 366, href: `${KHMER_SEARCH}&workIsAbout%5B0%5D=FEMC_Scheme_III_5` },
      { key: "abhidhamma", count: 356, href: `${KHMER_SEARCH}&workIsAbout%5B0%5D=FEMC_Scheme_III_4` },
      { key: "sutta", count: 285, href: `${KHMER_SEARCH}&workIsAbout%5B0%5D=FEMC_Scheme_III_2` },
      { key: "chronicles", count: 212, href: `${KHMER_SEARCH}&workIsAbout%5B0%5D=FEMC_Scheme_V_1` },
      { key: "vinaya", count: 131, href: `${KHMER_SEARCH}&workIsAbout%5B0%5D=FEMC_Scheme_III_3` },
    ],
    plates: [
      { mw: "MW1FEMC039097", caption: "kraing1", file: "plate-01.jpg", span: 3, height: 320 },
      { mw: "MW1FEMC039097", caption: "kraing2", file: "plate-02.jpg", span: 3, height: 320 },
      { mw: "MW1FEMC030466", file: "plate-03.jpg", span: 6, height: 190 },
      { mw: "MW1FEMC010001", file: "plate-04.jpg", span: 3, height: 320 },
      { mw: "MW1FEMC039097", caption: "kraing3", file: "plate-05.jpg", span: 3, height: 320, position: "center 70%" },
      { mw: "MW1FEMC031050", file: "plate-06.jpg", span: 6, height: 190 },
      { mw: "MW1FEMC030477", file: "plate-07.jpg", span: 6, height: 640 },
    ],
    chapters: [
      {
        slug: "cpap",
        hero: "cpap-hero.jpg",
        door: "cpap-hero.jpg",
        facts: ["copies", "codes", "kram", "oldSayings"],
        // Code of Old Sayings, Vatt Phum Thmei: the tied bundle, its cover, a leaf
        sequence: { mw: "MW1FEMC030466", count: 15, files: ["cpap-seq-1.jpg", "cpap-seq-2.jpg", "cpap-seq-3.jpg"] },
        essayParagraphs: 3,
        // The novice Keṅ's colophon: the whole leaf, then its middle enlarged
        figure: { mw: "MW1FEMC030938", file: "cpap-keng.jpg" },
        objects: [
          { mw: "MW1FEMC030346", file: "cpap-01.jpg" },
          { mw: "MW1FEMC030427", file: "cpap-02.jpg" },
          { mw: "MW1FEMC030370", file: "cpap-03.jpg" },
          { mw: "MW1FEMC030398", file: "cpap-04.jpg" },
          { mw: "MW1FEMC030491", file: "cpap-05.jpg" },
          { mw: "MW1FEMC030467", file: "cpap-06.jpg" },
        ],
      },
      {
        slug: "film-and-field",
        hero: "film-hero.jpg",
        door: "film-hero.jpg",
        facts: ["film", "field", "copies", "date"],
        // Filmed in 1992: the FEMC record card, the title leaf, a numbered leaf
        sequence: { mw: "MW1FEMC010001", count: 22, files: ["film-seq-1.jpg", "film-seq-2.jpg", "film-seq-3.jpg"] },
        essayParagraphs: 3,
        figure: { photo: { href: SECURING_FUTURE }, file: "process-scanning.jpg" },
        // The same text twice: on film, then photographed in a monastery
        objects: [
          { mw: "MW1FEMC010001", file: "film-01.jpg" },
          { mw: "MW1FEMC030013", file: "film-02.jpg" },
          { mw: "MW1FEMC010347", file: "film-03.jpg" },
          { mw: "MW1FEMC030347", file: "film-04.jpg" },
          { mw: "MW1FEMC010208", file: "film-05.jpg" },
          { mw: "MW1FEMC030030", file: "film-06.jpg" },
        ],
      },
    ],
  },
  {
    // 2,423 works in 6,820 volumes, bdr:PR3KG13: what BDRC kept of the library of
    // its founder, E. Gene Smith. Objects in scripts/exhibitions/gene-smith.json.
    // BUDA's search does not filter on this collection (every facet link returns
    // the whole index), so there is no genre grid.
    slug: "gene-smith",
    collection: "/show/bdr:PR3KG13",
    hero: "hero.jpg",
    slide: { file: "process-menri.jpg", position: "45% center" },
    facts: ["works", "volumes", "library", "years"],
    // A ritual for the seven Medicine Buddhas, a manuscript: title, then two pages
    sequence: { mw: "MW3KG389", count: 66, files: ["seq-1.jpg", "seq-2.jpg", "seq-3.jpg"] },
    noteParagraphs: 4,
    credits: ["collection", "founder", "scanning", "sources"],
    plates: [
      { mw: "MW3KG393", file: "plate-01.jpg", span: 6, height: 300 },
      { mw: "MW3KG421", file: "plate-02.jpg", span: 3, height: 260 },
      { mw: "MW3KG477", file: "plate-03.jpg", span: 3, height: 260 },
      { mw: "MW3KG492", file: "plate-04.jpg", span: 3, height: 260 },
      { mw: "MW3KG542", file: "plate-05.jpg", span: 3, height: 260 },
      { mw: "MW3KG393", caption: "frame", file: "plate-06.jpg", span: 6, height: 300 },
    ],
    chapters: [
      {
        slug: "desk",
        hero: "desk-hero.jpg",
        door: "desk-hero.jpg",
        facts: ["pl480", "prefaces", "years", "notebooks"],
        // Gene's diary of research trips: cover, a page, another
        sequence: { mw: "MW3KG538", count: 102, files: ["desk-seq-1.jpg", "desk-seq-2.jpg", "desk-seq-3.jpg"] },
        essayParagraphs: 3,
        figure: { photo: { href: REMEMBERING_GENE }, file: "process-dogs.jpg" },
        objects: [
          { mw: "MW3KG539", file: "desk-01.jpg" },
          { mw: "MW3KG541", file: "desk-02.jpg" },
          { mw: "MW3KG590", file: "desk-03.jpg" },
          { mw: "MW3KG542", file: "desk-05.jpg" },
          { mw: "MW3KG541", caption: "notebookCover", file: "desk-04.jpg" },
          { mw: "MW3KG590", caption: "tibetanCard", file: "desk-06.jpg" },
        ],
      },
      {
        slug: "trust",
        hero: "process-return.jpg",
        door: "process-return.jpg",
        facts: ["swun", "canada", "community", "last"],
        // One of the last books returned: answers to the Karmapa's letter, a manuscript
        sequence: { mw: "MW3KG366", count: 102, files: ["trust-seq-1.jpg", "trust-seq-2.jpg", "trust-seq-3.jpg"] },
        essayParagraphs: 3,
        figure: { photo: { href: GENE_TEXTS_2025 }, file: "process-bpl.jpg" },
        objects: [
          { mw: "MW3KG477", file: "trust-01.jpg" },
          { mw: "MW3KG427", file: "trust-02.jpg" },
          { mw: "MW3KG431", file: "trust-03.jpg" },
          { mw: "MW3KG421", file: "trust-04.jpg" },
          { mw: "MW3KG492", file: "trust-05.jpg" },
          { mw: "MW3KG366", file: "trust-06.jpg" },
        ],
      },
    ],
  },
  {
    // 10,322 texts in 10,860 volumes, bdr:PR1NLM00. Objects in
    // scripts/exhibitions/mongolia.json; printing places were added to the
    // harvest by scripts/exh-enrich.mjs (only 610 of the 4,144 prints name one).
    slug: "mongolia",
    collection: "/show/bdr:PR1NLM00",
    hero: "hero.jpg",
    // BDRC blog, 2020-12-17; photo courtesy ACIP, Osiris Luciano
    slide: { file: "process-scanning.jpg", position: "40% center" },
    facts: ["works", "volumes", "library", "founded"],
    // A Diamond Sutra: stamped title page, then the painted opening
    sequence: { mw: "MW1NLM1429", count: 439, files: ["seq-1.jpg", "seq-2.jpg", "seq-3.jpg"] },
    noteParagraphs: 4,
    credits: ["collection", "partners", "sponsor", "photos"],
    plates: [
      { mw: "MW1NLM1427", file: "plate-01.jpg", span: 6, height: 320 },
      { mw: "MW1NLM1332", file: "plate-02.jpg", span: 3, height: 260 },
      { mw: "MW1NLM1610", file: "plate-03.jpg", span: 3, height: 260 },
      { mw: "MW1NLM2112", file: "plate-04.jpg", span: 3, height: 260 },
      { mw: "MW1NLM2124", file: "plate-05.jpg", span: 3, height: 260 },
      { mw: "MW1NLM115", file: "plate-06.jpg", span: 6, height: 300 },
    ],
    chapters: [
      {
        slug: "printeries",
        hero: "print-hero.jpg",
        door: "print-hero.jpg",
        facts: ["mongolia", "beijing", "amdo", "lhasa"],
        // The Guhyasamāja root tantra, printed in Beijing: cover, first page, last page
        sequence: { mw: "MW1NLM1940", count: 646, files: ["print-seq-1.jpg", "print-seq-2.jpg", "print-seq-3.jpg"] },
        essayParagraphs: 3,
        // The right margin of its first page: volume, part and folio in Chinese
        figure: { mw: "MW1NLM1940", file: "print-margin.jpg" },
        objects: [
          { mw: "MW1NLM1248", file: "print-01.jpg" },
          { mw: "MW1NLM1271", file: "print-02.jpg" },
          { mw: "MW1NLM1250", file: "print-03.jpg" },
          { mw: "MW1KG15913", file: "print-04.jpg" },
          { mw: "MW1KG12954", file: "print-05.jpg" },
          { mw: "MW1NLM2726", file: "print-06.jpg" },
        ],
      },
      {
        slug: "catalogue",
        hero: "process-storeroom.jpg",
        door: "process-storeroom.jpg",
        facts: ["uncatalogued", "acip", "numbers", "missing"],
        // M0059025: stamped title page, then the first two pages
        sequence: { mw: "MW1NLM1112", count: 277, files: ["cat-seq-1.jpg", "cat-seq-2.jpg", "cat-seq-3.jpg"] },
        essayParagraphs: 3,
        figure: { photo: { href: NLM_2018 }, file: "process-stacks.jpg" },
        objects: [
          { mw: "MW1NLM1408", file: "cat-01.jpg" },
          { mw: "MW1NLM1046", file: "cat-02.jpg" },
          { mw: "MW1NLM2241", file: "cat-03.jpg" },
          { mw: "MW1NLM1940", file: "cat-04.jpg" },
          { mw: "MW1NLM1112", file: "cat-05.jpg" },
          { mw: "MW1NLM1977", file: "cat-06.jpg" },
        ],
      },
    ],
  },
  {
    // The Matho fragments: bdr:MW1BL9 / W1BL9, one instance in 433 volumes, a
    // volume per fragment or group, photographed by the Tibetan Manuscript
    // Project Vienna in 2014–2015 (CC BY-SA 4.0). Objects in
    // scripts/exhibitions/matho.json, each plate captioned by its own key.
    slug: "matho",
    collection: "/show/bdr:MW1BL9",
    hero: "hero.jpg",
    // BDRC blog, 2024-01-10: digitizing the fragments at Matho
    slide: { file: "process-CIMG1283.jpg", position: "center center" },
    facts: ["fragments", "stupas", "century", "found"],
    // I1BL870, a painted hand in the Kashmiri style, very rare (Élie); then one
    // fragment, I1BL829: drawn deities and its back
    sequence: { mw: "MW1BL9", count: 5330, files: ["seq-1.jpg", "seq-2.jpg", "seq-3.jpg"] },
    noteParagraphs: 4,
    credits: ["collection", "photographs", "license", "sources"],
    plates: [
      { mw: "MW1BL9", caption: "site", file: "process-DSC_0433.jpg", span: 3, height: 320, photo: { key: "site", href: MATHO_POST } },
      { mw: "MW1BL9", caption: "rubble", file: "process-DSC_0434.jpg", span: 3, height: 320, photo: { key: "rubble", href: MATHO_POST } },
      { mw: "MW1BL9", caption: "early", file: "plate-01.jpg", span: 2, height: 320 },
      { mw: "MW1BL9", caption: "diagram", file: "plate-02.jpg", span: 2, height: 320 },
      { mw: "MW1BL9", caption: "booklet", file: "plate-03.jpg", span: 2, height: 320 },
      { mw: "MW1BL9", caption: "cursive", file: "plate-04.jpg", span: 3, height: 300 },
      { mw: "MW1BL9", caption: "long", file: "plate-05.jpg", span: 3, height: 300 },
    ],
  },
  {
    // The Chinese Buddhist Canon: not a collection but the work bdr:WA0BC003 and
    // its fifteen editions (instances), each reproduced in modern facsimile.
    // Objects in scripts/exhibitions/chinese-canon.json. The "genres" grid
    // lists the editions; each count is the edition's number of volumes.
    slug: "chinese-canon",
    kind: "work",
    collection: "/osearch/associated/WA0BC003/search",
    hero: "hero.jpg",
    slide: { file: "slide.jpg", position: "center center" },
    facts: ["editions", "span", "volumes", "first"],
    // The Kaibao canon, the first printed: three sections of one scroll
    sequence: { mw: "MW3CN27191", count: 72, files: ["seq-1.jpg", "seq-2.jpg", "seq-3.jpg"] },
    noteParagraphs: 4,
    credits: ["work", "editions", "network", "sources"],
    genres: [
      { key: "kaibao", count: 3, href: "/show/bdr:MW3CN27191", linkKey: "genres.open" },
      { key: "chongning", count: 1, href: "/show/bdr:MW3CN27192", linkKey: "genres.open" },
      { key: "pilu", count: 1, href: "/show/bdr:MW3CN27193", linkKey: "genres.open" },
      { key: "koryo", count: 80, href: "/show/bdr:MW3CN27014", linkKey: "genres.open" },
      { key: "qisha", count: 120, href: "/show/bdr:MW3CN27012", linkKey: "genres.open" },
      { key: "puning", count: 1, href: "/show/bdr:MW3CN27194", linkKey: "genres.open" },
      { key: "yongle", count: 201, href: "/show/bdr:MW3CN27018", linkKey: "genres.open" },
      { key: "qianlong", count: 169, href: "/show/bdr:MW3CN27011", linkKey: "genres.open" },
      { key: "fangshan", count: 31, href: "/show/bdr:MW3CN27015", linkKey: "genres.open" },
      { key: "manji", count: 71, href: "/show/bdr:MW3CN27198", linkKey: "genres.open" },
      { key: "pinjia", count: 414, href: "/show/bdr:MW3CN27019", linkKey: "genres.open" },
      { key: "taisho", count: 100, href: "/show/bdr:MW0TT0", linkKey: "genres.open" },
      { key: "songzang", count: 120, href: "/show/bdr:MW3CN27017", linkKey: "genres.open" },
      { key: "zhonghua", count: 107, href: "/show/bdr:MW3CN27020", linkKey: "genres.open" },
    ],
    plates: [
      { mw: "MW3CN27015", file: "plate-01.jpg", span: 2, height: 440 },
      { mw: "MW3CN27011", file: "plate-02.jpg", span: 2, height: 440 },
      { mw: "MW3CN27194", file: "plate-03.jpg", span: 2, height: 440 },
      { mw: "MW3CN27192", file: "plate-05.jpg", span: 6, height: 300 },
      { mw: "MW3CN27014", file: "plate-04.jpg", span: 3, height: 420 },
      { mw: "MW3CN27012", file: "plate-06.jpg", span: 3, height: 420 },
    ],
  },
  {
    // The Bardo Thödol: the work bdr:WA00EGS1017040 and its editions (eleven
    // instances; the two in the Bhutanese collection share one cell). Objects in
    // scripts/exhibitions/bardo.json. The "genres" grid lists the copies; each
    // count is the number of images of the copy.
    slug: "bardo",
    kind: "work",
    collection: "/osearch/associated/WA00EGS1017040/search",
    hero: "hero.jpg",
    slide: { file: "slide.jpg", position: "center center" },
    facts: ["copies", "manuscripts", "places", "terton"],
    // The cursive manuscript: cover, framed title page, illuminated opening
    sequence: { mw: "MW8LS17782", count: 272, files: ["seq-1.jpg", "seq-2.jpg", "seq-3.jpg"] },
    noteParagraphs: 4,
    credits: ["work", "copies", "sources"],
    genres: [
      { key: "zanskar19", count: 252, href: "/show/bdr:MW1PD127771", linkKey: "genres.open" },
      { key: "zanskar", count: 252, href: "/show/bdr:MW8LS15996", linkKey: "genres.open" },
      { key: "bhutan", count: 170, href: "/show/bdr:MW2PD19899", linkKey: "genres.open" },
      { key: "ltwa", count: 203, href: "/show/bdr:MW1LT0908", linkKey: "genres.open" },
      { key: "mongolia", count: 231, href: "/show/bdr:MW1NLM2820", linkKey: "genres.open" },
      { key: "cursive", count: 272, href: "/show/bdr:MW8LS17782", linkKey: "genres.open" },
      { key: "lhasa", count: 526, href: "/show/bdr:MW3KG376", linkKey: "genres.open" },
      { key: "padma", count: 482, href: "/show/bdr:MW00EGS1017040", linkKey: "genres.open" },
      { key: "hongkong", count: 322, href: "/show/bdr:MW29145", linkKey: "genres.open" },
      { key: "lhasa2016", count: 370, href: "/show/bdr:MW3CN5555", linkKey: "genres.open" },
    ],
    plates: [
      { mw: "MW3KG376", file: "plate-01.jpg", span: 6, height: 260 },
      { mw: "MW1LT0908", file: "plate-02.jpg", span: 6, height: 260 },
      { mw: "MW1PD127771", file: "plate-03.jpg", span: 3, height: 220 },
      { mw: "MW2PD19899", file: "plate-04.jpg", span: 3, height: 220 },
      { mw: "MW29145", file: "plate-05.jpg", span: 3, height: 420 },
      { mw: "MW3CN5555", file: "plate-06.jpg", span: 3, height: 420 },
    ],
  },
  {
    // The Diamond Sutra: the work bdr:WA0RK0016 and its 28 instances, most of
    // them the sutra's place in one Kangyur or another. Objects in
    // scripts/exhibitions/diamond.json, from mockups/exhibitions/diamond/editions.ndjson.
    slug: "diamond",
    kind: "work",
    hidden: true,
    collection: "/osearch/associated/WA0RK0016/search",
    hero: "hero.jpg",
    slide: { file: "slide.jpg", position: "center center" },
    facts: ["editions", "kangyurs", "mongolia", "span"],
    // A Mongolian woodblock print: title page, then the two framed opening pages
    sequence: { mw: "MW1NLM1669", count: 238, files: ["seq-1.jpg", "seq-2.jpg", "seq-3.jpg"] },
    noteParagraphs: 4,
    credits: ["work", "editions", "sources"],
    genres: [
      { key: "lithang", count: 0, href: "/show/bdr:MW4CZ7445_0018", linkKey: "genres.open" },
      { key: "narthang", count: 0, href: "/show/bdr:MW22703_0018", linkKey: "genres.open" },
      { key: "derge", count: 0, href: "/show/bdr:MW4CZ5369_0016", linkKey: "genres.open" },
      { key: "ragya", count: 0, href: "/show/bdr:MW2PD17098_0016", linkKey: "genres.open" },
      { key: "peking", count: 0, href: "/show/bdr:MW1PD96684_0739", linkKey: "genres.open" },
      { key: "urga", count: 0, href: "/show/bdr:MW1BL4_0016", linkKey: "genres.open" },
      { key: "chone", count: 0, href: "/show/bdr:MW1PD96685_1006", linkKey: "genres.open" },
      { key: "lhasa", count: 0, href: "/show/bdr:MW26071_0018", linkKey: "genres.open" },
      { key: "shelmkhar", count: 0, href: "/show/bdr:MW1PD127393_0018", linkKey: "genres.open" },
      { key: "sheldkar", count: 0, href: "/show/bdr:MW3CN981_0653", linkKey: "genres.open" },
      { key: "stog", count: 0, href: "/show/bdr:MW22083_0020", linkKey: "genres.open" },
      { key: "phugdrag", count: 0, href: "/show/bdr:MW1KG13607_0014", linkKey: "genres.open" },
      { key: "derge1985", count: 0, href: "/show/bdr:MW3CN20612_0016", linkKey: "genres.open" },
      { key: "dpebsdur", count: 0, href: "/show/bdr:MW1PD96682_0033", linkKey: "genres.open" },
      { key: "tashichokhor", count: 0, href: "/show/bdr:MW1NLM1669", linkKey: "genres.open" },
      { key: "nlmprint", count: 0, href: "/show/bdr:MW1NLM1953", linkKey: "genres.open" },
      { key: "nlmms", count: 0, href: "/show/bdr:MW1NLM1680", linkKey: "genres.open" },
    ],
    plates: [
      { mw: "MW4CZ5369_0016", file: "plate-01.jpg", span: 6, height: 240 },
      { mw: "MW4CZ7445_0018", file: "plate-02.jpg", span: 3, height: 230 },
      { mw: "MW1PD96684_0739", file: "plate-06.jpg", span: 3, height: 230 },
      { mw: "MW1NLM1680", file: "plate-03.jpg", span: 3, height: 260 },
      { mw: "MW2KG200150", file: "plate-05.jpg", span: 3, height: 260 },
      { mw: "MW1BL4_0016", file: "plate-04.jpg", span: 6, height: 240 },
    ],
  },
  {
    // The Lam rim chen mo of Tsongkhapa: the work bdr:WA466 and its 34
    // instances (woodblock prints, Mongolian translations, volumes of his
    // collected works, modern editions). Objects in scripts/exhibitions/lamrim.json.
    slug: "lamrim",
    kind: "work",
    hidden: true,
    collection: "/osearch/associated/WA466/search",
    hero: "hero.jpg",
    slide: { file: "slide.jpg", position: "center center" },
    facts: ["editions", "earliest", "mongolian", "latest"],
    // The Mongolian translation, a blockprint: title page, then two pages framed by buddhas
    sequence: { mw: "MW1EE32", count: 1126, files: ["seq-1.jpg", "seq-2.jpg", "seq-3.jpg"] },
    noteParagraphs: 4,
    credits: ["work", "editions", "sources"],
    genres: [
      { key: "lhasa15", count: 0, href: "/show/bdr:MW4CN10000", linkKey: "genres.open" },
      { key: "khri19a", count: 0, href: "/show/bdr:MW4CZ74526", linkKey: "genres.open" },
      { key: "khri19b", count: 0, href: "/show/bdr:MW4CZ74177", linkKey: "genres.open" },
      { key: "copper", count: 0, href: "/show/bdr:MW4CZ52587", linkKey: "genres.open" },
      { key: "nlm1213", count: 0, href: "/show/bdr:MW1NLM1213", linkKey: "genres.open" },
      { key: "nlm1269", count: 0, href: "/show/bdr:MW1NLM1269", linkKey: "genres.open" },
      { key: "nlm1452", count: 0, href: "/show/bdr:MW1NLM1452", linkKey: "genres.open" },
      { key: "ltwa", count: 0, href: "/show/bdr:MW1LT0810", linkKey: "genres.open" },
      { key: "mongol1", count: 0, href: "/show/bdr:MW1EE32", linkKey: "genres.open" },
      { key: "mongol2", count: 0, href: "/show/bdr:MW2EE2", linkKey: "genres.open" },
      { key: "gsungbum", count: 0, href: "/show/bdr:MW22273_9607C7", linkKey: "genres.open" },
      { key: "dharamsala", count: 0, href: "/show/bdr:MW4CZ45282", linkKey: "genres.open" },
      { key: "xining", count: 0, href: "/show/bdr:MW8LS76585", linkKey: "genres.open" },
      { key: "beijing2010", count: 0, href: "/show/bdr:MW1KG14721", linkKey: "genres.open" },
      { key: "chengdu", count: 0, href: "/show/bdr:MW3CN3332", linkKey: "genres.open" },
      { key: "newjersey", count: 0, href: "/show/bdr:MW4CZ296778", linkKey: "genres.open" },
      { key: "beijing2017", count: 0, href: "/show/bdr:MW3CN26555", linkKey: "genres.open" },
      { key: "lhasa2023", count: 0, href: "/show/bdr:MW3KG1059", linkKey: "genres.open" },
    ],
    plates: [
      { mw: "MW2EE2", file: "plate-01.jpg", span: 6, height: 240 },
      { mw: "MW1NLM1269", file: "plate-02.jpg", span: 3, height: 220 },
      { mw: "MW4CZ74177", file: "plate-03.jpg", span: 3, height: 220 },
      { mw: "MW4CZ74526", file: "plate-04.jpg", span: 3, height: 220 },
      { mw: "MW22273_9607C7", file: "plate-06.jpg", span: 3, height: 220 },
      { mw: "MW3CN7814", file: "plate-05.jpg", span: 6, height: 240 },
    ],
  },
  {
    // The Bodhicaryāvatāra of Śāntideva: the work bdr:WA0RT3216 and its 23
    // instances (its place in six Tengyurs, prints, modern editions). Objects in
    // scripts/exhibitions/bodhicaryavatara.json.
    slug: "bodhicaryavatara",
    kind: "work",
    hidden: true,
    collection: "/osearch/associated/WA0RT3216/search",
    hero: "hero.jpg",
    slide: { file: "slide.jpg", position: "center center" },
    facts: ["editions", "tengyurs", "mongolia", "chapters"],
    // A Mongolian woodblock print from Tashi Chöphel: title page, then two framed pages
    sequence: { mw: "MW1NLM3964", count: 442, files: ["seq-1.jpg", "seq-2.jpg", "seq-3.jpg"] },
    noteParagraphs: 4,
    credits: ["work", "editions", "sources"],
    genres: [
      { key: "peking", count: 0, href: "/show/bdr:MW1KG13126_5272", linkKey: "genres.open" },
      { key: "narthang", count: 0, href: "/show/bdr:MW2KG5015_4061", linkKey: "genres.open" },
      { key: "narthang2", count: 0, href: "/show/bdr:MW22704_4061", linkKey: "genres.open" },
      { key: "gold", count: 0, href: "/show/bdr:MW23702_3275", linkKey: "genres.open" },
      { key: "derge", count: 0, href: "/show/bdr:MW23703_3871", linkKey: "genres.open" },
      { key: "dpebsdur", count: 0, href: "/show/bdr:MW1PD95844_3099", linkKey: "genres.open" },
      { key: "tashichophel", count: 0, href: "/show/bdr:MW1NLM3964", linkKey: "genres.open" },
      { key: "tashichophel2", count: 0, href: "/show/bdr:MW1NLM2091", linkKey: "genres.open" },
      { key: "buryat", count: 0, href: "/show/bdr:MW1NLM2814", linkKey: "genres.open" },
      { key: "nlmms", count: 0, href: "/show/bdr:MW1NLM2157", linkKey: "genres.open" },
      { key: "nlm708", count: 0, href: "/show/bdr:MW1NLM708", linkKey: "genres.open" },
      { key: "nlm3945", count: 0, href: "/show/bdr:MW1NLM3945", linkKey: "genres.open" },
      { key: "nlm4153", count: 0, href: "/show/bdr:MW1NLM4153", linkKey: "genres.open" },
      { key: "tashilhunpo", count: 0, href: "/show/bdr:MW3CN3114", linkKey: "genres.open" },
      { key: "lokesh", count: 0, href: "/show/bdr:MW3CN1560", linkKey: "genres.open" },
      { key: "print1801", count: 0, href: "/show/bdr:MW4CZ301801", linkKey: "genres.open" },
      { key: "print43901", count: 0, href: "/show/bdr:MW8LS43901", linkKey: "genres.open" },
      { key: "xining", count: 0, href: "/show/bdr:MW21971", linkKey: "genres.open" },
      { key: "delhi1985", count: 0, href: "/show/bdr:MW8LS76581", linkKey: "genres.open" },
      { key: "bylakuppe", count: 0, href: "/show/bdr:MW8LS76623", linkKey: "genres.open" },
      { key: "delhi2011", count: 0, href: "/show/bdr:MW8LS76622", linkKey: "genres.open" },
      { key: "dharamsala2020", count: 0, href: "/show/bdr:MW3KG198", linkKey: "genres.open" },
    ],
    plates: [
      { mw: "MW1KG13126_5272", file: "plate-01.jpg", span: 6, height: 240 },
      { mw: "MW2KG5015_4061", file: "plate-02.jpg", span: 3, height: 220 },
      { mw: "MW4CZ301801", file: "plate-03.jpg", span: 3, height: 220 },
      { mw: "MW1NLM2091", file: "plate-04.jpg", span: 3, height: 260 },
      { mw: "MW8LS43901", file: "plate-05.jpg", span: 3, height: 260 },
      { mw: "MW23703_3871", file: "plate-06.jpg", span: 6, height: 240 },
    ],
  },
  {
    // The Vessantara Jātaka in Khmer: the work bdr:WA1FEMC050001, 159 palm-leaf
    // manuscripts of the FEMC collection (no dates or places recorded). Objects
    // in scripts/exhibitions/vessantara.json.
    slug: "vessantara",
    kind: "work",
    collection: "/osearch/associated/WA1FEMC050001/search",
    hero: "hero.jpg",
    // A leaf of Khmer script, so the band shows the writing
    slide: { file: "slide.jpg", position: "center center" },
    facts: ["copies", "online", "sections", "twice"],
    // One bundle of a Mahājātaka in thirteen: its lacquered cover, title leaf, a written leaf
    sequence: { mw: "MW1FEMC040012", count: 613, files: ["seq-1.jpg", "seq-2.jpg", "seq-3.jpg"] },
    noteParagraphs: 4,
    credits: ["work", "copies", "partners"],
    genres: [
      { key: "set12", count: 0, href: "/show/bdr:MW1FEMC040012", linkKey: "genres.open" },
      { key: "set13", count: 0, href: "/show/bdr:MW1FEMC040013", linkKey: "genres.open" },
      { key: "set14", count: 0, href: "/show/bdr:MW1FEMC040014", linkKey: "genres.open" },
      { key: "colour19", count: 0, href: "/show/bdr:MW1FEMC030019", linkKey: "genres.open" },
      { key: "film", count: 0, href: "/show/bdr:MW1FEMC010001", linkKey: "genres.open" },
      { key: "pali1", count: 0, href: "/show/bdr:MW1FEMC011323", linkKey: "genres.open" },
      { key: "pali2", count: 0, href: "/show/bdr:MW1FEMC011324", linkKey: "genres.open" },
      { key: "himavanta", count: 0, href: "/show/bdr:MW1FEMC034323", linkKey: "genres.open" },
      { key: "sixroyals", count: 0, href: "/show/bdr:MW1FEMC034319", linkKey: "genres.open" },
    ],
    plates: [
      { mw: "MW1FEMC040012", caption: "leaf", file: "plate-01.jpg", span: 6, height: 230 },
      { mw: "MW1FEMC040014", file: "plate-02.jpg", span: 3, height: 210 },
      { mw: "MW1FEMC040016", file: "plate-03.jpg", span: 3, height: 210 },
      { mw: "MW1FEMC011323", caption: "card", file: "plate-04.jpg", span: 3, height: 300 },
      { mw: "MW1FEMC011323", caption: "pali", file: "plate-05.jpg", span: 3, height: 300 },
      { mw: "MW1FEMC040012", caption: "title", file: "plate-06.jpg", span: 6, height: 170 },
    ],
  },
  {
    // The Mañjuśrī-nāmasaṃgīti in Sanskrit and Tibetan: the works bdr:WA22003
    // (Sanskrit, 7 instances) and bdr:WA0RK0360 (Tibetan, 33), which BDRC links
    // as parallels, and the copies at the National Library of Mongolia. Objects
    // in scripts/exhibitions/namasamgiti.json.
    slug: "namasamgiti",
    kind: "work",
    collection: "/osearch/associated/WA0RK0360/search",
    hero: "hero.jpg",
    // A page of Sanskrit in Newar script, so the band shows the writing
    slide: { file: "slide.jpg", position: "center center" },
    facts: ["editions", "scripts", "kangyurs", "mongolia"],
    // A Mongolian print: its paper cover, a woodcut of Mañjuśrī, the first page
    sequence: { mw: "MW1NLM1927", count: 223, files: ["seq-1.jpg", "seq-2.jpg", "seq-3.jpg"] },
    noteParagraphs: 4,
    credits: ["work", "editions", "sources"],
    genres: [
      { key: "newar", count: 0, href: "/show/bdr:MW1NPL186", linkKey: "genres.open" },
      { key: "devanagari", count: 0, href: "/show/bdr:MW1NPL30", linkKey: "genres.open" },
      { key: "ranjana", count: 0, href: "/show/bdr:MW1NPL132", linkKey: "genres.open" },
      { key: "eap1865", count: 0, href: "/show/bdr:MWEAP676-1-14", linkKey: "genres.record" },
      { key: "lithang", count: 0, href: "/show/bdr:MW4CZ7445_0349", linkKey: "genres.open" },
      { key: "narthang", count: 0, href: "/show/bdr:MW22703_0362", linkKey: "genres.open" },
      { key: "derge", count: 0, href: "/show/bdr:MW4CZ5369_0360", linkKey: "genres.open" },
      { key: "peking", count: 0, href: "/show/bdr:MW1PD96684_0002", linkKey: "genres.open" },
      { key: "urga", count: 0, href: "/show/bdr:MW1BL4_0362", linkKey: "genres.open" },
      { key: "chone", count: 0, href: "/show/bdr:MW1PD96685_0001", linkKey: "genres.open" },
      { key: "lhasa", count: 0, href: "/show/bdr:MW26071_0369", linkKey: "genres.open" },
      { key: "stog", count: 0, href: "/show/bdr:MW22083_0427", linkKey: "genres.open" },
      { key: "phugdrag", count: 0, href: "/show/bdr:MW1KG13607_0410", linkKey: "genres.open" },
      { key: "shelkar", count: 0, href: "/show/bdr:MW3CN981_0335", linkKey: "genres.open" },
      { key: "bardan", count: 0, href: "/show/bdr:MW8LS15931_0001_1", linkKey: "genres.open" },
      { key: "nlm1927", count: 0, href: "/show/bdr:MW1NLM1927", linkKey: "genres.open" },
      { key: "nlm2124", count: 0, href: "/show/bdr:MW1NLM2124", linkKey: "genres.open" },
    ],
    plates: [
      { mw: "MW1NPL186", file: "plate-01.jpg", span: 6, height: 260 },
      { mw: "MW1NPL132", file: "plate-02.jpg", span: 3, height: 320, position: "center top" },
      { mw: "MW1NPL30", file: "plate-03.jpg", span: 3, height: 320 },
      { mw: "MW4CZ7445_0349", file: "plate-04.jpg", span: 6, height: 230 },
      { mw: "MW1NLM2124", file: "plate-05.jpg", span: 3, height: 230 },
      { mw: "MW3CN20612_0360", file: "plate-06.jpg", span: 3, height: 230 },
    ],
  },
  {
    // The Perfection of Wisdom in Eight Thousand Lines: the work bdr:WA1KG15578
    // and its 25 instances. Objects in scripts/exhibitions/brgyad-stong.json.
    slug: "brgyad-stong",
    kind: "work",
    collection: "/osearch/associated/WA1KG15578/search",
    hero: "hero.jpg",
    slide: { file: "slide.jpg", position: "center center" },
    facts: ["editions", "manuscripts", "gold", "mongolia"],
    // An illuminated manuscript from the National Library of Mongolia
    sequence: { mw: "MW1NLM2723", count: 638, files: ["seq-1.jpg", "seq-2.jpg", "seq-3.jpg"] },
    noteParagraphs: 4,
    credits: ["work", "editions", "sources"],
    genres: [
      { key: "stagna", count: 0, href: "/show/bdr:MW4CZ45310", linkKey: "genres.open" },
      { key: "ltwa2289", count: 0, href: "/show/bdr:MW1LT2289", linkKey: "genres.open" },
      { key: "ltwa2278", count: 0, href: "/show/bdr:MW1LT2278", linkKey: "genres.open" },
      { key: "ltwa2291", count: 0, href: "/show/bdr:MW1LT2291", linkKey: "genres.open" },
      { key: "nlm2723", count: 0, href: "/show/bdr:MW1NLM2723", linkKey: "genres.open" },
      { key: "nlm2730", count: 0, href: "/show/bdr:MW1NLM2730", linkKey: "genres.open" },
      { key: "nlm937", count: 0, href: "/show/bdr:MW1NLM937", linkKey: "genres.open" },
      { key: "nlm2724", count: 0, href: "/show/bdr:MW1NLM2724", linkKey: "genres.open" },
      { key: "nlm2739", count: 0, href: "/show/bdr:MW1NLM2739", linkKey: "genres.open" },
      { key: "pekingyellow", count: 0, href: "/show/bdr:MW1NLM2754", linkKey: "genres.open" },
      { key: "pekinggushri", count: 0, href: "/show/bdr:MW1NLM2727", linkKey: "genres.open" },
      { key: "pekingprint", count: 0, href: "/show/bdr:MW1NLM2722", linkKey: "genres.open" },
      { key: "peking74190", count: 0, href: "/show/bdr:MW4CZ74190", linkKey: "genres.open" },
      { key: "derge", count: 0, href: "/show/bdr:MW4CZ73905", linkKey: "genres.open" },
      { key: "labrang", count: 0, href: "/show/bdr:MW1KG21993", linkKey: "genres.open" },
      { key: "lhasa", count: 0, href: "/show/bdr:MW1KG15578", linkKey: "genres.open" },
      { key: "delhi", count: 0, href: "/show/bdr:MW8LS66409", linkKey: "genres.open" },
      { key: "taiwan", count: 0, href: "/show/bdr:MW4CZ369345", linkKey: "genres.open" },
      { key: "dharma", count: 0, href: "/show/bdr:MW3KG1136", linkKey: "genres.open" },
    ],
    plates: [
      { mw: "MW1LT2289", file: "plate-01.jpg", span: 6, height: 260 },
      { mw: "MW1NLM937", file: "plate-02.jpg", span: 3, height: 230 },
      { mw: "MW1NLM2724", file: "plate-03.jpg", span: 3, height: 230 },
      { mw: "MW1NLM2754", file: "plate-04.jpg", span: 3, height: 260 },
      { mw: "MW1KG15578", file: "plate-05.jpg", span: 3, height: 260 },
      { mw: "MW3KG1136", file: "plate-06.jpg", span: 6, height: 240 },
    ],
  },
]

/** The exhibitions shown in the band, on /exhibitions and in the doors, in order. */
export const LISTED_EXHIBITIONS = EXHIBITIONS.filter((e) => !e.hidden)

export const exhibitionBySlug = (slug: string | undefined) =>
  EXHIBITIONS.find((e) => e.slug === slug)
