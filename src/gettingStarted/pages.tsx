// The page builders below are upper-case functions returning JSX, which this
// rule takes for components; this file is content, not components.
/* oxlint-disable react/only-export-components */
import type { ReactElement, ReactNode } from "react"
import type { TFunction } from "i18next"
import { Trans } from "react-i18next"
import type { Thumb } from "./thumbs"
import { collectionPage } from "../lib/collectionPage"

/*
 * Content of the "Getting started" orientation pages, ported from the
 * "BUDA Hub Orientation" / "BUDA Hub Welcome" design canvases and the page set
 * in mockups/2026-08-21-buda-hub-pages/.
 *
 * Two deliberate departures from those files:
 *  - the design's own BUDA topbar and footer are dropped; these pages belong to
 *    this landing page and wear its Header/Footer (see pages/GettingStarted.tsx);
 *  - every page gets the Welcome treatment: a hero band instead of the flat
 *    page-head, and the hero's call to action repeated under "Why enter here".
 *
 * Library links are plain paths, not https://library-dev.bdrc.io/… — BUDA shares
 * this origin (see README). bdrc.io links stay absolute and open in a new tab.
 *
 * Translation: each page is a function of `t`, bound to the "gettingStarted"
 * namespace (src/i18n/locales/gettingStarted/<lang>.json, loaded on demand);
 * a string missing in a language falls back to English. Plain strings use
 * t("…"); a phrase carrying markup uses rich(), so the translator sees the whole sentence with its tags, e.g.
 * "First time on a results page? <guide>Here is how to read one.</guide>".
 * `yarn i18n:export` / `yarn i18n:import` move the strings to and from a
 * spreadsheet (see scripts/i18n-sheet.mjs).
 */

export const GS = "/getting-started"

/** bdrc.io's media library, where a few of the heroes come from. */
const WP = "https://www.bdrc.io/wp-content/uploads/"

export type HubCta = { label: string; href: string; ghost?: boolean }

export type HubCard = {
  title: string
  body: ReactNode
  /** Omitted on the school capsules, which carry a `links` row instead. */
  href?: string
  /** Footer line of the card; defaults by destination. */
  cta?: string
  primary?: boolean
  /** Overrides the harvested WordPress thumbnail (see ./thumbs). */
  image?: Thumb
  links?: { label: string; href: string }[]
}

/** One tile of the tradition page's picture grid. */
export type HubPlate = { label: string; href: string; img: string }

export type HubBlock =
  | { kind: "prose"; children: ReactNode }
  | { kind: "why"; children: ReactNode }
  | { kind: "bullets"; items: ReactNode[] }
  | { kind: "steps"; items: ReactNode[]; guide?: ReactNode }
  | { kind: "cards"; cards: HubCard[]; columns?: 4 | 5 | 6 }
  | { kind: "plates"; plates: HubPlate[] }
  | { kind: "table"; head: [string, string]; rows: [string, ReactNode][] }
  /** A call to action of its own, e.g. "Browse the collection" under a grid of highlights. */
  | { kind: "cta"; cta: HubCta }

export type HubSection = { title: string; blocks: HubBlock[] }

export type HubT = TFunction<"gettingStarted">

export type HubPage = {
  /** "" is the orientation index at /getting-started. */
  slug: string
  title: string
  /** Document title; defaults to `${title} — BUDA Orientation`. */
  documentTitle?: string
  description: string
  eyebrow: string
  standfirst: ReactNode
  hero: string
  ctas?: HubCta[]
  sections: HubSection[]
}

/** One page of the set, built in the reader's language. */
type PageBuilder = (t: HubT) => HubPage

/** Tags a translation may use without the page naming them. */
const MARKUP: Record<string, ReactElement> = { strong: <strong />, em: <em />, i: <i />, br: <br /> }

/**
 * A translated phrase with markup. <strong>, <em>, <i>, <br/> work as they are;
 * any other tag must be named in `components`, e.g. { guide: <a href="…" /> }.
 */
const rich = (t: HubT, key: string, components?: Record<string, ReactElement>) => (
  <Trans t={t} i18nKey={key} components={{ ...MARKUP, ...components }} />
)

/**
 * The line pointing back to the results-page guide, repeated on nearly every
 * page in one of three wordings ("The sidebar and result cards are explained
 * in <guide>Reading a BUDA results page</guide>.").
 */
const readingGuide = (t: HubT, kind: "sidebar" | "cards" | "badges") =>
  rich(t, `common.guide.${kind}`, { guide: <a href={`${GS}/reading-a-results-page`} /> })

const INDEX: PageBuilder = (t) => ({
  slug: "",
  title: t("index.title"),
  documentTitle: t("index.documentTitle"),
  description: t("index.description"),
  eyebrow: t("index.eyebrow"),
  standfirst: t("index.standfirst"),
  hero: "/assets/hero.jpg",
  ctas: [{ label: t("common.startHere"), href: `${GS}/welcome` }],
  sections: [
    {
      title: t("common.startHere"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("welcome.title"),
              body: t("index.start.welcome.body"),
              href: `${GS}/welcome`,
              cta: t("common.read"),
              primary: true,
            },
            {
              title: t("search.title"),
              body: t("index.start.search.body"),
              href: `${GS}/search`,
              cta: t("common.read"),
            },
            {
              title: t("index.start.results.title"),
              body: t("index.start.results.body"),
              href: `${GS}/reading-a-results-page`,
              cta: t("common.read"),
            },
            {
              title: t("recentAcquisitions.title"),
              body: t("index.start.recent.body"),
              href: `${GS}/recent-acquisitions`,
              cta: t("common.read"),
            },
          ],
        },
      ],
    },
    {
      title: t("index.traditions.title"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("index.traditions.tibetan.title"),
              body: t("index.traditions.tibetan.body"),
              href: `${GS}/tradition-tibetan`,
              cta: t("common.read"),
            },
            {
              title: t("common.card.pali.title"),
              body: t("common.card.pali.body"),
              href: `${GS}/tradition-pali`,
              cta: t("common.read"),
            },
            {
              title: t("index.traditions.sanskrit.title"),
              body: t("index.traditions.sanskrit.body"),
              href: `${GS}/tradition-sanskrit`,
              cta: t("common.read"),
            },
            {
              title: t("index.traditions.chinese.title"),
              body: t("index.traditions.chinese.body"),
              href: `${GS}/tradition-chinese`,
              cta: t("common.read"),
            },
          ],
        },
      ],
    },
    {
      title: t("index.catalog.title"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("tibetanCanon.title"),
              body: t("index.catalog.canon.body"),
              href: `${GS}/tibetan-canon`,
              cta: t("common.read"),
            },
            {
              title: t("schools.title"),
              body: t("index.catalog.schools.body"),
              href: `${GS}/schools`,
              cta: t("common.read"),
            },
            {
              title: t("collections.title"),
              body: t("index.catalog.collections.body"),
              href: `${GS}/collections`,
              cta: t("common.read"),
            },
            {
              title: t("pl480.title"),
              body: t("index.catalog.pl480.body"),
              href: `${GS}/pl480`,
              cta: t("common.read"),
            },
            {
              title: t("people.title"),
              body: t("index.catalog.people.body"),
              href: `${GS}/people`,
              cta: t("common.read"),
            },
            {
              title: t("places.title"),
              body: t("index.catalog.places.body"),
              href: `${GS}/places`,
              cta: t("common.read"),
            },
            {
              title: t("topics.title"),
              body: t("index.catalog.topics.body"),
              href: `${GS}/topics`,
              cta: t("common.read"),
            },
            {
              title: t("formats.title"),
              body: t("index.catalog.formats.body"),
              href: `${GS}/formats`,
              cta: t("common.read"),
            },
            {
              title: t("etexts.title"),
              body: t("index.catalog.etexts.body"),
              href: `${GS}/etexts`,
              cta: t("common.read"),
            },
          ],
        },
      ],
    },
  ],
})

const WELCOME: PageBuilder = (t) => ({
  slug: "welcome",
  title: t("welcome.title"),
  description: t("welcome.description"),
  eyebrow: t("common.eyebrow.startHere"),
  standfirst: rich(t, "welcome.standfirst"),
  hero: "https://www.bdrc.io/wp-content/uploads/2023/07/pecha-image-for-home-page-scaled.webp",
  ctas: [{ label: t("welcome.cta"), href: "/buda" }],
  sections: [
    {
      title: t("common.section.find"),
      blocks: [
        {
          kind: "prose",
          children: [<p key="1">{rich(t, "welcome.find.p1")}</p>, <p key="2">{t("welcome.find.p2")}</p>],
        },
      ],
    },
    {
      title: t("common.section.why"),
      blocks: [{ kind: "why", children: <p>{t("welcome.why.body")}</p> }],
    },
    {
      title: t("welcome.arrive.title"),
      blocks: [
        {
          kind: "steps",
          items: [
            rich(t, "welcome.arrive.step1"),
            rich(t, "welcome.arrive.step2"),
            rich(t, "welcome.arrive.step3"),
            t("welcome.arrive.step4"),
          ],
          guide: rich(t, "welcome.arrive.guide", { guide: <a href={`${GS}/reading-a-results-page`} /> }),
        },
      ],
    },
    {
      title: t("common.section.deeper"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("traditionTibetan.title"),
              body: t("welcome.deeper.tibetan.body"),
              href: `${GS}/tradition-tibetan`,
            },
            {
              title: t("common.card.pali.title"),
              body: t("common.card.pali.body"),
              href: `${GS}/tradition-pali`,
            },
            {
              title: t("traditionSanskrit.title"),
              body: t("traditionSanskrit.description"),
              href: `${GS}/tradition-sanskrit`,
            },
            {
              title: t("traditionChinese.title"),
              body: t("welcome.deeper.chinese.body"),
              href: `${GS}/tradition-chinese`,
            },
            {
              title: t("search.title"),
              body: t("welcome.deeper.search.body"),
              href: `${GS}/search`,
            },
            {
              title: t("tibetanCanon.title"),
              body: t("welcome.deeper.canon.body"),
              href: `${GS}/tibetan-canon`,
            },
            {
              title: t("recentAcquisitions.title"),
              body: t("welcome.deeper.recent.body"),
              href: `${GS}/recent-acquisitions`,
            },
          ],
        },
      ],
    },
    {
      title: t("welcome.about.title"),
      blocks: [
        { kind: "prose", children: <p>{t("welcome.about.intro")}</p> },
        {
          kind: "cards",
          cards: [
            {
              title: t("welcome.about.buda.title"),
              body: t("welcome.about.buda.body"),
              href: "https://www.bdrc.io/buda-archive",
            },
            {
              title: t("common.card.faq.title"),
              body: t("common.card.faq.body"),
              href: "https://www.bdrc.io/buda-user-guide/frequently-asked-questions",
            },
            {
              title: t("common.card.access.title"),
              body: t("welcome.about.access.body"),
              href: "https://www.bdrc.io/access-policies",
            },
            {
              title: t("welcome.about.bdrc.title"),
              body: t("welcome.about.bdrc.body"),
              href: "https://www.bdrc.io/about-us",
            },
          ],
        },
      ],
    },
  ],
})

const SEARCH: PageBuilder = (t) => ({
  slug: "search",
  title: t("search.title"),
  description: t("search.description"),
  eyebrow: t("common.eyebrow.startHere"),
  standfirst: t("search.standfirst"),
  hero: "/assets/hero.jpg",
  ctas: [{ label: t("search.cta"), href: "/osearch/search" }],
  sections: [
    {
      title: t("common.section.find"),
      blocks: [
        {
          kind: "prose",
          children: [
            <p key="1">{rich(t, "search.find.p1")}</p>,
            <p key="2">{rich(t, "search.find.p2")}</p>,
          ],
        },
      ],
    },
    {
      title: t("common.section.why"),
      blocks: [
        {
          kind: "why",
          children: <p>{rich(t, "search.why.body", { orientation: <a href={GS} /> })}</p>,
        },
      ],
    },
    {
      title: t("common.section.arriveQuery"),
      blocks: [
        {
          kind: "steps",
          items: [
            rich(t, "search.arrive.step1"),
            rich(t, "search.arrive.step2"),
            t("search.arrive.step3"),
          ],
          guide: readingGuide(t, "sidebar"),
        },
      ],
    },
    {
      title: t("common.section.deeper"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("etexts.title"),
              body: t("search.deeper.etexts.body"),
              href: `${GS}/etexts`,
            },
            {
              title: t("people.title"),
              body: t("search.deeper.people.body"),
              href: `${GS}/people`,
            },
            {
              title: t("topics.title"),
              body: t("search.deeper.topics.body"),
              href: `${GS}/topics`,
            },
          ],
        },
      ],
    },
    {
      title: t("common.card.guide.title"),
      blocks: [
        { kind: "prose", children: <p>{t("search.guide.intro")}</p> },
        {
          kind: "cards",
          cards: [
            {
              title: t("search.guide.common.title"),
              body: t("search.guide.common.body"),
              href: "https://www.bdrc.io/buda-user-guide/common-searches",
            },
            {
              title: t("common.card.filters.title"),
              body: t("search.guide.filters.body"),
              href: "https://www.bdrc.io/buda-user-guide/search-filters",
            },
            {
              title: t("common.card.workVersion.title"),
              body: t("search.guide.workVersion.body"),
              href: "https://www.bdrc.io/buda-user-guide/search-by-work-version",
            },
            {
              title: t("search.guide.tips.title"),
              body: t("search.guide.tips.body"),
              href: "https://www.bdrc.io/blog/2021/10/07/tips-tricks-for-your-buda-search",
            },
          ],
        },
      ],
    },
  ],
})

const READING_A_RESULTS_PAGE: PageBuilder = (t) => ({
  slug: "reading-a-results-page",
  title: t("readingResults.title"),
  description: t("readingResults.description"),
  eyebrow: t("readingResults.eyebrow"),
  standfirst: t("readingResults.standfirst"),
  hero: "/assets/exhibition.jpg",
  ctas: [{ label: t("readingResults.cta"), href: "/osearch/search" }],
  sections: [
    {
      title: t("readingResults.sidebar.title"),
      blocks: [
        { kind: "prose", children: <p>{t("readingResults.sidebar.intro")}</p> },
        {
          kind: "bullets",
          items: [
            rich(t, "readingResults.sidebar.item1"),
            rich(t, "readingResults.sidebar.item2"),
            rich(t, "readingResults.sidebar.item3"),
            rich(t, "readingResults.sidebar.item4"),
            rich(t, "readingResults.sidebar.item5"),
            rich(t, "readingResults.sidebar.item6"),
            rich(t, "readingResults.sidebar.item7"),
          ],
        },
      ],
    },
    {
      title: t("readingResults.card.title"),
      blocks: [{ kind: "prose", children: <p>{t("readingResults.card.body")}</p> }],
    },
    {
      title: t("readingResults.records.title"),
      blocks: [
        { kind: "prose", children: <p>{t("readingResults.records.intro")}</p> },
        {
          kind: "table",
          head: [t("readingResults.records.headPrefix"), t("readingResults.records.headWhat")],
          rows: [
            ["WA", t("readingResults.records.wa")],
            ["MW", t("readingResults.records.mw")],
            ["W", t("readingResults.records.w")],
            ["IE", t("readingResults.records.ie")],
            ["P", t("readingResults.records.p")],
            ["G", t("readingResults.records.g")],
            ["T", t("readingResults.records.t")],
            ["PR", t("readingResults.records.pr")],
          ],
        },
      ],
    },
    {
      title: t("readingResults.access.title"),
      blocks: [{ kind: "prose", children: <p>{rich(t, "readingResults.access.body")}</p> }],
    },
    {
      title: t("readingResults.layers.title"),
      blocks: [{ kind: "prose", children: <p>{rich(t, "readingResults.layers.body")}</p> }],
    },
    {
      title: t("common.card.guide.title"),
      blocks: [
        { kind: "prose", children: <p>{t("readingResults.guide.intro")}</p> },
        {
          kind: "cards",
          cards: [
            {
              title: t("common.card.filters.title"),
              body: t("readingResults.guide.filters.body"),
              href: "https://www.bdrc.io/buda-user-guide/search-filters",
            },
            {
              title: t("readingResults.guide.sorting.title"),
              body: t("readingResults.guide.sorting.body"),
              href: "https://www.bdrc.io/buda-user-guide/sorting-search-results",
            },
            {
              title: t("common.card.workVersion.title"),
              body: t("readingResults.guide.workVersion.body"),
              href: "https://www.bdrc.io/buda-user-guide/search-by-work-version",
            },
            {
              title: t("common.card.viewer.title"),
              body: t("readingResults.guide.viewer.body"),
              href: "https://www.bdrc.io/buda-user-guide/image-and-etext-viewer",
            },
            {
              title: t("common.card.access.title"),
              body: t("readingResults.guide.access.body"),
              href: "https://www.bdrc.io/access-policies",
            },
            {
              title: t("common.card.faq.title"),
              body: t("common.card.faq.body"),
              href: "https://www.bdrc.io/buda-user-guide/frequently-asked-questions",
            },
          ],
        },
      ],
    },
  ],
})

const RECENT_ACQUISITIONS: PageBuilder = (t) => ({
  slug: "recent-acquisitions",
  title: t("recentAcquisitions.title"),
  description: t("recentAcquisitions.description"),
  eyebrow: t("common.eyebrow.startHere"),
  standfirst: t("recentAcquisitions.standfirst"),
  hero: `${WP}2020/12/4-station-scanning-2019-scaled.jpg`,
  ctas: [{ label: t("recentAcquisitions.cta"), href: "/buda#recent-acquisitions" }],
  sections: [
    {
      title: t("common.section.find"),
      blocks: [
        {
          kind: "prose",
          children: [
            <p key="1">{t("recentAcquisitions.find.p1")}</p>,
            <p key="2">{t("recentAcquisitions.find.p2")}</p>,
          ],
        },
      ],
    },
    {
      title: t("common.section.why"),
      blocks: [{ kind: "why", children: <p>{t("recentAcquisitions.why.body")}</p> }],
    },
    {
      title: t("common.section.arriveQuery"),
      blocks: [
        {
          kind: "steps",
          items: [
            rich(t, "recentAcquisitions.arrive.step1"),
            t("recentAcquisitions.arrive.step2"),
            rich(t, "recentAcquisitions.arrive.step3"),
          ],
          guide: readingGuide(t, "cards"),
        },
      ],
    },
    {
      title: t("common.section.deeper"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("collections.title"),
              body: t("recentAcquisitions.deeper.collections.body"),
              href: `${GS}/collections`,
            },
            {
              title: t("common.card.pali.title"),
              body: t("recentAcquisitions.deeper.pali.body"),
              href: `${GS}/tradition-pali`,
            },
            {
              title: t("common.card.welcome.title"),
              body: t("common.card.welcome.body"),
              href: `${GS}/welcome`,
            },
          ],
        },
      ],
    },
    {
      title: t("common.section.reading"),
      blocks: [
        { kind: "prose", children: <p>{t("recentAcquisitions.reading.intro")}</p> },
        {
          kind: "cards",
          cards: [
            {
              title: t("common.card.discovery.title"),
              body: t("recentAcquisitions.reading.discovery.body"),
              href: "https://www.bdrc.io/blog/2024/07/30/discovery-to-digitization-amplifying-religious-text-publication-in-tibet",
            },
            {
              title: t("recentAcquisitions.reading.backlog.title"),
              body: t("recentAcquisitions.reading.backlog.body"),
              href: "https://www.bdrc.io/blog/2015/02/20/diving-into-the-backlog-bringing-wisdom-to-light",
            },
            {
              title: t("common.card.programs.title"),
              body: t("recentAcquisitions.reading.programs.body"),
              href: "https://www.bdrc.io/programs",
            },
          ],
        },
      ],
    },
  ],
})

const TRADITION_TIBETAN: PageBuilder = (t) => ({
  slug: "tradition-tibetan",
  title: t("traditionTibetan.title"),
  description: t("traditionTibetan.description"),
  eyebrow: t("common.eyebrow.traditions"),
  standfirst: t("traditionTibetan.standfirst"),
  hero: "/assets/mission-bg.jpg",
  ctas: [
    {
      label: t("traditionTibetan.cta"),
      href: "/tradition/bo/?type[0]=Instance&language[0]=LangBo&sortBy=firstScanSyncDate_desc",
    },
  ],
  sections: [
    {
      title: t("common.section.find"),
      blocks: [
        {
          kind: "prose",
          children: [
            <p key="1">{rich(t, "traditionTibetan.find.p1")}</p>,
            <p key="2">{t("traditionTibetan.find.p2")}</p>,
            <p key="3">{t("traditionTibetan.find.p3")}</p>,
          ],
        },
      ],
    },
    {
      title: t("common.section.why"),
      blocks: [{ kind: "why", children: <p>{t("traditionTibetan.why.body")}</p> }],
    },
    {
      title: t("common.section.arriveQuery"),
      blocks: [
        {
          kind: "steps",
          items: [
            rich(t, "traditionTibetan.arrive.step1"),
            rich(t, "traditionTibetan.arrive.step2"),
            t("traditionTibetan.arrive.step3"),
          ],
          guide: readingGuide(t, "sidebar"),
        },
      ],
    },
    {
      title: t("common.section.deeper"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("tibetanCanon.title"),
              body: t("traditionTibetan.deeper.canon.body"),
              href: `${GS}/tibetan-canon`,
              primary: true,
            },
            {
              title: t("schools.title"),
              body: t("traditionTibetan.deeper.schools.body"),
              href: `${GS}/schools`,
            },
            {
              title: t("people.title"),
              body: t("traditionTibetan.deeper.people.body"),
              href: `${GS}/people`,
            },
            {
              title: t("formats.title"),
              body: t("traditionTibetan.deeper.formats.body"),
              href: `${GS}/formats`,
            },
          ],
        },
      ],
    },
    {
      title: t("common.section.reading"),
      blocks: [
        { kind: "prose", children: <p>{t("traditionTibetan.reading.intro")}</p> },
        {
          kind: "cards",
          cards: [
            {
              title: t("common.card.medical.title"),
              body: t("traditionTibetan.reading.medical.body"),
              href: "https://www.bdrc.io/blog/2020/02/28/tibetan-medical-astrological-literature",
            },
            {
              title: t("common.card.bon.title"),
              body: t("traditionTibetan.reading.bon.body"),
              href: "https://www.bdrc.io/blog/2019/05/10/rare-bon-texts-from-the-bdrc-archive",
            },
            {
              title: t("common.card.women.title"),
              body: t("traditionTibetan.reading.women.body"),
              href: "https://www.bdrc.io/blog/2022/12/01/womens-works-in-the-bdrc-archive",
            },
            {
              title: t("traditionTibetan.reading.mongolia.title"),
              body: t("traditionTibetan.reading.mongolia.body"),
              href: "https://www.bdrc.io/blog/2020/12/17/tibetan-treasures-from-the-national-library-of-mongolia",
            },
            {
              title: t("common.card.matho.title"),
              body: t("traditionTibetan.reading.matho.body"),
              href: "https://www.bdrc.io/blog/2024/01/10/matho-fragments",
            },
            {
              title: t("common.card.martin.title"),
              body: t("traditionTibetan.reading.martin.body"),
              href: "https://www.bdrc.io/blog/2020/12/21/dan-martins-tibetan-histories",
            },
          ],
        },
      ],
    },
  ],
})

const TRADITION_PALI: PageBuilder = (t) => ({
  slug: "tradition-pali",
  title: t("traditionPali.title"),
  description: t("traditionPali.description"),
  eyebrow: t("common.eyebrow.traditions"),
  standfirst: t("traditionPali.standfirst"),
  hero: "/assets/impact-bg.jpg",
  ctas: [{ label: t("traditionPali.cta"), href: "/tradition/pi/" }],
  sections: [
    {
      title: t("common.section.find"),
      blocks: [
        {
          kind: "prose",
          children: [
            <p key="1">{t("traditionPali.find.p1")}</p>,
            <p key="2">{rich(t, "traditionPali.find.p2")}</p>,
          ],
        },
      ],
    },
    {
      title: t("common.section.why"),
      blocks: [{ kind: "why", children: <p>{t("traditionPali.why.body")}</p> }],
    },
    {
      title: t("common.section.arriveQuery"),
      blocks: [
        {
          kind: "steps",
          items: [
            t("traditionPali.arrive.step1"),
            rich(t, "traditionPali.arrive.step2"),
            rich(t, "traditionPali.arrive.step3"),
          ],
          guide: readingGuide(t, "sidebar"),
        },
      ],
    },
    {
      title: t("common.section.deeper"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("collections.title"),
              body: t("traditionPali.deeper.collections.body"),
              href: `${GS}/collections`,
            },
            {
              title: t("recentAcquisitions.title"),
              body: t("traditionPali.deeper.recent.body"),
              href: `${GS}/recent-acquisitions`,
            },
            {
              title: t("formats.title"),
              body: t("traditionPali.deeper.formats.body"),
              href: `${GS}/formats`,
            },
          ],
        },
      ],
    },
    {
      title: t("common.section.reading"),
      blocks: [
        { kind: "prose", children: <p>{t("traditionPali.reading.intro")}</p> },
        {
          kind: "cards",
          cards: [
            {
              title: t("common.card.thailand.title"),
              body: t("traditionPali.reading.thailand.body"),
              href: "https://www.bdrc.io/blog/2018/06/28/bdrc-in-thailand-2",
            },
            {
              title: t("common.card.gilt.title"),
              body: t("traditionPali.reading.gilt.body"),
              href: "https://www.bdrc.io/blog/2018/02/12/the-gilt-manuscripts-of-the-fragile-palm-leaves-collection",
            },
            {
              title: t("common.card.cambodia.title"),
              body: t("traditionPali.reading.cambodia.body"),
              href: "https://www.bdrc.io/blog/2020/09/30/treasures-from-cambodia",
            },
            {
              title: t("traditionPali.reading.caseStudy.title"),
              body: t("traditionPali.reading.caseStudy.body"),
              href: "https://www.bdrc.io/blog/2022/03/29/what-the-buddhist-digital-archives-offers-scholars-a-case-study-in-pali-literature",
            },
            {
              title: t("traditionPali.reading.fpl.title"),
              body: t("traditionPali.reading.fpl.body"),
              href: "https://www.bdrc.io/member/fragile-palm-leaves-foundation",
            },
            {
              title: t("traditionPali.reading.khmer.title"),
              body: t("traditionPali.reading.khmer.body"),
              href: "https://www.bdrc.io/member/the-khmer-buddhist-temple-foundation",
            },
          ],
        },
      ],
    },
  ],
})

const TRADITION_SANSKRIT: PageBuilder = (t) => ({
  slug: "tradition-sanskrit",
  title: t("traditionSanskrit.title"),
  description: t("traditionSanskrit.description"),
  eyebrow: t("common.eyebrow.traditions"),
  standfirst: t("traditionSanskrit.standfirst"),
  // An illuminated Newar folio in Sanskrit (the Nepal exhibition's hero); also the card thumbnail on the hub.
  hero: "/assets/exhibitions/nepal/hero.jpg",
  ctas: [{ label: t("traditionSanskrit.cta"), href: "/tradition/sa/" }],
  sections: [
    {
      title: t("common.section.find"),
      blocks: [
        {
          kind: "prose",
          children: [
            <p key="1">{t("traditionSanskrit.find.p1")}</p>,
            <p key="2">{t("traditionSanskrit.find.p2")}</p>,
          ],
        },
      ],
    },
    {
      title: t("common.section.why"),
      blocks: [{ kind: "why", children: <p>{t("traditionSanskrit.why.body")}</p> }],
    },
    {
      title: t("common.section.arriveQuery"),
      blocks: [
        {
          kind: "steps",
          items: [
            t("traditionSanskrit.arrive.step1"),
            rich(t, "traditionSanskrit.arrive.step2"),
            t("traditionSanskrit.arrive.step3"),
          ],
          guide: readingGuide(t, "sidebar"),
        },
      ],
    },
    {
      title: t("common.section.deeper"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("traditionTibetan.title"),
              body: t("traditionSanskrit.deeper.tibetan.body"),
              href: `${GS}/tradition-tibetan`,
            },
            {
              title: t("tibetanCanon.title"),
              body: t("traditionSanskrit.deeper.canon.body"),
              href: `${GS}/tibetan-canon`,
            },
            {
              title: t("search.title"),
              body: t("traditionSanskrit.deeper.search.body"),
              href: `${GS}/search`,
            },
          ],
        },
      ],
    },
    {
      title: t("common.section.reading"),
      blocks: [
        { kind: "prose", children: <p>{t("traditionSanskrit.reading.intro")}</p> },
        {
          kind: "cards",
          cards: [
            {
              title: t("traditionSanskrit.reading.nepal.title"),
              body: t("traditionSanskrit.reading.nepal.body"),
              href: "https://www.bdrc.io/blog/2018/04/05/the-nepalese-buddhist-sanskrit-manuscript-scanning-initiative",
            },
            {
              title: t("traditionSanskrit.reading.dispatch.title"),
              body: t("traditionSanskrit.reading.dispatch.body"),
              href: "https://www.bdrc.io/blog/2018/08/13/dispatch-from-the-field-nepal",
            },
            {
              title: t("common.card.matho.title"),
              body: t("traditionSanskrit.reading.matho.body"),
              href: "https://www.bdrc.io/blog/2024/01/10/matho-fragments",
            },
            {
              title: t("common.card.network.title"),
              body: t("common.card.network.body"),
              href: "https://www.bdrc.io/blog/2017/04/26/announcing-the-sanskrit-and-chinese-buddhist-library-network",
            },
          ],
        },
      ],
    },
  ],
})

const TRADITION_CHINESE: PageBuilder = (t) => ({
  slug: "tradition-chinese",
  title: t("traditionChinese.title"),
  description: t("traditionChinese.description"),
  eyebrow: t("common.eyebrow.traditions"),
  standfirst: t("traditionChinese.standfirst"),
  // A scroll of the Chinese canon, so the page opens on Chinese script (the chinese-canon exhibition's hero).
  hero: "/assets/exhibitions/chinese-canon/hero.jpg",
  ctas: [{ label: t("traditionChinese.cta"), href: "/tradition/zh/" }],
  sections: [
    {
      title: t("common.section.find"),
      blocks: [
        {
          kind: "prose",
          children: [
            <p key="1">{t("traditionChinese.find.p1")}</p>,
            <p key="2">{t("traditionChinese.find.p2")}</p>,
          ],
        },
      ],
    },
    {
      title: t("common.section.why"),
      blocks: [{ kind: "why", children: <p>{t("traditionChinese.why.body")}</p> }],
    },
    {
      title: t("common.section.arriveQuery"),
      blocks: [
        {
          kind: "steps",
          items: [
            t("traditionChinese.arrive.step1"),
            rich(t, "traditionChinese.arrive.step2"),
            t("traditionChinese.arrive.step3"),
          ],
          guide: readingGuide(t, "sidebar"),
        },
      ],
    },
    {
      title: t("common.section.deeper"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("tibetanCanon.title"),
              body: t("traditionChinese.deeper.canon.body"),
              href: `${GS}/tibetan-canon`,
            },
            {
              title: t("search.title"),
              body: t("traditionChinese.deeper.search.body"),
              href: `${GS}/search`,
            },
            {
              title: t("common.card.welcome.title"),
              body: t("common.card.welcome.body"),
              href: `${GS}/welcome`,
            },
          ],
        },
      ],
    },
    {
      title: t("common.section.reading"),
      blocks: [
        { kind: "prose", children: <p>{t("traditionChinese.reading.intro")}</p> },
        {
          kind: "cards",
          cards: [
            {
              title: t("common.card.network.title"),
              body: t("common.card.network.body"),
              href: "https://www.bdrc.io/blog/2017/04/26/announcing-the-sanskrit-and-chinese-buddhist-library-network",
            },
            {
              title: t("common.card.programs.title"),
              body: t("traditionChinese.reading.programs.body"),
              href: "https://www.bdrc.io/programs",
            },
          ],
        },
      ],
    },
  ],
})

const TIBETAN_CANON: PageBuilder = (t) => ({
  slug: "tibetan-canon",
  title: t("tibetanCanon.title"),
  description: t("tibetanCanon.description"),
  eyebrow: t("common.eyebrow.catalog"),
  standfirst: t("tibetanCanon.standfirst"),
  hero: `${WP}2020/02/Pages-from-the-Degge-Kangyur.jpg`,
  ctas: [
    { label: t("tibetanCanon.ctaKangyur"), href: "/osearch/associated/WA0BC001/search" },
    {
      label: t("tibetanCanon.ctaTengyur"),
      href: "/osearch/associated/WA0BC002/search",
      ghost: true,
    },
  ],
  sections: [
    {
      title: t("common.section.find"),
      blocks: [
        {
          kind: "prose",
          children: [
            <p key="1">{rich(t, "tibetanCanon.find.p1")}</p>,
            <p key="2">{rich(t, "tibetanCanon.find.p2")}</p>,
          ],
        },
      ],
    },
    {
      title: t("common.section.why"),
      blocks: [{ kind: "why", children: <p>{t("tibetanCanon.why.body")}</p> }],
    },
    {
      title: t("common.section.arriveQuery"),
      blocks: [
        {
          kind: "steps",
          items: [
            rich(t, "tibetanCanon.arrive.step1"),
            rich(t, "tibetanCanon.arrive.step2"),
            rich(t, "tibetanCanon.arrive.step3"),
          ],
          guide: readingGuide(t, "badges"),
        },
      ],
    },
    {
      title: t("common.section.deeper"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("tibetanCanon.deeper.derge.title"),
              body: t("tibetanCanon.deeper.derge.body"),
              href: "/show/bdr:MW22084",
              // BUDA's own IIIF thumbnail for the record — the edition's title
              // page. A pecha is far wider than the frame, so it is letterboxed
              // rather than cropped to a slice.
              image: {
                src: "https://iiif.bdrc.io/bdr:MW22084::thumbnail/full/!1000,130/0/default.jpg",
                contain: true,
              },
              cta: t("common.openRecord"),
              primary: true,
            },
            {
              title: t("schools.title"),
              body: t("tibetanCanon.deeper.schools.body"),
              href: `${GS}/schools`,
            },
            {
              title: t("formats.title"),
              body: t("tibetanCanon.deeper.formats.body"),
              href: `${GS}/formats`,
            },
          ],
        },
      ],
    },
    {
      title: t("common.section.reading"),
      blocks: [
        { kind: "prose", children: <p>{t("tibetanCanon.reading.intro")}</p> },
        {
          kind: "cards",
          cards: [
            {
              title: t("tibetanCanon.reading.ragya.title"),
              body: t("tibetanCanon.reading.ragya.body"),
              href: "https://www.bdrc.io/blog/2015/04/23/the-hunt-for-the-ragya-kangyur",
            },
            {
              title: t("common.card.woodblock.title"),
              body: t("tibetanCanon.reading.woodblock.body"),
              href: "https://www.bdrc.io/blog/2015/11/18/the-digital-woodblock-reprinting-the-ragya-kanjur-from-tbrc-scans",
            },
            {
              title: t("tibetanCanon.reading.rockhill.title"),
              body: t("tibetanCanon.reading.rockhill.body"),
              href: "https://www.bdrc.io/blog/2015/03/06/the-library-of-congress-rockhill-kangyur-release",
            },
            {
              title: t("tibetanCanon.reading.ablaikit.title"),
              body: t("tibetanCanon.reading.ablaikit.body"),
              href: "https://www.bdrc.io/blog/2025/04/18/solving-the-mystery-of-the-ablaikit-kangyur-fragment",
            },
            {
              title: t("tibetanCanon.reading.vienna.title"),
              body: t("tibetanCanon.reading.vienna.body"),
              href: "https://www.bdrc.io/blog/2021/09/21/seeking-buddhist-manuscripts-in-the-himalayas-the-tibetan-manuscripts-project-of-vienna",
            },
          ],
        },
      ],
    },
  ],
})

/** Works / Teachers pairs for one school, as facet links into the library app. */
const school = (t: HubT, tradition: string) => [
  { label: t("common.works"), href: `/osearch/search?associatedTradition[0]=${tradition}` },
  {
    label: t("common.teachers"),
    href: `/osearch/search?type[0]=Person&associatedTradition[0]=${tradition}`,
  },
]

/*
 * The plates BUDA's Tibetan tradition page opens with, ported as they are:
 * /tbrc/ is BUDA's namespace on the shared root (see README), so these paths
 * resolve from here too — in production by the merged tree, in dev through the
 * proxy in vite.config.ts.
 */
const tibetanPlates = (t: HubT): HubPlate[] => [
  { label: t("common.schools.bon"), href: "/tradition/bo/bon", img: "/tbrc/bon.jpg" },
  { label: t("common.schools.nyingma"), href: "/tradition/bo/nyingma", img: "/tbrc/nyingma.jpg" },
  { label: t("common.schools.geluk"), href: "/tradition/bo/geluk", img: "/tbrc/gelug.jpg" },
  { label: t("common.schools.kagyu"), href: "/tradition/bo/kagyu", img: "/tbrc/kagyu.jpg" },
  { label: t("common.schools.sakya"), href: "/tradition/bo/sakya", img: "/tbrc/sakya.jpg" },
  { label: t("common.schools.jonang"), href: "/tradition/bo/jonang", img: "/tbrc/jonang2.jpg" },
  { label: t("common.schools.rime"), href: "/tradition/bo/rime", img: "/tbrc/rismed.jpg" },
  { label: t("common.schools.kadam"), href: "/tradition/bo/kadampa", img: "/tbrc/kadam.jpg" },
  { label: t("common.schools.shije"), href: "/tradition/bo/zhije", img: "/tbrc/shije.jpg" },
  { label: t("common.schools.poetry"), href: "/tradition/bo/poetry", img: "/tbrc/poetry.jpg" },
  { label: t("common.schools.history"), href: "/tradition/bo/history", img: "/tbrc/history.jpg" },
  { label: t("common.schools.karchak"), href: "/tradition/bo/karchak", img: "/tbrc/karchak.jpg" },
]

const SCHOOLS: PageBuilder = (t) => ({
  slug: "schools",
  title: t("schools.title"),
  description: t("schools.description"),
  eyebrow: t("common.eyebrow.catalog"),
  standfirst: t("schools.standfirst"),
  hero: `${WP}2020/01/Notebooks-about-Kagyu-history-and-literature-1.jpg`,
  sections: [
    {
      title: t("schools.selected.title"),
      blocks: [
        {
          kind: "prose",
          children: (
            <p>
              {rich(t, "schools.selected.body", {
                tradition: (
                  <a href="/tradition/bo/?type[0]=Instance&language[0]=LangBo&sortBy=firstScanSyncDate_desc" />
                ),
              })}
            </p>
          ),
        },
        {
          kind: "plates",
          plates: tibetanPlates(t),
        },
      ],
    },
    {
      title: t("schools.arriveSelected.title"),
      blocks: [
        {
          kind: "steps",
          items: [
            rich(t, "schools.arriveSelected.step1"),
            rich(t, "schools.arriveSelected.step2"),
            rich(t, "schools.arriveSelected.step3"),
          ],
        },
      ],
    },
    {
      title: t("schools.choose.title"),
      blocks: [
        {
          kind: "prose",
          children: <p>{t("schools.choose.intro")}</p>,
        },
        {
          kind: "cards",
          cards: [
            {
              title: t("schools.choose.bon.title"),
              body: t("schools.choose.bon.body"),
              links: school(t, "TraditionBon"),
            },
            {
              title: t("common.schools.nyingma"),
              body: t("schools.choose.nyingma.body"),
              links: school(t, "TraditionNyingma"),
            },
            {
              title: t("common.schools.geluk"),
              body: t("schools.choose.geluk.body"),
              links: school(t, "TraditionGeluk"),
            },
            {
              title: t("common.schools.kagyu"),
              body: t("schools.choose.kagyu.body"),
              // Karma Kagyu is the branch with the material; the body says so, and
              // the other branches are their own facet values (see the note there).
              links: school(t, "TraditionKarmaKagyu"),
            },
            {
              title: t("common.schools.sakya"),
              body: t("schools.choose.sakya.body"),
              links: school(t, "TraditionSakya"),
            },
            {
              title: t("common.schools.jonang"),
              body: t("schools.choose.jonang.body"),
              links: school(t, "TraditionJonang"),
            },
            {
              title: t("schools.choose.rime.title"),
              body: t("schools.choose.rime.body"),
              links: school(t, "TraditionRime"),
            },
            {
              title: t("common.schools.kadam"),
              body: t("schools.choose.kadam.body"),
              links: school(t, "TraditionKadam"),
            },
            {
              title: t("common.schools.shije"),
              body: t("schools.choose.shije.body"),
              links: school(t, "TraditionZhije"),
            },
            // The last three are topics in BUDA's tradition config (tmp:T281,
            // tmp:T1134, tmp:T13), not traditions, so there is no
            // associatedTradition facet to send them to: they open the same
            // curated shelf their plate does.
            {
              title: t("common.schools.poetry"),
              body: t("schools.choose.poetry.body"),
              links: [{ label: t("common.works"), href: "/tradition/bo/poetry" }],
            },
            {
              title: t("common.schools.history"),
              body: t("schools.choose.history.body"),
              links: [{ label: t("common.works"), href: "/tradition/bo/history" }],
            },
            {
              title: t("common.schools.karchak"),
              body: t("schools.choose.karchak.body"),
              links: [{ label: t("common.works"), href: "/tradition/bo/karchak" }],
            },
          ],
          columns: 6,
        },
      ],
    },
    {
      title: t("common.section.arriveQuery"),
      blocks: [
        {
          kind: "steps",
          items: [
            rich(t, "schools.arrive.step1"),
            rich(t, "schools.arrive.step2"),
            rich(t, "schools.arrive.step3"),
          ],
          guide: readingGuide(t, "sidebar"),
        },
      ],
    },
    {
      title: t("common.section.deeper"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("tibetanCanon.title"),
              body: t("schools.deeper.canon.body"),
              href: `${GS}/tibetan-canon`,
            },
            {
              title: t("people.title"),
              body: t("schools.deeper.people.body"),
              href: `${GS}/people`,
            },
          ],
        },
      ],
    },
    {
      title: t("common.section.reading"),
      blocks: [
        {
          kind: "prose",
          children: <p>{t("schools.reading.intro")}</p>,
        },
        {
          kind: "cards",
          cards: [
            {
              title: t("schools.reading.nyingma.title"),
              body: t("schools.reading.nyingma.body"),
              href: "https://www.bdrc.io/blog/2019/05/17/the-nyingma-tradition",
            },
            {
              title: t("schools.reading.kama.title"),
              body: t("schools.reading.kama.body"),
              href: "https://www.bdrc.io/blog/2014/03/12/the-nyingma-kama-collections",
            },
            {
              title: t("schools.reading.kagyu.title"),
              body: t("schools.reading.kagyu.body"),
              href: "https://www.bdrc.io/blog/2019/05/25/the-kagyu-tradition",
            },
            {
              title: t("schools.reading.karmaPakshi.title"),
              body: t("schools.reading.karmaPakshi.body"),
              href: "https://www.bdrc.io/blog/2023/01/24/karma-pakshi-the-founder-of-the-karmapa-lineage",
            },
            {
              title: t("common.card.bon.title"),
              body: t("schools.reading.bon.body"),
              href: "https://www.bdrc.io/blog/2019/05/10/rare-bon-texts-from-the-bdrc-archive",
            },
            {
              title: t("common.card.tulku.title"),
              body: t("schools.reading.tulku.body"),
              href: "https://www.bdrc.io/blog/2014/08/28/tibetan-tulku-lines-and-networks",
            },
          ],
        },
      ],
    },
  ],
})

/**
 * The collections shown on the collections page, in two groups, each a list of
 * [i18n key, collection, picture]. The card texts live under collections.big.items.
 *
 * - big: ranked by pages of released scans (Élie: pages say more than the number
 *   of texts), counted in the BDRC data repositories in November 2026. Left out:
 *   the TBRC Core Text and Wisdom Masters batches (subscription products, not
 *   provenance), EAP 1150 (Élie: not interesting), LTWA (politically sensitive
 *   in China), Gene Smith's pechas scanned in 2025 and Resources for Translators
 *   (Élie, Nov. 30). The first thirteen run from 4.3 million pages down to
 *   79,000; the last three (TTBBC, the Nepalese manuscripts, Pemako, 22,000 to
 *   13,000 pages) are smaller but here for what they preserve.
 * - partners: images served by the partner library over IIIF, so BDRC has no
 *   page count for them; ranked by number of texts. The EAP collections
 *   (Ogyen Choling, EAP 676) were dropped in Dec. 2026: BUDA showed 1 and 0 of
 *   their texts. Check them again once Élie's EAP import is done.
 */
const COLLECTION_GROUPS: Record<"big" | "partners", [string, string, string][]> = {
  big: [
    ["fpl", "PR1FPL01", "/assets/fpl/hero-wrapper.jpg"],
    ["geneSmith", "PR3KG13", "/assets/gettingStarted/collections/gene-smith.jpg"],
    ["nlm", "PR1NLM00", "/assets/exhibitions/mongolia/hero.jpg"],
    ["pl480", "PR1PL480", "/assets/gettingStarted/pl480/rinchen-terdzo.jpg"],
    ["khmer", "PR1KDPP00", "/assets/exhibitions/khmer/hero.jpg"],
    ["tmpv", "PR1VIENNA00", "/assets/gettingStarted/collections/tmpv.jpg"],
    ["lokesh", "PR1LOKESH01", "/assets/gettingStarted/collections/lokesh.jpg"],
    ["cihts", "PR1CIHTS00", "/assets/gettingStarted/collections/cihts.jpg"],
    ["nechu", "PR1NCLK", "/assets/gettingStarted/collections/nechu.jpg"],
    ["eap1490", "PR1ER2", "/assets/gettingStarted/collections/eap1490.jpg"],
    ["palpung", "PR1KG1", "/assets/gettingStarted/collections/palpung.jpg"],
    ["yeshede", "PR3KG2", "/assets/gettingStarted/collections/yeshede.jpg"],
    ["ngmpp", "PR1NGMPP00", "/assets/gettingStarted/collections/ngmpp.jpg"],
    ["ttbbc", "PR1TIBET00", "/assets/gettingStarted/collections/ttbbc.jpg"],
    ["nepal", "PR1NEPAL00", "/assets/exhibitions/nepal/hero.jpg"],
    ["pemako", "PR1PEMAKOD00", "/assets/gettingStarted/collections/pemako.jpg"],
  ],
  partners: [
    ["leiden", "PR0LULDC001", "/assets/gettingStarted/collections/leiden.jpg"],
    ["waddell", "PR0SBB001", "/assets/gettingStarted/collections/waddell.jpg"],
    ["cudl", "PR0CDL01", "/assets/gettingStarted/collections/cudl.jpg"],
    ["utokyo", "PR0UTSAT001", "/assets/gettingStarted/collections/utokyo.jpg"],
    ["hodgson", "PR0IA_HOD01", "/assets/gettingStarted/collections/hodgson.jpg"],
  ],
}

/**
 * One group of collections as a section. Each card links the collection in BUDA
 * first, then its exhibition or guide when there is one (lib/collectionPage).
 */
function collectionSection(t: HubT, group: keyof typeof COLLECTION_GROUPS): HubSection {
  return {
    title: t(`collections.${group}.title`),
    blocks: [
      { kind: "prose", children: <p>{t(`collections.${group}.intro`)}</p> },
      {
        kind: "cards",
        // the partners fit on one row of five
        columns: group === "partners" ? 5 : 4,
        cards: COLLECTION_GROUPS[group].map(([key, pr, src]) => {
          const record = `/show/bdr:${pr}`
          const page = collectionPage(pr)
          return {
            title: t(`collections.big.items.${key}.title`),
            body: t(`collections.big.items.${key}.body`),
            image: { src },
            links: [
              { label: t("common.ctaArchives"), href: record },
              ...(page === record
                ? []
                : [{ label: t(page.startsWith(GS) ? "collections.big.seeOrientation" : "common.ctaExhibition"), href: page }]),
            ],
          }
        }),
      },
    ],
  }
}

const COLLECTIONS: PageBuilder = (t) => ({
  slug: "collections",
  title: t("collections.title"),
  description: t("collections.description"),
  eyebrow: t("common.eyebrow.catalog"),
  standfirst: t("collections.standfirst"),
  hero: "/assets/khmer.jpg",
  ctas: [{ label: t("collections.cta"), href: "/osearch/search?type%5B0%5D=Collection" }],
  sections: [
    // Élie's feedback: "most big collections should be there", and what the page
    // offers should be plain from its content. See COLLECTION_GROUPS.
    collectionSection(t, "big"),
    collectionSection(t, "partners"),
    {
      title: t("common.section.find"),
      blocks: [
        {
          kind: "prose",
          children: [
            <p key="1">{rich(t, "collections.find.p1", { pl480: <a href={`${GS}/pl480`} /> })}</p>,
            <p key="2">{t("collections.find.p2")}</p>,
          ],
        },
      ],
    },
    {
      title: t("common.section.why"),
      blocks: [{ kind: "why", children: <p>{t("collections.why.body")}</p> }],
    },
    {
      title: t("common.section.arriveQuery"),
      blocks: [
        {
          kind: "steps",
          items: [
            rich(t, "collections.arrive.step1"),
            t("collections.arrive.step2"),
            t("collections.arrive.step3"),
          ],
          guide: readingGuide(t, "cards"),
        },
      ],
    },
    {
      title: t("common.section.deeper"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("pl480.title"),
              body: t("collections.deeper.pl480.body"),
              href: `${GS}/pl480`,
              primary: true,
            },
            {
              title: t("recentAcquisitions.title"),
              body: t("collections.deeper.recent.body"),
              href: `${GS}/recent-acquisitions`,
            },
            {
              title: t("places.title"),
              body: t("collections.deeper.places.body"),
              href: `${GS}/places`,
            },
          ],
        },
      ],
    },
    {
      title: t("common.section.reading"),
      blocks: [
        {
          kind: "prose",
          children: <p>{t("collections.reading.intro")}</p>,
        },
        {
          kind: "cards",
          cards: [
            {
              title: t("collections.reading.india.title"),
              body: t("collections.reading.india.body"),
              href: "https://www.bdrc.io/blog/2021/03/19/indian-partners-and-their-collections",
            },
            {
              title: t("collections.reading.mongolia.title"),
              body: t("collections.reading.mongolia.body"),
              href: "https://www.bdrc.io/blog/2018/09/11/digitizing-the-national-library-of-mongolia",
            },
            {
              title: t("common.card.thailand.title"),
              body: t("collections.reading.thailand.body"),
              href: "https://www.bdrc.io/blog/2018/06/28/bdrc-in-thailand-2",
            },
            {
              title: t("common.card.discovery.title"),
              body: t("collections.reading.discovery.body"),
              href: "https://www.bdrc.io/blog/2024/07/30/discovery-to-digitization-amplifying-religious-text-publication-in-tibet",
            },
            {
              title: t("common.card.programs.title"),
              body: t("collections.reading.programs.body"),
              href: "https://www.bdrc.io/programs",
            },
          ],
        },
      ],
    },
  ],
})

/** A highlight picture of the PL480 page, cropped from the reprint's own scan. */
const pl480Img = (file: string): Thumb => ({ src: `/assets/gettingStarted/pl480/${file}` })

const PL480: PageBuilder = (t) => {
  const browse = { label: t("pl480.cta"), href: "/osearch/search?inCollection%5B0%5D=PR1PL480" }
  return {
    slug: "pl480",
    title: t("pl480.title"),
    description: t("pl480.description"),
    eyebrow: t("common.eyebrow.catalog"),
    standfirst: t("pl480.standfirst"),
    hero: "/assets/support-bg.jpg",
    ctas: [browse],
    sections: [
      {
        title: t("common.section.find"),
        blocks: [{ kind: "prose", children: <p>{t("pl480.find.p1")}</p> }],
      },
      {
        title: t("common.section.why"),
        blocks: [{ kind: "why", children: <p>{rich(t, "pl480.why.body")}</p> }],
      },
      {
        title: t("common.section.arriveQuery"),
        blocks: [
          {
            kind: "steps",
            items: [t("pl480.arrive.step1"), rich(t, "pl480.arrive.step2"), t("pl480.arrive.step3")],
            guide: readingGuide(t, "cards"),
          },
        ],
      },
      {
        // A few works across schools and fields, then the way into all of them.
        // Pictures: bdr:W20578 p.8, W20877 p.9, W30134 p.3, W1KG9090 p.5 (iiif.bdrc.io).
        title: t("pl480.highlights.title"),
        blocks: [
          {
            kind: "cards",
            cards: [
              {
                title: t("pl480.highlights.terdzo.title"),
                body: t("pl480.highlights.terdzo.body"),
                href: "/show/bdr:MW20578",
                image: pl480Img("rinchen-terdzo.jpg"),
              },
              {
                title: t("pl480.highlights.damngak.title"),
                body: t("pl480.highlights.damngak.body"),
                href: "/show/bdr:MW20877",
                image: pl480Img("damngak-dzo.jpg"),
              },
              {
                title: t("pl480.highlights.gyushi.title"),
                body: t("pl480.highlights.gyushi.body"),
                href: "/show/bdr:MW30134",
                image: pl480Img("gyushi.jpg"),
              },
              {
                title: t("pl480.highlights.tsangnyon.title"),
                body: t("pl480.highlights.tsangnyon.body"),
                href: "/show/bdr:MW1KG9090",
                image: pl480Img("tsangnyon.jpg"),
              },
            ],
          },
          { kind: "cta", cta: browse },
        ],
      },
      {
        title: t("common.section.deeper"),
        blocks: [
          {
            kind: "cards",
            cards: [
              {
                title: t("pl480.deeper.trust.title"),
                body: t("pl480.deeper.trust.body"),
                href: "https://www.bdrc.io/blog/2026/02/05/returning-the-trust/",
                primary: true,
              },
              {
                title: t("pl480.deeper.exhibition.title"),
                body: t("pl480.deeper.exhibition.body"),
                href: "/exhibition/gene-smith",
                image: { src: "/assets/exhibitions/gene-smith/hero.jpg" },
              },
              {
                title: t("pl480.deeper.collections.title"),
                body: t("pl480.deeper.collections.body"),
                href: `${GS}/collections`,
              },
            ],
          },
        ],
      },
    ],
  }
}

const PEOPLE: PageBuilder = (t) => ({
  slug: "people",
  title: t("people.title"),
  description: t("people.description"),
  eyebrow: t("common.eyebrow.catalog"),
  standfirst: t("people.standfirst"),
  hero: "/assets/lib-buda.jpg",
  ctas: [{ label: t("people.cta"), href: "/osearch/search?type%5B0%5D=Person" }],
  sections: [
    {
      title: t("common.section.find"),
      blocks: [
        {
          kind: "prose",
          children: [<p key="1">{t("people.find.p1")}</p>, <p key="2">{t("people.find.p2")}</p>],
        },
      ],
    },
    {
      title: t("common.section.why"),
      blocks: [{ kind: "why", children: <p>{t("people.why.body")}</p> }],
    },
    {
      title: t("common.section.arriveQuery"),
      blocks: [
        {
          kind: "steps",
          items: [
            rich(t, "people.arrive.step1"),
            rich(t, "people.arrive.step2"),
            t("people.arrive.step3"),
          ],
          guide: readingGuide(t, "cards"),
        },
      ],
    },
    {
      title: t("common.section.deeper"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("people.deeper.tsongkhapa.title"),
              body: t("people.deeper.tsongkhapa.body"),
              href: "/show/bdr:P64",
              // A person record has no picture; the Living Library's own person
              // mark stands in for one.
              image: { src: "/assets/icons/person.svg", icon: true },
              cta: t("common.openRecord"),
              primary: true,
            },
            {
              title: t("people.deeper.schools.title"),
              body: t("people.deeper.schools.body"),
              href: `${GS}/schools`,
            },
            {
              title: t("search.title"),
              body: t("people.deeper.search.body"),
              href: `${GS}/search`,
            },
          ],
        },
      ],
    },
    {
      title: t("common.section.reading"),
      blocks: [
        { kind: "prose", children: <p>{t("people.reading.intro")}</p> },
        {
          kind: "cards",
          cards: [
            {
              title: t("people.reading.lotsawa.title"),
              body: t("people.reading.lotsawa.body"),
              href: "https://www.bdrc.io/blog/2021/06/28/lotsawa-the-eyes-of-the-world",
            },
            {
              title: t("people.reading.authors.title"),
              body: t("people.reading.authors.body"),
              href: "https://www.bdrc.io/blog/2022/01/21/the-authors-and-translators-identification-initiative",
            },
            {
              title: t("common.card.tulku.title"),
              body: t("people.reading.tulku.body"),
              href: "https://www.bdrc.io/blog/2014/08/28/tibetan-tulku-lines-and-networks",
            },
            {
              title: t("people.reading.women.title"),
              body: t("people.reading.women.body"),
              href: "https://www.bdrc.io/blog/2024/03/21/featuring-women-writers-and-female-figures-in-the-bdrc-archive-copy",
            },
            {
              title: t("people.reading.bodKhepa.title"),
              body: t("people.reading.bodKhepa.body"),
              href: "https://www.bdrc.io/blog/2022/08/30/the-collected-works-of-bokepa-the-lost-writings-of-one-of-tibets-greatest-scholars-of-poetry-and-medicine",
            },
          ],
        },
      ],
    },
  ],
})

const PLACES: PageBuilder = (t) => ({
  slug: "places",
  title: t("places.title"),
  description: t("places.description"),
  eyebrow: t("common.eyebrow.catalog"),
  standfirst: t("places.standfirst"),
  hero: `${WP}2025/03/IMG_3419-scaled.jpg`,
  ctas: [{ label: t("places.cta"), href: "/osearch/search?type%5B0%5D=Place" }],
  sections: [
    {
      title: t("common.section.find"),
      blocks: [
        {
          kind: "prose",
          children: [<p key="1">{t("places.find.p1")}</p>, <p key="2">{t("places.find.p2")}</p>],
        },
      ],
    },
    {
      title: t("common.section.why"),
      blocks: [{ kind: "why", children: <p>{t("places.why.body")}</p> }],
    },
    {
      title: t("common.section.arriveQuery"),
      blocks: [
        {
          kind: "steps",
          items: [
            rich(t, "places.arrive.step1"),
            t("places.arrive.step2"),
            t("places.arrive.step3"),
          ],
          guide: readingGuide(t, "cards"),
        },
      ],
    },
    {
      title: t("common.section.deeper"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("formats.title"),
              body: t("places.deeper.formats.body"),
              href: `${GS}/formats`,
            },
            {
              title: t("collections.title"),
              body: t("places.deeper.collections.body"),
              href: `${GS}/collections`,
            },
            {
              title: t("people.title"),
              body: t("places.deeper.people.body"),
              href: `${GS}/people`,
            },
          ],
        },
      ],
    },
    {
      title: t("common.section.reading"),
      blocks: [
        { kind: "prose", children: <p>{t("places.reading.intro")}</p> },
        {
          kind: "cards",
          cards: [
            {
              title: t("places.reading.inner.title"),
              body: t("places.reading.inner.body"),
              href: "https://www.bdrc.io/blog/2022/05/25/discovering-inner-asian-monasteries",
            },
            {
              title: t("common.card.derge.title"),
              body: t("places.reading.derge.body"),
              href: "https://www.bdrc.io/blog/2025/03/14/its-a-miracle-the-derge-printing-house-and-a-temple-in-california-connected-through-twin-preservation-projects",
            },
            {
              title: t("common.card.lamyig.title"),
              body: t("places.reading.lamyig.body"),
              href: "https://www.bdrc.io/blog/2023/08/31/the-tibetan-books-of-living-and-traveling",
            },
            {
              title: t("common.card.cambodia.title"),
              body: t("places.reading.cambodia.body"),
              href: "https://www.bdrc.io/blog/2020/09/30/treasures-from-cambodia",
            },
          ],
        },
      ],
    },
  ],
})

const TOPICS: PageBuilder = (t) => ({
  slug: "topics",
  title: t("topics.title"),
  description: t("topics.description"),
  eyebrow: t("common.eyebrow.catalog"),
  standfirst: t("topics.standfirst"),
  hero: "/assets/lib-reading.jpg",
  ctas: [{ label: t("topics.cta"), href: "/osearch/search?type%5B0%5D=Topic" }],
  sections: [
    {
      title: t("common.section.find"),
      blocks: [
        {
          kind: "prose",
          children: [<p key="1">{t("topics.find.p1")}</p>, <p key="2">{t("topics.find.p2")}</p>],
        },
      ],
    },
    {
      title: t("common.section.why"),
      blocks: [{ kind: "why", children: <p>{t("topics.why.body")}</p> }],
    },
    {
      title: t("common.section.arriveQuery"),
      blocks: [
        {
          kind: "steps",
          items: [
            rich(t, "topics.arrive.step1"),
            rich(t, "topics.arrive.step2"),
            t("topics.arrive.step3"),
          ],
          guide: readingGuide(t, "cards"),
        },
      ],
    },
    {
      title: t("common.section.deeper"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("search.title"),
              body: t("topics.deeper.search.body"),
              href: `${GS}/search`,
            },
            {
              title: t("schools.title"),
              body: t("topics.deeper.schools.body"),
              href: `${GS}/schools`,
            },
            {
              title: t("common.card.welcome.title"),
              body: t("common.card.welcome.body"),
              href: `${GS}/welcome`,
            },
          ],
        },
      ],
    },
    {
      title: t("common.section.reading"),
      blocks: [
        { kind: "prose", children: <p>{t("topics.further.intro")}</p> },
        {
          kind: "cards",
          cards: [
            {
              title: t("common.card.medical.title"),
              body: t("topics.further.medical.body"),
              href: "https://www.bdrc.io/blog/2020/02/28/tibetan-medical-astrological-literature",
            },
            {
              title: t("common.card.lamyig.title"),
              body: t("topics.further.lamyig.body"),
              href: "https://www.bdrc.io/blog/2023/08/31/the-tibetan-books-of-living-and-traveling",
            },
            {
              title: t("common.card.martin.title"),
              body: t("topics.further.histories.body"),
              href: "https://www.bdrc.io/blog/2020/12/21/dan-martins-tibetan-histories",
            },
            {
              title: t("common.card.women.title"),
              body: t("topics.further.women.body"),
              href: "https://www.bdrc.io/blog/2022/12/01/womens-works-in-the-bdrc-archive",
            },
            {
              title: t("topics.further.poetry.title"),
              body: t("topics.further.poetry.body"),
              href: "https://www.bdrc.io/blog/2022/08/30/the-collected-works-of-bokepa-the-lost-writings-of-one-of-tibets-greatest-scholars-of-poetry-and-medicine",
            },
          ],
        },
      ],
    },
  ],
})

/*
 * The three print-method cards open a search over versions, so they carry BUDA's
 * own mark for a version rather than a picture — the way the Tsongkhapa card
 * carries the person mark. /icons is BUDA's namespace on the shared root, as
 * Access.tsx already relies on for the place mark.
 */
const VERSION_MARK: Thumb = { src: "/icons/search/instance.svg", icon: true }

const FORMATS: PageBuilder = (t) => ({
  slug: "formats",
  title: t("formats.title"),
  description: t("formats.description"),
  eyebrow: t("common.eyebrow.catalog"),
  standfirst: t("formats.standfirst"),
  hero: "/assets/impact-bg.jpg",
  ctas: [
    {
      label: t("formats.cta"),
      href: "/osearch/search?printMethod%5B0%5D=PrintMethod_Manuscript",
    },
  ],
  sections: [
    {
      title: t("common.section.find"),
      blocks: [
        { kind: "prose", children: <p>{t("formats.find.p1")}</p> },
        {
          kind: "cards",
          cards: [
            {
              title: t("formats.find.manuscripts.title"),
              body: t("formats.find.manuscripts.body"),
              href: "/osearch/search?printMethod%5B0%5D=PrintMethod_Manuscript",
              cta: t("formats.find.manuscripts.cta"),
              image: VERSION_MARK,
              primary: true,
            },
            {
              // TODO: verify facet value for woodblock prints before deploy
              title: t("formats.find.woodblock.title"),
              body: t("formats.find.woodblock.body"),
              href: "/osearch/search?printMethod%5B0%5D=PrintMethod_Relief_WoodBlock",
              cta: t("formats.find.woodblock.cta"),
              image: VERSION_MARK,
            },
            {
              // TODO: verify facet value for modern publications before deploy
              title: t("formats.find.modern.title"),
              body: t("formats.find.modern.body"),
              href: "/osearch/search?printMethod%5B0%5D=PrintMethod_Modern",
              cta: t("formats.find.modern.cta"),
              image: VERSION_MARK,
            },
          ],
        },
      ],
    },
    {
      title: t("common.section.why"),
      blocks: [{ kind: "why", children: <p>{t("formats.why.body")}</p> }],
    },
    {
      title: t("common.section.arriveQuery"),
      blocks: [
        {
          kind: "steps",
          items: [
            t("formats.arrive.step1"),
            rich(t, "formats.arrive.step2"),
            t("formats.arrive.step3"),
          ],
          guide: readingGuide(t, "cards"),
        },
      ],
    },
    {
      title: t("common.section.deeper"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("places.title"),
              body: t("formats.deeper.places.body"),
              href: `${GS}/places`,
            },
            {
              title: t("tibetanCanon.title"),
              body: t("formats.deeper.canon.body"),
              href: `${GS}/tibetan-canon`,
            },
            {
              title: t("pl480.title"),
              body: t("formats.deeper.pl480.body"),
              href: `${GS}/pl480`,
            },
          ],
        },
      ],
    },
    {
      title: t("common.section.reading"),
      blocks: [
        { kind: "prose", children: <p>{t("formats.further.intro")}</p> },
        {
          kind: "cards",
          cards: [
            {
              title: t("common.card.gilt.title"),
              body: t("formats.further.gilt.body"),
              href: "https://www.bdrc.io/blog/2018/02/12/the-gilt-manuscripts-of-the-fragile-palm-leaves-collection",
            },
            {
              title: t("common.card.woodblock.title"),
              body: t("formats.further.woodblock.body"),
              href: "https://www.bdrc.io/blog/2015/11/18/the-digital-woodblock-reprinting-the-ragya-kanjur-from-tbrc-scans",
            },
            {
              title: t("common.card.derge.title"),
              body: t("formats.further.derge.body"),
              href: "https://www.bdrc.io/blog/2025/03/14/its-a-miracle-the-derge-printing-house-and-a-temple-in-california-connected-through-twin-preservation-projects",
            },
            {
              title: t("common.card.matho.title"),
              body: t("formats.further.matho.body"),
              href: "https://www.bdrc.io/blog/2024/01/10/matho-fragments",
            },
            {
              title: t("formats.further.typewriter.title"),
              body: t("formats.further.typewriter.body"),
              href: "https://www.bdrc.io/blog/2025/06/18/a-close-up-view-of-a-tibetan-typewriter",
            },
          ],
        },
      ],
    },
  ],
})

const ETEXTS: PageBuilder = (t) => ({
  slug: "etexts",
  title: t("etexts.title"),
  description: t("etexts.description"),
  eyebrow: t("common.eyebrow.catalog"),
  standfirst: t("etexts.standfirst"),
  hero: "/assets/lib-ocr.jpg",
  ctas: [{ label: t("etexts.cta"), href: "/osearch/search?etext_access%5B0%5D=3" }],
  sections: [
    {
      title: t("common.section.find"),
      blocks: [
        {
          kind: "prose",
          children: [
            <p key="1">{t("etexts.find.p1")}</p>,
            <p key="2">{t("etexts.find.p2")}</p>,
            <p key="3">{t("etexts.find.p3")}</p>,
          ],
        },
      ],
    },
    {
      title: t("common.section.why"),
      blocks: [{ kind: "why", children: <p>{t("etexts.why.body")}</p> }],
    },
    {
      title: t("common.section.arriveQuery"),
      blocks: [
        {
          kind: "steps",
          items: [
            rich(t, "etexts.arrive.step1"),
            rich(t, "etexts.arrive.step2"),
            t("etexts.arrive.step3"),
          ],
          guide: readingGuide(t, "cards"),
        },
      ],
    },
    {
      title: t("common.section.deeper"),
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: t("search.title"),
              body: t("etexts.deeper.search.body"),
              href: `${GS}/search`,
            },
            {
              title: t("common.card.viewer.title"),
              body: t("etexts.deeper.viewer.body"),
              href: "https://www.bdrc.io/buda-user-guide/image-and-etext-viewer",
            },
            {
              title: t("common.card.welcome.title"),
              body: t("common.card.welcome.body"),
              href: `${GS}/welcome`,
            },
          ],
        },
      ],
    },
    {
      title: t("common.section.reading"),
      blocks: [
        { kind: "prose", children: <p>{t("etexts.further.intro")}</p> },
        {
          kind: "cards",
          cards: [
            {
              title: t("etexts.further.ocr.title"),
              body: t("etexts.further.ocr.body"),
              href: "https://www.bdrc.io/blog/2024/08/28/transforming-tibetan-text-digitization-bdrcs-groundbreaking-ocr-project",
            },
            {
              title: t("etexts.further.app.title"),
              body: t("etexts.further.app.body"),
              href: "https://www.bdrc.io/blog/2025/03/14/bdrc-announces-the-release-of-ocr-app-for-tibetan",
            },
            {
              title: t("etexts.further.ai.title"),
              body: t("etexts.further.ai.body"),
              href: "https://www.bdrc.io/blog/2023/05/09/how-are-we-using-artificial-intelligence-at-bdrc",
            },
          ],
        },
      ],
    },
  ],
})

const BUILDERS: PageBuilder[] = [
  INDEX,
  WELCOME,
  SEARCH,
  READING_A_RESULTS_PAGE,
  RECENT_ACQUISITIONS,
  TRADITION_TIBETAN,
  TRADITION_PALI,
  TRADITION_SANSKRIT,
  TRADITION_CHINESE,
  TIBETAN_CANON,
  SCHOOLS,
  COLLECTIONS,
  PL480,
  PEOPLE,
  PLACES,
  TOPICS,
  FORMATS,
  ETEXTS,
]

/*
 * Slugs and heroes do not depend on the language: built once with a `t` that
 * returns the key, for the lookups that need no text.
 */
const STATIC = BUILDERS.map((build) => build(((key: string) => key) as unknown as HubT))

/** Every path this page set owns — kept in sync with landing-namespace.json. */
export const HUB_PATHS = STATIC.map((p) => (p.slug ? `${GS}/${p.slug}` : GS))

export function findHubPage(t: HubT, slug: string | undefined): HubPage | undefined {
  const i = STATIC.findIndex((p) => p.slug === (slug ?? ""))
  return i < 0 ? undefined : BUILDERS[i](t)
}

/**
 * The hero of the orientation page a card points at, so a card into this set
 * carries the picture of what it opens — the way the bdrc.io cards carry the
 * WordPress thumbnail of the article they open (see ./thumbs).
 */
export function heroThumb(href: string): Thumb | undefined {
  if (href !== GS && !href.startsWith(`${GS}/`)) return undefined
  const slug = href.slice(GS.length).replace(/^\//, "").split(/[?#]/)[0]
  const page = STATIC.find((p) => p.slug === slug)
  return page ? { src: page.hero } : undefined
}
