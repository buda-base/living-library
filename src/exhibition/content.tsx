// oxlint-disable react/only-export-components -- data module, not components:
// the captions below carry <em>, which makes the linter read this as a component
// file. gettingStarted/pages.tsx is the same kind of file.
import type { ReactElement, ReactNode } from "react"
import type { TFunction } from "i18next"
import { Trans } from "react-i18next"

import { img } from "./links"

/*
 * Content of the Fragile Palm Leaves exhibition, ported from
 * mockups/FPL Exhibition mockup/.
 *
 * Everything here is real. Objects come from BDRC's collection bdr:PR1FPL01
 * ("Fragile Palm Leaves Project Collection", 11,192 scanned bundles); captions
 * quote the catalogue's own biblioNote field; the figures were counted over all
 * 11,192 records by scripts/fpl-harvest.mjs, and the images were pulled from
 * iiif.bdrc.io by scripts/fpl-assets.mjs (see scripts/fpl-selection.json for the
 * object list and mockups/FPL Exhibition mockup/README-SOURCES.txt).
 *
 * Shelfmarks shown are the manuscript records (MW…), which is what a citation
 * should point at; the image instances (W…, same number) carry the scans. Library
 * links are plain paths, not https://library-dev.bdrc.io/… — BUDA shares this
 * origin (see README).
 *
 * STILL TO SETTLE, as in the mockup: all running text is a first draft written
 * from BDRC's published sources, not by a curator, and the curator credit, the
 * publication date and the rights line are unconfirmed.
 *
 * Translation: the copy is built from `t`, bound to the "exhibition" namespace
 * (src/i18n/locales/exhibition/<lang>.json, loaded on demand); the chapter titles
 * and the nav label stay in the default bundle, shared with the landing page.
 * Plain strings use t("…"); a phrase carrying markup uses rich(), so the
 * translator sees the whole sentence with its tags. Shelfmarks, links, image
 * paths and the Pali/Burmese titles of the objects are not translated.
 */

export type ExhT = TFunction<"exhibition">

/** Tags a translation may use without the page naming them. */
const MARKUP: Record<string, ReactElement> = { strong: <strong />, em: <em />, i: <i />, br: <br /> }

/**
 * A translated phrase with markup. <strong>, <em>, <i>, <br/> work as they are;
 * any other tag must be named in `components`.
 */
export const rich = (t: ExhT, key: string, components?: Record<string, ReactElement>) => (
  <Trans t={t} i18nKey={key} components={{ ...MARKUP, ...components }} />
)

export type Fact = { value: string; label: string }
export type Row = { label: string; value: string }

/** One frame of a full-bleed opening sequence. */
export type SeqImage = { src: string; alt: string; caption: ReactNode; num: number }

export type Sequence = {
  mw: string
  /** Comment for maintainers, not rendered. */
  note: string
  images: SeqImage[]
  all: string
}

export type Plate = {
  mw: string
  src: string
  alt: string
  caption: ReactNode
  /** Columns out of six, and the tile height that keeps the crop light. */
  span: number
  height: number
}

const fact = (t: ExhT, key: string): Fact => ({
  value: t(`${key}.value`),
  label: t(`${key}.label`),
})

const row = (t: ExhT, key: string): Row => ({ label: t(`${key}.label`), value: t(`${key}.value`) })

/**
 * The opening sequence of one object: images 1…n of its instance, their alt and
 * caption under `${key}.img1`, `${key}.img2`…
 */
const sequence = (
  t: ExhT,
  key: string,
  { mw, note, count, files }: { mw: string; note: string; count: number; files: string[] },
): Sequence => ({
  mw,
  note,
  all: t("common.allImages", { count, mw }),
  images: files.map((file, i) => ({
    num: i + 1,
    src: img(file),
    alt: t(`${key}.img${i + 1}.alt`),
    caption: rich(t, `${key}.img${i + 1}.caption`),
  })),
})

/* ---- entry page --------------------------------------------------------- */

export const entryContent = (t: ExhT) => ({
  heroFacts: ["online", "library", "period", "held"].map((k) => fact(t, `entry.facts.${k}`)),

  credits: ["collection", "digitization", "funding", "objects"].map((k) =>
    row(t, `entry.credits.${k}`),
  ),

  chapters: [
    { num: "I", key: "making", href: "#chapter-1" },
    { num: "II", key: "plates", href: "#chapter-2" },
    { num: "III", key: "pali", href: "/exhibition/pali" },
    { num: "IV", key: "skilling", href: "/exhibition/skilling" },
  ].map(({ num, key, href }) => ({
    num,
    title: t(`entry.chapters.${key}.title`),
    blurb: t(`entry.chapters.${key}.blurb`),
    href,
  })),

  /** Counted from the catalogue's biblioNote field (10,395 bundles carry one). */
  materials: [
    "gilded",
    "redLacquer",
    "vermilion",
    "teak",
    "printedCotton",
    "cottonRibbon",
    "silkRibbon",
    "thayo",
  ].map((k) => t(`entry.making.materials.${k}`)),

  /** Coordinates read off /assets/fpl/anatomy-leaf.jpg (MW1FPL3984, img. 7). */
  hotspots: [
    { num: 1, top: "48%", left: "32%", key: "stringHole" },
    { num: 2, top: "22%", left: "15%", key: "script" },
    { num: 3, top: "50%", left: "4%", key: "unwrittenEnd" },
    { num: 4, top: "45%", left: "95%", key: "edge" },
  ].map(({ key, ...spot }) => ({
    ...spot,
    title: t(`entry.closer.hotspots.${key}.title`),
    text: t(`entry.closer.hotspots.${key}.text`),
  })),

  sequence: sequence(t, "entry.sequence", {
    mw: "MW1FPL1006",
    note: "The first four images of W1FPL1006, each served at full resolution (/full/max).",
    count: 252,
    files: ["front-entry-1.jpg", "front-entry-2.jpg", "front-entry-3.jpg", "front-entry-4.jpg"],
  }),

  /** In display order: key plate1… in the bundle; the files keep the mockup's numbers. */
  plates: (
    [
      ["MW1FPL1245", "plate-01.jpg", 3, 260],
      ["MW1FPL10548", "plate-02.jpg", 3, 260],
      ["MW1FPL1300", "plate-03.jpg", 3, 220],
      ["MW1FPL3550", "plate-04.jpg", 3, 220],
      ["MW1FPL10683", "plate-05.jpg", 4, 250],
      ["MW1FPL7037", "plate-06.jpg", 2, 250],
      ["MW1FPL2058", "plate-09.jpg", 6, 300],
      ["MW1FPL10738", "plate-07.jpg", 3, 200],
      ["MW1FPL4560", "plate-08.jpg", 3, 200],
      ["MW1FPL10197", "plate-10.jpg", 2, 160],
      ["MW1FPL3984", "plate-11.jpg", 2, 160],
      ["MW1FPL3300", "plate-12.jpg", 2, 160],
    ] as const
  ).map(
    ([mw, file, span, height], i): Plate => ({
      mw,
      src: img(file),
      alt: t(`entry.plates.plate${i + 1}.alt`),
      caption: rich(t, `entry.plates.plate${i + 1}.caption`),
      span,
      height,
    }),
  ),
})

/* ---- chapter III -------------------------------------------------------- */

export const paliContent = (t: ExhT) => ({
  meta: ["objects", "script", "titles", "support", "status"].map((k) => row(t, `pali.meta.${k}`)),

  /*
   * Counted by title keyword over all 11,192 records. A bundle carrying both a root
   * text and its gloss appears in both rows, so these do not sum to the collection
   * total. DRAFT: the notes need a philologist's review. The genre names are Pali
   * terms and are not translated.
   */
  genres: [
    { name: "Nissaya", key: "nissaya" },
    { name: "Pāṭh", key: "path" },
    { name: "Aṭṭhakathā", key: "atthakatha" },
    { name: "Ṭīkā", key: "tika" },
    { name: "Kaccāyana", key: "kaccayana" },
    { name: "Kammavācā", key: "kammavaca" },
  ].map(({ name, key }) => ({
    name,
    role: t(`pali.genres.${key}.role`),
    count: t(`pali.genres.${key}.count`),
    note: t(`pali.genres.${key}.note`),
  })),

  sequence: sequence(t, "pali.sequence", {
    mw: "MW1FPL1483",
    note: "Images 1 to 5 of W1FPL1483 (img. 4 is the opening leaves).",
    count: 34,
    files: ["front-ch3-1.jpg", "front-ch3-2.jpg", "front-ch3-3.jpg", "front-ch3-4.jpg", "front-ch3-5.jpg"],
  }),

  /** The titles are the catalogue's own, in transliteration or Burmese script. */
  objects: [
    { mw: "MW1FPL10197", file: "ch3-02.jpg", key: "patipath", title: "paṭipaṭh kyaṇ̇ cañ" },
    { mw: "MW1FPL3984", file: "ch3-03.jpg", key: "sut", title: "sut pādheyya pāḷi-tō" },
    { mw: "MW1FPL2058", file: "ch3-04.jpg", key: "kammava", title: "kammavā ganthi" },
    { mw: "MW1FPL1245", file: "ch3-05.jpg", key: "vinaya", title: "ဝိနယမဟာဝဂ္ဂပါဠိ" },
    { mw: "MW1FPL1300", file: "ch3-06.jpg", key: "kankha", title: "kaṅkhā kyam: tak" },
    { mw: "MW1FPL3300", file: "ch3-07.jpg", key: "bhuridat", title: "bhūridāt jāt nissya" },
  ].map(({ mw, file, key, title }) => ({
    mw,
    src: img(file),
    alt: t(`pali.objects.${key}.alt`),
    title,
    meta: t(`pali.objects.${key}.meta`),
  })),
})

/* ---- chapter IV --------------------------------------------------------- */

const BLOG = "https://www.bdrc.io/blog"

export const ANNOUNCEMENT_ARTICLE = `${BLOG}/2017/03/27/announcing-the-fragile-palm-leaves-digitization-project/`
export const GILT_ARTICLE = `${BLOG}/2018/02/12/the-gilt-manuscripts-of-the-fragile-palm-leaves-collection/`
const SCHOLARS_ARTICLE = `${BLOG}/2022/03/29/what-the-buddhist-digital-archives-offers-scholars-a-case-study-in-pali-literature/`

export const skillingContent = (t: ExhT) => ({
  facts: ["library", "online", "kept", "since"].map((k) => fact(t, `skilling.facts.${k}`)),

  sequence: sequence(t, "skilling.sequence", {
    mw: "MW1FPL1311",
    note: "The first three images of W1FPL1311, in the order the archive shoots an object.",
    count: 37,
    files: ["front-ch4-1.jpg", "front-ch4-2.jpg", "front-ch4-3.jpg"],
  }),

  /*
   * From bdrc.io/blog (2017-03-27, 2018-02-12) and the collection note. The
   * Foundation's founding year is TO CONFIRM with FPL.
   */
  timeline: ["kengtung", "foundation", "lumbini", "bdrc", "committee", "today"].map((k) => ({
    year: t(`skilling.timeline.${k}.year`),
    title: t(`skilling.timeline.${k}.title`),
    text: t(`skilling.timeline.${k}.text`),
  })),

  articles: [
    {
      key: "announcement",
      href: ANNOUNCEMENT_ARTICLE,
      src: img("process-scanning-station.jpg"),
      alt: t("common.scanningStationAlt"),
    },
    {
      key: "gilt",
      href: GILT_ARTICLE,
      src: img("kammavaca-folios.jpg"),
      alt: t("skilling.readOn.gilt.alt"),
    },
    {
      key: "scholars",
      href: SCHOLARS_ARTICLE,
      src: img("ch3-05.jpg"),
      alt: t("skilling.readOn.scholars.alt"),
    },
  ].map(({ key, ...article }) => ({
    ...article,
    kicker: t(`skilling.readOn.${key}.kicker`),
    title: t(`skilling.readOn.${key}.title`),
    blurb: t(`skilling.readOn.${key}.blurb`),
  })),
})
