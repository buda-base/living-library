// oxlint-disable react/only-export-components -- data module, not components:
// the captions below carry <em>, which makes the linter read this as a component
// file. gettingStarted/pages.tsx is the same kind of file.
import type { ReactNode } from "react"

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
 * English only, like the rest of the long-form copy on the site: the i18n bundles
 * carry the page titles and the nav label, not this.
 */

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

/* ---- entry page --------------------------------------------------------- */

export const HERO_FACTS: Fact[] = [
  { value: "11,192", label: "Bundles online" },
  { value: "≈22,000", label: "Manuscripts in the FPL library" },
  { value: "18th–19th c.", label: "Most of the collection" },
  { value: "Nonthaburi", label: "Where it is held" },
]

export const CREDITS: Row[] = [
  { label: "Collection", value: "Fragile Palm Leaves Foundation, Nonthaburi" },
  { label: "Digitization", value: "BDRC, since 2016" },
  {
    label: "Funding",
    value: "Khyentse Foundation; British Library EAP & Arcadia (300 bundles)",
  },
  { label: "Objects on show", value: "12 of 11,192" },
]

export const CHAPTERS = [
  { num: "I", title: "Making a bundle", blurb: "Palm, stylus, gilding, cord.", href: "#chapter-1" },
  {
    num: "II",
    title: "The plates",
    blurb: "Twelve objects, as photographed.",
    href: "#chapter-2",
  },
  {
    num: "III",
    title: "Pali in Burmese script",
    blurb: "Root texts and their nissaya.",
    href: "/exhibition/pali",
  },
  {
    num: "IV",
    title: "The Skilling Collection",
    blurb: "From a Kengtung market to an open archive.",
    href: "/exhibition/skilling",
  },
]

/** Counted from the catalogue's biblioNote field (10,395 bundles carry one). */
export const MATERIALS = [
  "Gilded leaves · 8,116",
  "Red lacquer covers · 7,164",
  "Vermilion band · 5,818",
  "Teak covers · 2,933",
  "Printed cotton wrapper · 2,631",
  "Woven cotton ribbon · 2,497",
  "Woven silk ribbon · 646",
  "Thayo relief lacquer · 180",
]

/** Coordinates read off /assets/fpl/anatomy-leaf.jpg (MW1FPL3984, img. 7). */
export const HOTSPOTS = [
  {
    num: 1,
    top: "48%",
    left: "32%",
    title: "String hole",
    text: "Two holes per leaf, at a third and two thirds of its length. The cord runs through them and the stack is bound between covers.",
  },
  {
    num: 2,
    top: "22%",
    left: "15%",
    title: "Incised script",
    text: "Burmese round letters, cut with a stylus — the curves keep the point from splitting the grain. Soot and oil blacken the cuts.",
  },
  {
    num: 3,
    top: "50%",
    left: "4%",
    title: "The unwritten end",
    text: "Text stops short of the edge. This is where the leaf is held, and where wear shows first.",
  },
  {
    num: 4,
    top: "45%",
    left: "95%",
    title: "Lacquered edge",
    text: "Black and red lacquer on the edges, matching the covers — recorded in the catalogue as this bundle's finish.",
  },
]

export const ENTRY_SEQUENCE: Sequence = {
  mw: "MW1FPL1006",
  note: "The first four images of W1FPL1006, each served at full resolution (/full/max).",
  all: "All 252 images of MW1FPL1006 →",
  images: [
    {
      num: 1,
      src: img("front-entry-1.jpg"),
      alt: "The bundle tied shut, gilded edges banded with vermilion, its ribbon coiled on top beside the archive's card",
      caption:
        "Tied as it arrived: cord over red lacquer covers, gilded leaves banded with vermilion, the woven ribbon coiled on top — and the archive's own card, which stays in frame.",
    },
    {
      num: 2,
      src: img("front-entry-2.jpg"),
      alt: "The two red lacquer covers, outer faces, with a cotton band around the middle",
      caption:
        "The covers, outer faces: red lacquer, held by the plain cotton band the catalogue records with them.",
    },
    {
      num: 3,
      src: img("front-entry-3.jpg"),
      alt: "The top cover and a plain leaf, both carrying a purple ink-pad stamp",
      caption:
        "An ink-pad stamp, on the cover and again on a spare leaf, names where the manuscript lived: Ū: Nandathaya, Veluvan monastery, Shwebo.",
    },
    {
      num: 4,
      src: img("front-entry-4.jpg"),
      alt: "Two gilded leaves incised with Burmese script",
      caption: (
        <>
          Then the text itself — <em>abhidhammatthasaṅgaha pāṭh</em>, incised in Burmese letters on
          gilded palm leaf.
        </>
      ),
    },
  ],
}

export const PLATES: Plate[] = [
  {
    mw: "MW1FPL1245",
    src: img("plate-01.jpg"),
    alt: "Bundle wrapped in printed cotton, white flowers on red, with its inscribed silk ribbon",
    caption:
      "A multiple-text manuscript in its wrapper: white flowers on red, doubled with bluish leaf motifs. The silk ribbon, inscribed, runs 433 cm.",
    span: 3,
    height: 260,
  },
  {
    mw: "MW1FPL10548",
    src: img("plate-02.jpg"),
    alt: "Indigo floral wrapper with an orange woven ribbon laid across it",
    caption: (
      <>
        Woven cotton floral patterns sewn onto a coarse cotton ground — the wrapper of{" "}
        <em>anusandhikkamadīpaka</em>.
      </>
    ),
    span: 3,
    height: 260,
  },
  {
    mw: "MW1FPL1300",
    src: img("plate-03.jpg"),
    alt: "Wrapper printed in a pink and white zig-zag, with a coiled ribbon",
    caption:
      "White and pink squares in a zig-zag, doubled with golden-green and purple velvet; badly damaged. Ribbon 285 cm.",
    span: 3,
    height: 220,
  },
  {
    mw: "MW1FPL3550",
    src: img("plate-04.jpg"),
    alt: "Dark floral wrapper with a pink and red inscribed ribbon",
    caption:
      "Printed cotton over woven silk, catalogued “in prestine condition”. Inscribed silk ribbon, 465 cm.",
    span: 3,
    height: 220,
  },
  {
    mw: "MW1FPL10683",
    src: img("plate-05.jpg"),
    alt: "Checked cloth wrapper with a purple cord coiled on top",
    caption:
      "A wrapper of woven cotton checks. The fly title piece — the strip naming the text — belongs to this bundle, which is not always the case.",
    span: 4,
    height: 250,
  },
  {
    mw: "MW1FPL7037",
    src: img("plate-06.jpg"),
    alt: "Pale wrapper crossed by a red ribbon woven with Burmese lettering",
    caption:
      "A 140 cm fragment of an inscribed ribbon — the text woven into the binding itself.",
    span: 2,
    height: 250,
  },
  {
    mw: "MW1FPL2058",
    src: img("plate-09.jpg"),
    alt: "Two red lacquered wooden covers, glossy, pierced by string holes",
    caption: (
      <>
        The covers of a <em>kammavā ganthi</em>, opened: red lacquer, and the two holes that take
        the cord. Inside, gilded leaves with a vermilion band.
      </>
    ),
    span: 6,
    height: 300,
  },
  {
    mw: "MW1FPL10738",
    src: img("plate-07.jpg"),
    alt: "Bundle with gilded leaf edges and a vermilion band, tied shut",
    caption:
      "Teak covers gilded and banded with vermilion, black lacquer inside. Four unidentified Pali-Burmese leaves were found in the bundle.",
    span: 3,
    height: 200,
  },
  {
    mw: "MW1FPL4560",
    src: img("plate-08.jpg"),
    alt: "Gilded bundle with its woven ribbon coiled beside it",
    caption:
      "Gilded leaves with a vermilion band, and the decorated cotton ribbon coiled where the photographer left it.",
    span: 3,
    height: 200,
  },
  {
    mw: "MW1FPL10197",
    src: img("plate-10.jpg"),
    alt: "Bundle with red lacquer covers and gold spray-painted leaves",
    caption: "Gold spray-painted leaves; the titles written in white paint on the top cover.",
    span: 2,
    height: 160,
  },
  {
    mw: "MW1FPL3984",
    src: img("plate-11.jpg"),
    alt: "Bundle with black lacquered leaves and a plain cotton ribbon",
    caption:
      "Black and red lacquer on leaves and edges, plain woven cotton ribbon — the bundle whose leaf is shown above.",
    span: 2,
    height: 160,
  },
  {
    mw: "MW1FPL3300",
    src: img("plate-12.jpg"),
    alt: "An orange woollen ribbon coiled on a red printed cotton wrapper with white flowers",
    caption: (
      <>
        An orange woollen ribbon, coiled on the printed cotton wrapper it ties — four Jātaka stories
        in <em>nissaya</em>.
      </>
    ),
    span: 2,
    height: 160,
  },
]

/* ---- chapter III -------------------------------------------------------- */

export const PALI_META: Row[] = [
  { label: "Objects in chapter", value: "6 of 11,192 bundles" },
  {
    label: "Script",
    value: "Burmese (ScriptMymr) — 4,698 records say so, none says otherwise",
  },
  { label: "Titles", value: "8,823 in Pali transliteration, 1,529 in Burmese script" },
  { label: "Support", value: "Palm leaf — 10,341 bundles; 2 on paper" },
  { label: "Catalogue status", value: "10,352 of 11,192 titled; 10,395 described" },
]

/*
 * Counted by title keyword over all 11,192 records. A bundle carrying both a root
 * text and its gloss appears in both rows, so these do not sum to the collection
 * total. DRAFT: the notes need a philologist's review.
 */
export const GENRES = [
  {
    name: "Nissaya",
    role: "Pali, glossed into Burmese",
    count: "2,662 bundles",
    note: "The Pali is cut into short phrases, each followed by its Burmese equivalent. Not a crib but the standard form of monastic study — the largest single category in the collection.",
  },
  {
    name: "Pāṭh",
    role: "Root text",
    count: "1,585 bundles",
    note: "The text alone, without gloss or commentary. Often the volume a nissaya was copied against.",
  },
  {
    name: "Aṭṭhakathā",
    role: "Commentary",
    count: "1,125 bundles",
    note: "The classical commentaries. Spelled two ways in the catalogue (aṭṭhakathā, aṭhakathā) — both are counted here.",
  },
  {
    name: "Ṭīkā",
    role: "Sub-commentary",
    count: "944 bundles",
    note: "Commentary on the commentary; the layer where Burmese scholastic work of the 17th–19th centuries is found.",
  },
  {
    name: "Kaccāyana",
    role: "Grammar",
    count: "700 bundles",
    note: "The Pali grammar of Kaccāyana and its sandhi sections — the apparatus a student met before the canon.",
  },
  {
    name: "Kammavācā",
    role: "Monastic ritual",
    count: "27 titles",
    note: "Ordination and other formal acts. BDRC counts over a hundred kammavācā in the wider FPL holdings; these are the ones the catalogue names as such.",
  },
]

export const PALI_SEQUENCE: Sequence = {
  mw: "MW1FPL1483",
  note: "Images 1 to 5 of W1FPL1483 (img. 4 is the opening leaves).",
  all: "All 34 images of MW1FPL1483 →",
  images: [
    {
      num: 1,
      src: img("front-ch3-1.jpg"),
      alt: "The bundle tied with a ribbon woven with Burmese letters, a second striped ribbon laid below",
      caption:
        "Tied with its own text: the shorter ribbon is woven with Burmese lettering, the longer striped piece lies below it. The catalogue counts them as one ribbon cut in two — 41 cm and 95 cm, the inscription on the shorter.",
    },
    {
      num: 2,
      src: img("front-ch3-2.jpg"),
      alt: "Two broad covers in glossy red lacquer, each pierced twice",
      caption:
        "The covers: broad red lacquer, unornamented, pierced twice for the cord that holds the leaves.",
    },
    {
      num: 3,
      src: img("front-ch3-3.jpg"),
      alt: "The top cover and a pale board inscribed in ink, a pink cord threaded through the string hole",
      caption:
        "Under the cover, a board inscribed by hand in Burmese, with a pink cord still threaded through the string hole.",
    },
    {
      num: 4,
      src: img("front-ch3-4.jpg"),
      alt: "The opening leaves, text beginning after a blank left end, a pink cord still threaded through",
      caption:
        "The opening leaves, the pink cord still threaded through them. The text starts only after the blank left end — the part of the leaf that is held.",
    },
    {
      num: 5,
      src: img("front-ch3-5.jpg"),
      alt: "Two very broad gilded palm leaves incised with unusually large Burmese script",
      caption: (
        <>
          “Very large and broad gilded leaves, large script” — the catalogue's own words for{" "}
          <em>suddhan kammavā</em>, a text of 34 images in all.
        </>
      ),
    },
  ],
}

export const PALI_OBJECTS = [
  {
    mw: "MW1FPL10197",
    src: img("ch3-02.jpg"),
    alt: "A gold spray-painted leaf incised with Burmese script",
    title: "paṭipaṭh kyaṇ̇ cañ",
    meta: "Burmese script · 631 images · gold spray-painted leaves",
  },
  {
    mw: "MW1FPL3984",
    src: img("ch3-03.jpg"),
    alt: "A lacquered palm leaf densely incised with Burmese round script",
    title: "sut pādheyya pāḷi-tō",
    meta: "Burmese script · 489 images · black and red lacquered leaves",
  },
  {
    mw: "MW1FPL2058",
    src: img("ch3-04.jpg"),
    alt: "A gilded leaf from a kammavā manuscript",
    title: "kammavā ganthi",
    meta: "Burmese script · 204 images · one of 27 kammavācā titles here",
  },
  {
    mw: "MW1FPL1245",
    src: img("ch3-05.jpg"),
    alt: "Two gilded leaves of a Vinaya text",
    title: "ဝိနယမဟာဝဂ္ဂပါဠိ",
    meta: "Burmese script · 327 images · multiple-text manuscript",
  },
  {
    mw: "MW1FPL1300",
    src: img("ch3-06.jpg"),
    alt: "A gilded leaf of the Kaṅkhāvitaraṇī",
    title: "kaṅkhā kyam: tak",
    meta: "Burmese script · 253 images · gilded leaves, teak covers",
  },
  {
    mw: "MW1FPL3300",
    src: img("ch3-07.jpg"),
    alt: "Two palm leaves densely incised with Burmese script",
    title: "bhūridāt jāt nissya",
    meta: "Burmese script · 303 images · four Jātaka stories, glossed",
  },
]

/* ---- chapter IV --------------------------------------------------------- */

export const SKILLING_FACTS: Fact[] = [
  { value: "≈22,000", label: "Manuscripts in the library" },
  { value: "11,192", label: "Bundles online" },
  { value: "Nonthaburi", label: "Where it is kept" },
  { value: "Since 2016", label: "BDRC digitization" },
]

export const SKILLING_SEQUENCE: Sequence = {
  mw: "MW1FPL1311",
  note: "The first three images of W1FPL1311, in the order the archive shoots an object.",
  all: "All 37 images of MW1FPL1311 →",
  images: [
    {
      num: 1,
      src: img("front-ch4-1.jpg"),
      alt: "The bundle tied shut, its striped silk ribbon laid out beside it",
      caption:
        "The bundle as it comes off the shelf, with its woven silk ribbon unwound beside it — bands of yellow, green, red and white.",
    },
    {
      num: 2,
      src: img("front-ch4-2.jpg"),
      alt: "The red lacquer covers opened, the shaped fly title piece resting between them",
      caption:
        "The broad red lacquer covers, opened, with the fly title piece between them: the shaped strip that names the text, its owner and its donor.",
    },
    {
      num: 3,
      src: img("front-ch4-3.jpg"),
      alt: "A broad red lacquer cover above the plain gilded board beneath it",
      caption:
        "The top cover and the board beneath — the plain face where a later hand has added its own note.",
    },
  ],
}

/*
 * From bdrc.io/blog (2017-03-27, 2018-02-12) and the collection note. The
 * Foundation's founding year is TO CONFIRM with FPL.
 */
export const TIMELINE = [
  {
    year: "Early 1990s",
    title: "Kengtung",
    text: "Peter Skilling and E. Gene Smith follow reports of manuscripts on sale in northern Thai markets, and find baskets of palm leaves sold as souvenirs.",
  },
  {
    year: "1990s",
    title: "The Foundation",
    text: "Skilling launches a preservation effort that becomes the Fragile Palm Leaves Foundation. Founding date to confirm.",
  },
  {
    year: "2003",
    title: "First digitization",
    text: "The Lumbini International Research Institute begins photographing the collection, funded by the Reiyukai Foundation.",
  },
  {
    year: "2016",
    title: "BDRC begins",
    text: "Two production systems are set up with support from the Khyentse Foundation — BDRC's first major effort outside Tibetan material.",
  },
  {
    year: "2017",
    title: "A committee forms",
    text: "The project is announced, with scholarly advisors chaired by Skilling: Christian Lammerts, Alexey Kirichenko, Mark Allon, Naomi Appleton.",
  },
  {
    year: "Today",
    title: "Open in BUDA",
    text: "11,192 bundles online, 300 of them photographed with the British Library's EAP and Arcadia; images and records preserved with Harvard Library.",
  },
]

const BLOG = "https://www.bdrc.io/blog"

export const ARTICLES = [
  {
    kicker: "Announcement · 2017",
    title: "Announcing the Fragile Palm Leaves Digitization Project",
    blurb:
      "BDRC's first major effort in Pali and other Southeast Asian languages, in collaboration with Peter Skilling and the FPL Foundation.",
    href: `${BLOG}/2017/03/27/announcing-the-fragile-palm-leaves-digitization-project/`,
    src: img("process-scanning-station.jpg"),
    alt: "A scanning station in BDRC's Bangkok office",
  },
  {
    kicker: "From the archive · 2018",
    title: "The Gilt Manuscripts of the Fragile Palm Leaves Collection",
    blurb:
      "Layers of lacquer, gold leaf and stylized script: the ornate Burmese Kammavācā made for ordinations, and why they flake.",
    href: `${BLOG}/2018/02/12/the-gilt-manuscripts-of-the-fragile-palm-leaves-collection/`,
    src: img("kammavaca-folios.jpg"),
    alt: "Folios from a Kammavācā manuscript in gold and lacquer",
  },
  {
    kicker: "For scholars · 2022",
    title: "What the Buddhist Digital Archives Offers Scholars: A Case Study in Pali Literature",
    blurb:
      "Working through the Pali holdings in BUDA — what a reader can actually do with the catalogue and the scans.",
    href: `${BLOG}/2022/03/29/what-the-buddhist-digital-archives-offers-scholars-a-case-study-in-pali-literature/`,
    src: img("ch3-05.jpg"),
    alt: "Two gilded leaves of a Vinaya manuscript",
  },
]

export const GILT_ARTICLE = ARTICLES[1].href
export const ANNOUNCEMENT_ARTICLE = ARTICLES[0].href
