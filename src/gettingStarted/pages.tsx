import type { ReactNode } from "react"
import type { Thumb } from "./thumbs"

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
 * English only, like the rest of the long-form copy on bdrc.io: the i18n
 * bundles carry the nav label, not these pages.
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
  | { kind: "cards"; cards: HubCard[]; columns?: 6 }
  | { kind: "plates"; plates: HubPlate[] }
  | { kind: "table"; head: [string, string]; rows: [string, ReactNode][] }

export type HubSection = { title: string; blocks: HubBlock[] }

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

/** The link back to the results-page guide, repeated on nearly every page. */
const readingGuide = (label = "Reading a BUDA results page") => (
  <a href={`${GS}/reading-a-results-page`}>{label}</a>
)

const INDEX: HubPage = {
  slug: "",
  title: "Find your way into the archive",
  documentTitle: "Getting started — The Buddhist Digital Archives",
  description:
    "Orientation pages for every door into BUDA: traditions, collections, people, places, topics, and more.",
  eyebrow: "BUDA Orientation",
  standfirst:
    "Each page below opens one door into the Buddhist Digital Archives: what lies behind it, why you might take it, and how to read what you find when you arrive.",
  hero: "/assets/hero.jpg",
  ctas: [{ label: "Start here", href: `${GS}/welcome` }],
  sections: [
    {
      title: "Start here",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "Welcome to the Digital Archives",
              body: "What BUDA is and what it holds.",
              href: `${GS}/welcome`,
              cta: "Read →",
              primary: true,
            },
            {
              title: "Searching the Archives",
              body: "Scripts, spellings, and full-text search.",
              href: `${GS}/search`,
              cta: "Read →",
            },
            {
              title: "Reading a Results Page",
              body: "Filters, cards, record numbers, access levels.",
              href: `${GS}/reading-a-results-page`,
              cta: "Read →",
            },
            {
              title: "Recent Acquisitions",
              body: "The newest scans in the archive.",
              href: `${GS}/recent-acquisitions`,
              cta: "Read →",
            },
          ],
        },
      ],
    },
    {
      title: "The four traditions",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "Tibetan",
              body: "A thousand years of Tibetan writing.",
              href: `${GS}/tradition-tibetan`,
              cta: "Read →",
            },
            {
              title: "Pali & Southeast Asia",
              body: "Palm-leaf manuscripts of the Theravāda world.",
              href: `${GS}/tradition-pali`,
              cta: "Read →",
            },
            {
              title: "Sanskrit",
              body: "Rare survivals in the source language.",
              href: `${GS}/tradition-sanskrit`,
              cta: "Read →",
            },
            {
              title: "Chinese",
              body: "The canon that crossed East Asia.",
              href: `${GS}/tradition-chinese`,
              cta: "Read →",
            },
          ],
        },
      ],
    },
    {
      title: "Ways into the catalog",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "The Tibetan Canon",
              body: "Kangyur and Tengyur, edition by edition.",
              href: `${GS}/tibetan-canon`,
              cta: "Read →",
            },
            {
              title: "Schools of Tibetan Buddhism",
              body: "Nyingma to Geluk, one lineage at a time.",
              href: `${GS}/schools`,
              cta: "Read →",
            },
            {
              title: "Collections",
              body: "The archive by provenance.",
              href: `${GS}/collections`,
              cta: "Read →",
            },
            {
              title: "The PL480 Collection",
              body: "The reprints that seeded BDRC.",
              href: `${GS}/pl480`,
              cta: "Read →",
            },
            {
              title: "People",
              body: "Authors, translators, lineage teachers.",
              href: `${GS}/people`,
              cta: "Read →",
            },
            {
              title: "Places",
              body: "Monasteries, printeries, hermitages.",
              href: `${GS}/places`,
              cta: "Read →",
            },
            {
              title: "Topics",
              body: "Browse by subject, meditation to medicine.",
              href: `${GS}/topics`,
              cta: "Read →",
            },
            {
              title: "How the Books Were Made",
              body: "Manuscripts, woodblocks, modern editions.",
              href: `${GS}/formats`,
              cta: "Read →",
            },
            {
              title: "E-Texts & OCR",
              body: "The searchable layer of the archive.",
              href: `${GS}/etexts`,
              cta: "Read →",
            },
          ],
        },
      ],
    },
  ],
}

const WELCOME: HubPage = {
  slug: "welcome",
  title: "Welcome to the Digital Archives",
  description: "What BUDA is, what it holds, and how to find your way in.",
  eyebrow: "BUDA Orientation · Start Here",
  standfirst: (
    <>
      BUDA is the reading room of the Buddhist Digital Resource Center:{" "}
      <strong>30 million pages</strong> of Buddhist literature, photographed from the original books
      and free to read.
    </>
  ),
  hero: "https://www.bdrc.io/wp-content/uploads/2023/07/pecha-image-for-home-page-scaled.webp",
  ctas: [{ label: "Enter the Archives", href: "/buda" }],
  sections: [
    {
      title: "What you will find",
      blocks: [
        {
          kind: "prose",
          children: (
            <>
              <p>
                The archive holds two kinds of material. <strong>Scans</strong> are photographs of
                physical books: palm-leaf manuscripts, woodblock prints, hand-copied volumes, modern
                editions. <strong>E-texts</strong> are electronic transcriptions of those same works,
                which you can search inside, copy from, and cite. Around both sits a catalog that
                connects every text to its authors, its editions, the places where it was written or
                printed, and the subjects it treats.
              </p>
              <p>
                The collection spans the four great textual traditions of Buddhism: Tibetan, Pali and
                Southeast Asian, Sanskrit, and Chinese. Much of it survives in no other copy, and new
                scans arrive continuously from digitization teams working with monasteries, national
                libraries, and private collections.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "Why enter here",
      blocks: [
        {
          kind: "why",
          children: (
            <p>
              This is the front door. If you already know what you are looking for, the search box
              will take you straight to it, in whichever script or spelling you have. If you are
              exploring, the doors below lead into the archive one tradition, one collection, or one
              question at a time.
            </p>
          ),
        },
      ],
    },
    {
      title: "Go deeper",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "The Tibetan Tradition",
              body: "A thousand years of Tibetan writing, the largest corpus in the archive.",
              href: `${GS}/tradition-tibetan`,
            },
            {
              title: "Pali & Southeast Asia",
              body: "Palm-leaf manuscripts of the Theravāda world.",
              href: `${GS}/tradition-pali`,
            },
            {
              title: "The Sanskrit Tradition",
              body: "Rare survivals in the source language of Indian Buddhism.",
              href: `${GS}/tradition-sanskrit`,
            },
            {
              title: "The Chinese Tradition",
              body: "The canon that carried Buddhism across East Asia.",
              href: `${GS}/tradition-chinese`,
            },
            {
              title: "Searching the Archives",
              body: "One box over everything, in Tibetan script, Wylie, phonetics, or English.",
              href: `${GS}/search`,
            },
            {
              title: "The Tibetan Canon",
              body: "The Kangyur and Tengyur, edition by edition.",
              href: `${GS}/tibetan-canon`,
            },
            {
              title: "Recent Acquisitions",
              body: "The newest scans, straight from the digitization teams.",
              href: `${GS}/recent-acquisitions`,
            },
          ],
        },
      ],
    },
    {
      title: "When you arrive",
      blocks: [
        {
          kind: "steps",
          items: [
            <>
              The <strong>search box</strong> sits at the top of the page. It accepts Tibetan in
              Unicode, Wylie transliteration, or rough phonetics, as well as English and other
              languages.
            </>,
            <>
              Below it, four <strong>tradition doors</strong> scope the archive to Tibetan, Pali and
              Southeast Asian, Sanskrit, or Chinese material.
            </>,
            <>
              Further down, <strong>Recent Acquisitions</strong> lists the newest scans, with a filter
              sidebar for narrowing by collection, language, genre, and more.
            </>,
            <>Reading is free and requires no account. Signing in adds conveniences, nothing more.</>,
          ],
          guide: (
            <>
              First time on a results page?{" "}
              {readingGuide("Here is how to read one.")}
            </>
          ),
        },
      ],
    },
    {
      title: "About BUDA",
      blocks: [
        { kind: "prose", children: <p>The platform, the organization, and the terms of access.</p> },
        {
          kind: "cards",
          cards: [
            {
              title: "The Buddhist Digital Archives",
              body: "What BUDA is and how it was built as a collaborative platform.",
              href: "https://www.bdrc.io/buda-archive",
            },
            {
              title: "Frequently Asked Questions",
              body: "Accounts, downloads, and the questions readers ask most.",
              href: "https://www.bdrc.io/buda-user-guide/frequently-asked-questions",
            },
            {
              title: "Access Policies",
              body: "Why some texts are open and others are not.",
              href: "https://www.bdrc.io/access-policies",
            },
            {
              title: "About BDRC",
              body: "The nonprofit behind the archive, and the work it does.",
              href: "https://www.bdrc.io/about-us",
            },
          ],
        },
      ],
    },
  ],
}

const SEARCH: HubPage = {
  slug: "search",
  title: "Searching the Archives",
  description:
    "How BUDA search works: scripts, spellings, and full-text search inside e-texts.",
  eyebrow: "BUDA Orientation · Start Here",
  standfirst:
    "One search box over the entire archive: titles, authors, places, topics, and the full text of every e-text.",
  hero: "/assets/hero.jpg",
  ctas: [{ label: "Open the search page", href: "/osearch/search" }],
  sections: [
    {
      title: "What you will find",
      blocks: [
        {
          kind: "prose",
          children: (
            <>
              <p>
                Search reaches both layers of the archive: the <strong>catalog</strong> (titles,
                people, places, topics, collections) and the{" "}
                <strong>inside of every e-text</strong>, so a phrase from a prayer or a treatise can
                lead you to the page where it occurs.
              </p>
              <p>
                You do not need to spell anything perfectly. Tibetan can be typed in Unicode, in
                Wylie transliteration, or in rough phonetics: <em>chenrezik</em> will find{" "}
                <em>spyan ras gzigs</em>. Titles and names have many forms, and the catalog records
                the variants, so an approximate attempt usually lands.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "Why enter here",
      blocks: [
        {
          kind: "why",
          children: (
            <p>
              Search is the fastest route when you have a name, a title, or a phrase, however
              imperfectly you can render it. When you have only an interest, the browsing doors serve
              better: the <a href={GS}>orientation pages</a> lead in by tradition, school, subject,
              or collection.
            </p>
          ),
        },
      ],
    },
    {
      title: "When you arrive on a BUDA query page",
      blocks: [
        {
          kind: "steps",
          items: [
            <>
              An unfiltered search returns everything at once: texts, people, places, and topics mixed
              together. The <strong>Type</strong> filter in the sidebar separates them.
            </>,
            <>
              A match <strong>inside an e-text</strong> shows the passage with your phrase
              highlighted; a match on a <strong>title or name</strong> shows the catalog record. The
              two look different for a reason.
            </>,
            <>
              Filters combine. Narrow a search by language, tradition, genre, or century after the
              first results appear rather than trying to build the perfect query up front.
            </>,
          ],
          guide: <>The sidebar and result cards are explained in {readingGuide()}.</>,
        },
      ],
    },
    {
      title: "Go deeper",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "E-Texts & OCR",
              body: "The searchable layer: what it is and how far it reaches.",
              href: `${GS}/etexts`,
            },
            {
              title: "People",
              body: "When the name you have is a person, start from their record instead.",
              href: `${GS}/people`,
            },
            {
              title: "Topics",
              body: "When you have an interest rather than a name.",
              href: `${GS}/topics`,
            },
          ],
        },
      ],
    },
    {
      title: "The full user guide",
      blocks: [
        { kind: "prose", children: <p>Detailed help for getting more out of search.</p> },
        {
          kind: "cards",
          cards: [
            {
              title: "Common Searches",
              body: "The searches most readers need, worked through step by step.",
              href: "https://www.bdrc.io/buda-user-guide/common-searches",
            },
            {
              title: "Search Filters",
              body: "Every facet in the sidebar, explained.",
              href: "https://www.bdrc.io/buda-user-guide/search-filters",
            },
            {
              title: "Work vs. Version",
              body: "The distinction that shapes how results are grouped.",
              href: "https://www.bdrc.io/buda-user-guide/search-by-work-version",
            },
            {
              title: "Tips & Tricks",
              body: "Practical advice for searching Tibetan, Sanskrit, and Pali.",
              href: "https://www.bdrc.io/blog/2021/10/07/tips-tricks-for-your-buda-search",
            },
          ],
        },
      ],
    },
  ],
}

const READING_A_RESULTS_PAGE: HubPage = {
  slug: "reading-a-results-page",
  title: "Reading a BUDA Results Page",
  description:
    "The filter sidebar, the result card, record numbers, and access levels, explained once.",
  eyebrow: "BUDA Orientation · Help",
  standfirst:
    "Nearly every door into the archive lands on the same interface. Five minutes here and none of it will puzzle you again.",
  hero: "/assets/exhibition.jpg",
  ctas: [{ label: "Open a results page", href: "/osearch/search" }],
  sections: [
    {
      title: "The filter sidebar",
      blocks: [
        {
          kind: "prose",
          children: (
            <p>
              Every results page carries a sidebar of filters. Click any value to narrow the list; the
              counts beside each value update as you go, and applied filters can be removed with one
              click.
            </p>
          ),
        },
        {
          kind: "bullets",
          items: [
            <>
              <strong>In Collection</strong> — the archive or project the item belongs to
            </>,
            <>
              <strong>Type</strong> — text, person, place, topic, or collection record
            </>,
            <>
              <strong>Author</strong> — the attributed writer
            </>,
            <>
              <strong>E-text</strong> and <strong>Scans</strong> — what you can read, and under what
              access
            </>,
            <>
              <strong>Print method</strong> — manuscript, woodblock, modern edition
            </>,
            <>
              <strong>Tradition</strong> — school of Tibetan Buddhism, or Bön
            </>,
            <>
              <strong>Genre</strong>, <strong>Language</strong>, <strong>Script</strong>,{" "}
              <strong>Century</strong> — what, in what, how written, and when
            </>,
          ],
        },
      ],
    },
    {
      title: "The result card",
      blocks: [
        {
          kind: "prose",
          children: (
            <p>
              Each card shows the title (often in transliteration), the collection it belongs to, a
              thumbnail of the physical volume, badges for its type and for e-text availability, and a
              line reporting scan access. A timestamp appears on recency-sorted pages. Click anywhere
              on the card to open the full record.
            </p>
          ),
        },
      ],
    },
    {
      title: "Record numbers",
      blocks: [
        {
          kind: "prose",
          children: (
            <p>
              Every record has an identifier, and the letters carry meaning. You will meet these
              constantly, in the interface and in scholarly citations of BDRC resources:
            </p>
          ),
        },
        {
          kind: "table",
          head: ["Prefix", "What it names"],
          rows: [
            ["WA", "a work in the abstract — the text itself, across all its copies"],
            ["MW", "one version or edition of a work — the record you usually cite"],
            ["W", "a set of scans — the photographed volumes"],
            ["IE", "an e-text"],
            ["P", "a person"],
            ["G", "a place"],
            ["T", "a topic"],
            ["PR", "a collection"],
          ],
        },
      ],
    },
    {
      title: "Access levels",
      blocks: [
        {
          kind: "prose",
          children: (
            <p>
              Most of the archive is <strong>Open Access</strong>: every page image freely viewable.
              Where the badge says otherwise, there is a reason.{" "}
              <strong>40-page extract</strong> means the work is under copyright and only the first
              and last twenty images are shown. <strong>Internet Archive only</strong> means the full
              scans are borrowable through our partner's Open Library program. A small number of works
              are <strong>restricted</strong> at the request of the communities that entrusted them to
              us, in keeping with traditional limits on their circulation; the record explains how to
              inquire.
            </p>
          ),
        },
      ],
    },
    {
      title: "Scans and e-texts",
      blocks: [
        {
          kind: "prose",
          children: (
            <p>
              These are the archive's two layers, and a work can have either or both.{" "}
              <strong>Scans</strong> are photographs of the physical pages: complete and faithful, but
              not searchable inside. <strong>E-texts</strong> are transcriptions of the words:
              searchable and copyable, with a quality badge from manually reviewed down to rough OCR.
              When a work has both, its page lets you switch between them, so you can search in the
              e-text and verify against the original image.
            </p>
          ),
        },
      ],
    },
    {
      title: "The full user guide",
      blocks: [
        {
          kind: "prose",
          children: <p>Each of these covers one part of the interface in more detail.</p>,
        },
        {
          kind: "cards",
          cards: [
            {
              title: "Search Filters",
              body: "Every facet in the sidebar, explained one by one.",
              href: "https://www.bdrc.io/buda-user-guide/search-filters",
            },
            {
              title: "Sorting Search Results",
              body: "Changing the order of what you see.",
              href: "https://www.bdrc.io/buda-user-guide/sorting-search-results",
            },
            {
              title: "Work vs. Version",
              body: "The distinction behind the WA and MW numbers above.",
              href: "https://www.bdrc.io/buda-user-guide/search-by-work-version",
            },
            {
              title: "Image and E-text Viewer",
              body: "Reading, comparing, and downloading a text once you open it.",
              href: "https://www.bdrc.io/buda-user-guide/image-and-etext-viewer",
            },
            {
              title: "Access Policies",
              body: "The reasoning behind each access level, first set out by Gene Smith.",
              href: "https://www.bdrc.io/access-policies",
            },
            {
              title: "Frequently Asked Questions",
              body: "Accounts, downloads, and the questions readers ask most.",
              href: "https://www.bdrc.io/buda-user-guide/frequently-asked-questions",
            },
          ],
        },
      ],
    },
  ],
}

const RECENT_ACQUISITIONS: HubPage = {
  slug: "recent-acquisitions",
  title: "Recent Acquisitions",
  description: "The newest scans in the archive, published as digitization teams deliver them.",
  eyebrow: "BUDA Orientation · Start Here",
  standfirst:
    "The living edge of the archive: the newest scans, published as soon as digitization teams deliver them.",
  hero: `${WP}2020/12/4-station-scanning-2019-scaled.jpg`,
  ctas: [{ label: "See the newest scans", href: "/buda#recent-acquisitions" }],
  sections: [
    {
      title: "What you will find",
      blocks: [
        {
          kind: "prose",
          children: (
            <>
              <p>
                The archive is not a finished museum. BDRC teams and partners photograph texts in
                monasteries, national libraries, and private collections across Asia, and the results
                appear here on a rolling basis. A palm-leaf manuscript photographed in Bangkok a few
                weeks ago, a Mongolian xylograph, a volume from a village temple: this page is where
                they surface first.
              </p>
              <p>
                Each entry carries a timestamp, so you can see at a glance how recently it joined the
                collection.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "Why enter here",
      blocks: [
        {
          kind: "why",
          children: (
            <p>
              If you work on a particular region, collection, or genre, checking this page
              periodically is the easiest way to catch new material in your field before it is widely
              known. For everyone else, it is simply the best proof that the archive is alive and
              growing.
            </p>
          ),
        },
      ],
    },
    {
      title: "When you arrive on a BUDA query page",
      blocks: [
        {
          kind: "steps",
          items: [
            <>
              Results are sorted <strong>newest first</strong> by the date a work's scans first
              entered the archive.
            </>,
            <>
              Each card shows how long ago the scans arrived ("16 days ago"), along with the
              collection the work belongs to.
            </>,
            <>
              To follow one project, apply the <strong>Collection</strong> or{" "}
              <strong>Language</strong> filter and keep the newest-first sort. The list then becomes a
              progress report for that project alone.
            </>,
          ],
          guide: <>The cards and filters are explained in {readingGuide()}.</>,
        },
      ],
    },
    {
      title: "Go deeper",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "Collections",
              body: "The archive by provenance: the projects and libraries these scans come from.",
              href: `${GS}/collections`,
            },
            {
              title: "Pali & Southeast Asia",
              body: "Where much of the newest material originates.",
              href: `${GS}/tradition-pali`,
            },
            {
              title: "The Digital Archives",
              body: "The front door, if you are new here.",
              href: `${GS}/welcome`,
            },
          ],
        },
      ],
    },
    {
      title: "Further reading",
      blocks: [
        { kind: "prose", children: <p>How new material reaches the archive.</p> },
        {
          kind: "cards",
          cards: [
            {
              title: "From Discovery to Digitization",
              body: "The journey of a text from a shelf in Tibet to a page you can open.",
              href: "https://www.bdrc.io/blog/2024/07/30/discovery-to-digitization-amplifying-religious-text-publication-in-tibet",
            },
            {
              title: "Diving into the Backlog",
              body: "On the texts waiting in the queue, and the work of bringing them out.",
              href: "https://www.bdrc.io/blog/2015/02/20/diving-into-the-backlog-bringing-wisdom-to-light",
            },
            {
              title: "BDRC Programs",
              body: "The digitization and preservation work behind every new arrival.",
              href: "https://www.bdrc.io/programs",
            },
          ],
        },
      ],
    },
  ],
}

const TRADITION_TIBETAN: HubPage = {
  slug: "tradition-tibetan",
  title: "The Tibetan Tradition",
  description:
    "A thousand years of Tibetan writing: the canon, collected works, histories, and the wider arts and sciences.",
  eyebrow: "BUDA Orientation · Traditions",
  standfirst:
    "The largest body of Tibetan literature ever brought into one library: a thousand years of writing, in scan and in searchable text.",
  hero: "/assets/mission-bg.jpg",
  ctas: [
    {
      label: "Enter the Tibetan collection",
      href: "/tradition/bo/?type[0]=Instance&language[0]=LangBo&sortBy=firstScanSyncDate_desc",
    },
  ],
  sections: [
    {
      title: "What you will find",
      blocks: [
        {
          kind: "prose",
          children: (
            <>
              <p>
                Everything Tibet wrote. The canon in its two halves, the Kangyur and the Tengyur, in
                many editions. The collected works (<em>gsung 'bum</em>) of masters from every school
                of Tibetan Buddhism and from the Bön tradition. Histories, biographies (
                <em>rnam thar</em>), ritual manuals, philosophical treatises, and the wider arts and
                sciences: medicine, grammar, poetics, astrology.
              </p>
              <p>
                The volumes themselves are manuscripts and woodblock prints photographed page by page,
                joined by a growing layer of searchable e-text. Many of these works survive in no other
                copy anywhere; this is the collection BDRC was founded to preserve.
              </p>
              <p>
                For scholars and translators, the catalog records carry Wylie titles, authorship, and
                edition information, and person records connect each author to everything they wrote.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "Why enter here",
      blocks: [
        {
          kind: "why",
          children: (
            <p>
              Most visitors come for Tibetan material, and this door scopes the whole interface to it:
              search, filters, and results all stay within the Tibetan-language collection, with the
              newest scans shown first so returning readers can watch the archive grow.
            </p>
          ),
        },
      ],
    },
    {
      title: "When you arrive on a BUDA query page",
      blocks: [
        {
          kind: "steps",
          items: [
            <>
              The page is <strong>pre-filtered to Tibetan-language works</strong>, sorted newest scans
              first. The sort menu switches to title order or oldest first.
            </>,
            <>
              The two most rewarding first filters are <strong>Tradition</strong> (school of Tibetan
              Buddhism) and <strong>Genre</strong> (biography, commentary, ritual, history).
            </>,
            <>
              Cards show whether a work has scans, e-text, or both, and under what access level.
            </>,
          ],
          guide: <>The sidebar and result cards are explained in {readingGuide()}.</>,
        },
      ],
    },
    {
      title: "Go deeper",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "The Tibetan Canon",
              body: "Kangyur and Tengyur, edition by edition, from Derge to Narthang.",
              href: `${GS}/tibetan-canon`,
              primary: true,
            },
            {
              title: "Schools of Tibetan Buddhism",
              body: "Nyingma, Sakya, Kagyu, Geluk and the others: scope the archive to one lineage.",
              href: `${GS}/schools`,
            },
            {
              title: "People",
              body: "The authors and teachers behind the texts, with dates and name variants.",
              href: `${GS}/people`,
            },
            {
              title: "How the Books Were Made",
              body: "Manuscripts, woodblock prints, and modern editions.",
              href: `${GS}/formats`,
            },
          ],
        },
      ],
    },
    {
      title: "Further reading",
      blocks: [
        { kind: "prose", children: <p>Corners of the Tibetan collection worth knowing about.</p> },
        {
          kind: "cards",
          cards: [
            {
              title: "Medical & Astrological Literature",
              body: "The archive is not only religion: medicine and astrology in the Tibetan corpus.",
              href: "https://www.bdrc.io/blog/2020/02/28/tibetan-medical-astrological-literature",
            },
            {
              title: "Rare Bön Texts",
              body: "Tibet's other great textual tradition, well represented here.",
              href: "https://www.bdrc.io/blog/2019/05/10/rare-bon-texts-from-the-bdrc-archive",
            },
            {
              title: "Women's Works in the Archive",
              body: "The Dakinis' Great Dharma Treasury and the writing of Tibetan women.",
              href: "https://www.bdrc.io/blog/2022/12/01/womens-works-in-the-bdrc-archive",
            },
            {
              title: "Treasures from Mongolia",
              body: "Tibetan-language texts held at the National Library of Mongolia.",
              href: "https://www.bdrc.io/blog/2020/12/17/tibetan-treasures-from-the-national-library-of-mongolia",
            },
            {
              title: "The Matho Fragments",
              body: "The oldest manuscripts ever found in Ladakh: over 433 texts in fragments.",
              href: "https://www.bdrc.io/blog/2024/01/10/matho-fragments",
            },
            {
              title: "Dan Martin's Tibetan Histories",
              body: "The reference bibliography of Tibetan historical writing, linked to the archive.",
              href: "https://www.bdrc.io/blog/2020/12/21/dan-martins-tibetan-histories",
            },
          ],
        },
      ],
    },
  ],
}

const TRADITION_PALI: HubPage = {
  slug: "tradition-pali",
  title: "The Pali & Southeast Asian Tradition",
  description:
    "Palm-leaf manuscripts of the Theravāda world, from Cambodia, Thailand, Myanmar and beyond.",
  eyebrow: "BUDA Orientation · Traditions",
  standfirst:
    "Palm-leaf manuscripts of the Theravāda world, from Cambodia, Thailand, Myanmar and beyond, most of them photographed for the first time.",
  hero: "/assets/impact-bg.jpg",
  ctas: [{ label: "Enter the Southeast Asian collection", href: "/tradition/pi/" }],
  sections: [
    {
      title: "What you will find",
      blocks: [
        {
          kind: "prose",
          children: (
            <>
              <p>
                Pali is the canonical language of Theravāda Buddhism, the tradition of Sri Lanka and
                mainland Southeast Asia, and its Tipiṭaka is the oldest complete Buddhist canon.
                Around that core, the region produced a vast manuscript culture in Khmer, Burmese,
                Lanna and other languages, written on palm leaf and mulberry paper.
              </p>
              <p>
                BUDA's Southeast Asian holdings come largely from preservation projects working
                against time: the Fragile Palm Leaves collection assembled in Bangkok, and the Khmer
                Manuscript Heritage Project, which is photographing what survives of Cambodia's
                monastery libraries. A distinctive treasure here is the <em>nissaya</em>: bilingual
                manuscripts that gloss the Pali word by word in the local language, invaluable for the
                history of how the canon was read and taught.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "Why enter here",
      blocks: [
        {
          kind: "why",
          children: (
            <p>
              This is the fastest-growing part of the archive and the material least available
              anywhere else online. The tradition door keeps Pali, Khmer, and Burmese material
              together as the default, rather than at the margins of a Tibetan search.
            </p>
          ),
        },
      ],
    },
    {
      title: "When you arrive on a BUDA query page",
      blocks: [
        {
          kind: "steps",
          items: [
            <>
              Titles appear in transliteration and are often being catalogued for the first time;
              brief or tentative titles are normal for this material.
            </>,
            <>
              The <strong>Language</strong> and <strong>Script</strong> filters (Pali, Khmer, Burmese)
              are the natural first clicks.
            </>,
            <>
              Most items are <strong>scans only</strong> for now; e-text coverage is thinner here than
              in the Tibetan collection.
            </>,
          ],
          guide: <>The sidebar and result cards are explained in {readingGuide()}.</>,
        },
      ],
    },
    {
      title: "Go deeper",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "Collections",
              body: "The preservation projects behind these scans, and their stories.",
              href: `${GS}/collections`,
            },
            {
              title: "Recent Acquisitions",
              body: "New Southeast Asian scans arrive here nearly every week.",
              href: `${GS}/recent-acquisitions`,
            },
            {
              title: "How the Books Were Made",
              body: "What a palm-leaf manuscript is, and why it is fragile.",
              href: `${GS}/formats`,
            },
          ],
        },
      ],
    },
    {
      title: "Further reading",
      blocks: [
        { kind: "prose", children: <p>The projects and partnerships behind this collection.</p> },
        {
          kind: "cards",
          cards: [
            {
              title: "BDRC in Thailand",
              body: "The partnership with the Fragile Palm Leaves Foundation to preserve its palm-leaf manuscripts.",
              href: "https://www.bdrc.io/blog/2018/06/28/bdrc-in-thailand-2",
            },
            {
              title: "The Gilt Manuscripts",
              body: "Over a hundred Kammavācā manuscripts, and how Gene Smith and Peter Skilling found them.",
              href: "https://www.bdrc.io/blog/2018/02/12/the-gilt-manuscripts-of-the-fragile-palm-leaves-collection",
            },
            {
              title: "Treasures from Cambodia",
              body: "Vatt Phum Thmei, the largest Cambodian manuscript library digitized in full.",
              href: "https://www.bdrc.io/blog/2020/09/30/treasures-from-cambodia",
            },
            {
              title: "A Case Study in Pali Literature",
              body: "How one scholar used the archive to trace a monastic boundary dispute in Sri Lanka.",
              href: "https://www.bdrc.io/blog/2022/03/29/what-the-buddhist-digital-archives-offers-scholars-a-case-study-in-pali-literature",
            },
            {
              title: "Fragile Palm Leaves Foundation",
              body: "The Bangkok foundation, a partner since the preservation project began in 1994.",
              href: "https://www.bdrc.io/member/fragile-palm-leaves-foundation",
            },
            {
              title: "A Khmer Buddhist Foundation",
              body: "The partner working to preserve Khmer language, arts, and culture.",
              href: "https://www.bdrc.io/member/the-khmer-buddhist-temple-foundation",
            },
          ],
        },
      ],
    },
  ],
}

const TRADITION_SANSKRIT: HubPage = {
  slug: "tradition-sanskrit",
  title: "The Sanskrit Tradition",
  description: "Rare survivals in the source language of Indian Buddhism.",
  eyebrow: "BUDA Orientation · Traditions",
  standfirst:
    "Rare survivals in the source language of Indian Buddhism: the smallest collection in the archive, and the one with the deepest roots.",
  hero: "/assets/lib-buda.jpg",
  ctas: [{ label: "Enter the Sanskrit collection", href: "/tradition/sa/" }],
  sections: [
    {
      title: "What you will find",
      blocks: [
        {
          kind: "prose",
          children: (
            <>
              <p>
                Sanskrit is the language in which much of Indian Buddhism was composed, and almost
                none of it survived in India itself: the great monastic libraries perished centuries
                ago. What remains reached us through Nepal and Tibet, copied and recopied on palm leaf
                and paper. Here you will find Nepalese manuscripts, Prajñāpāramitā sūtras, and works
                of the Indian masters whose names anchor the whole later tradition, Nāgārjuna among
                them.
              </p>
              <p>
                This is a small, growing collection, and that is part of its character: you can browse
                the whole of it in an afternoon, which no other corner of the archive allows.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "Why enter here",
      blocks: [
        {
          kind: "why",
          children: (
            <p>
              For anyone tracing a Buddhist text back toward its Indian source. Translators working
              from Tibetan will find this the natural place to check whether a Sanskrit witness
              exists; Sanskritists will find manuscripts that circulate nowhere else online.
            </p>
          ),
        },
      ],
    },
    {
      title: "When you arrive on a BUDA query page",
      blocks: [
        {
          kind: "steps",
          items: [
            <>
              The result set is small enough to browse in full; consider reading the list end to end
              before reaching for filters.
            </>,
            <>
              The <strong>Script</strong> filter is the interesting one here: Nepalese hooked script,
              Devanagari, and others each mark a different copying tradition.
            </>,
            <>
              Cards show scan access per item; some manuscripts are high-resolution and a pleasure to
              read in the viewer.
            </>,
          ],
          guide: <>The sidebar and result cards are explained in {readingGuide()}.</>,
        },
      ],
    },
    {
      title: "Go deeper",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "The Tibetan Tradition",
              body: "Where most of Indian Buddhism survives, in translation.",
              href: `${GS}/tradition-tibetan`,
            },
            {
              title: "The Tibetan Canon",
              body: "The Kangyur and Tengyur: the translated counterparts of these texts.",
              href: `${GS}/tibetan-canon`,
            },
            {
              title: "Searching the Archives",
              body: "Look for a specific title or author across all traditions at once.",
              href: `${GS}/search`,
            },
          ],
        },
      ],
    },
    {
      title: "Further reading",
      blocks: [
        {
          kind: "prose",
          children: <p>How this collection is being built, manuscript by manuscript.</p>,
        },
        {
          kind: "cards",
          cards: [
            {
              title: "Nepalese Sanskrit Manuscripts",
              body: "The scanning initiative for Nepal's Buddhist Sanskrit collections.",
              href: "https://www.bdrc.io/blog/2018/04/05/the-nepalese-buddhist-sanskrit-manuscript-scanning-initiative",
            },
            {
              title: "Dispatch from the Field: Nepal",
              body: "What the digitization work looks like on the ground, with local partners.",
              href: "https://www.bdrc.io/blog/2018/08/13/dispatch-from-the-field-nepal",
            },
            {
              title: "The Matho Fragments",
              body: "The oldest Buddhist manuscripts discovered in Ladakh, published online.",
              href: "https://www.bdrc.io/blog/2024/01/10/matho-fragments",
            },
            {
              title: "Sanskrit & Chinese Library Network",
              body: "The collaboration that extended BDRC beyond Tibetan material.",
              href: "https://www.bdrc.io/blog/2017/04/26/announcing-the-sanskrit-and-chinese-buddhist-library-network",
            },
          ],
        },
      ],
    },
  ],
}

const TRADITION_CHINESE: HubPage = {
  slug: "tradition-chinese",
  title: "The Chinese Tradition",
  description: "The canonical stream that carried Buddhism across East Asia.",
  eyebrow: "BUDA Orientation · Traditions",
  standfirst:
    "The canonical stream that carried Buddhism across East Asia, built by one of history's great translation enterprises.",
  hero: "/assets/lib-ocr.jpg",
  ctas: [{ label: "Enter the Chinese collection", href: "/tradition/zh/" }],
  sections: [
    {
      title: "What you will find",
      blocks: [
        {
          kind: "prose",
          children: (
            <>
              <p>
                Alongside the Pali and Tibetan canons, the Chinese canon is the third great
                transmission of Buddhist literature. It was built over centuries by translators,
                Xuanzang the most famous among them, who carried texts from India and rendered them
                into Chinese; from China the canon travelled onward to Korea, Japan, and Vietnam.
              </p>
              <p>
                BUDA's Chinese holdings are a growing collection of canonical and related works. Many
                of them also exist in Tibetan translation, which makes this one of the few places
                where the two canons can be consulted side by side under one catalog.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "Why enter here",
      blocks: [
        {
          kind: "why",
          children: (
            <p>
              For readers of East Asian Buddhism, and for comparativists: when a text exists in both
              Chinese and Tibetan, the parallel witness is often the key to a difficult passage.
              Translators working across the canons will find the shared catalog records especially
              useful.
            </p>
          ),
        },
      ],
    },
    {
      title: "When you arrive on a BUDA query page",
      blocks: [
        {
          kind: "steps",
          items: [
            <>Titles are displayed in Chinese characters; search accepts characters directly.</>,
            <>
              The <strong>Century</strong> filter is a good first click for placing material
              historically.
            </>,
            <>Cards show scan and e-text availability per work, as everywhere in the archive.</>,
          ],
          guide: <>The sidebar and result cards are explained in {readingGuide()}.</>,
        },
      ],
    },
    {
      title: "Go deeper",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "The Tibetan Canon",
              body: "The parallel canon, edition by edition.",
              href: `${GS}/tibetan-canon`,
            },
            {
              title: "Searching the Archives",
              body: "Search in Chinese characters across the whole archive.",
              href: `${GS}/search`,
            },
            {
              title: "The Digital Archives",
              body: "The front door, if you are new here.",
              href: `${GS}/welcome`,
            },
          ],
        },
      ],
    },
    {
      title: "Further reading",
      blocks: [
        {
          kind: "prose",
          children: <p>How the Chinese collection came to be part of the archive.</p>,
        },
        {
          kind: "cards",
          cards: [
            {
              title: "Sanskrit & Chinese Library Network",
              body: "The collaboration that extended BDRC beyond Tibetan material.",
              href: "https://www.bdrc.io/blog/2017/04/26/announcing-the-sanskrit-and-chinese-buddhist-library-network",
            },
            {
              title: "An Online Library for China",
              body: "Built with Zhejiang University, for readers inside China.",
              href: "https://www.bdrc.io/blog/2017/11/17/meet-bdrcs-new-mobile-app-and-online-library-for-china",
            },
            {
              title: "BDRC Programs",
              body: "The preservation and access work across every tradition.",
              href: "https://www.bdrc.io/programs",
            },
          ],
        },
      ],
    },
  ],
}

const TIBETAN_CANON: HubPage = {
  slug: "tibetan-canon",
  title: "The Tibetan Canon",
  description: "The Kangyur and the Tengyur, in every edition we have scanned.",
  eyebrow: "BUDA Orientation · The Catalog",
  standfirst:
    "The Kangyur and the Tengyur: the two halves of the Tibetan Buddhist canon, in every edition we have scanned.",
  hero: `${WP}2020/02/Pages-from-the-Degge-Kangyur.jpg`,
  ctas: [
    { label: "Kangyur editions", href: "/osearch/associated/WA0BC001/search" },
    { label: "Tengyur editions", href: "/osearch/associated/WA0BC002/search", ghost: true },
  ],
  sections: [
    {
      title: "What you will find",
      blocks: [
        {
          kind: "prose",
          children: (
            <>
              <p>
                The Tibetan canon has two parts. The <strong>Kangyur</strong> ("Translated Words")
                collects the discourses and tantras attributed to the Buddha; the{" "}
                <strong>Tengyur</strong> ("Translated Treatises") collects the Indian commentaries and
                treatises that interpret them. Together they represent the largest sustained
                translation project of the medieval world.
              </p>
              <p>
                The canon exists not as one book but as a family of <strong>editions</strong>: the
                same collection carved onto woodblocks or copied by hand at different times and
                places — Derge, Narthang, Choné, Lhasa, and others. Comparing these editions is a
                scholarly discipline in its own right, and BUDA is one of the few places where you can
                open several of them side by side. Translators will recognize the edition sigla of
                critical apparatus (D for Derge, N for Narthang, C for Choné) as real shelves here
                rather than abbreviations.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "Why enter here",
      blocks: [
        {
          kind: "why",
          children: (
            <p>
              The canon is the anchor of the whole Tibetan collection, and the most likely thing a
              first-time visitor has heard of. This page turns the name into a shelf of real, openable
              books: choose an edition, open a volume, and read the actual woodblock print.
            </p>
          ),
        },
      ],
    },
    {
      title: "When you arrive on a BUDA query page",
      blocks: [
        {
          kind: "steps",
          items: [
            <>
              Each result is <strong>one entire edition</strong> of the canon, a set that can run past
              a hundred volumes, not an individual text.
            </>,
            <>
              Open an edition's record and use its <strong>outline</strong> to descend to individual
              works, chapters, and page images.
            </>,
            <>
              <strong>Access badges vary by edition</strong>: some are fully open, others carry
              restrictions. The badge on each card tells you before you click.
            </>,
          ],
          guide: <>The cards and badges are explained in {readingGuide()}.</>,
        },
      ],
    },
    {
      title: "Go deeper",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "Open the Derge Kangyur",
              body: "The most cited edition: 103 volumes, carved at Derge in the eighteenth century.",
              href: "/show/bdr:MW22084",
              // BUDA's own IIIF thumbnail for the record — the edition's title
              // page. A pecha is far wider than the frame, so it is letterboxed
              // rather than cropped to a slice.
              image: {
                src: "https://iiif.bdrc.io/bdr:MW22084::thumbnail/full/!1000,130/0/default.jpg",
                contain: true,
              },
              cta: "Open the record →",
              primary: true,
            },
            {
              title: "Schools of Tibetan Buddhism",
              body: "The traditions that transmitted and commented on the canon.",
              href: `${GS}/schools`,
            },
            {
              title: "How the Books Were Made",
              body: "What a woodblock edition is, and why the printery matters.",
              href: `${GS}/formats`,
            },
          ],
        },
      ],
    },
    {
      title: "Further reading",
      blocks: [
        {
          kind: "prose",
          children: (
            <p>Stories of individual canon editions, and how they were found and preserved.</p>
          ),
        },
        {
          kind: "cards",
          cards: [
            {
              title: "The Hunt for the Ragya Kangyur",
              body: "A decades-long search, and the monks of Ragya Monastery who made the preservation possible.",
              href: "https://www.bdrc.io/blog/2015/04/23/the-hunt-for-the-ragya-kangyur",
            },
            {
              title: "The Digital Woodblock",
              body: "Scans returning to paper: a thousand copies of the Ragya Kangyur printed for monasteries.",
              href: "https://www.bdrc.io/blog/2015/11/18/the-digital-woodblock-reprinting-the-ragya-kanjur-from-tbrc-scans",
            },
            {
              title: "The Rockhill Kangyur",
              body: "An edition from the Library of Congress collection, released for download.",
              href: "https://www.bdrc.io/blog/2015/03/06/the-library-of-congress-rockhill-kangyur-release",
            },
            {
              title: "The Ablaikit Kangyur Fragment",
              body: "A detective story: identifying a fragment and the edition it came from.",
              href: "https://www.bdrc.io/blog/2025/04/18/solving-the-mystery-of-the-ablaikit-kangyur-fragment",
            },
            {
              title: "Manuscripts in the Himalayas",
              body: "The Vienna project behind Resources for Kanjur and Tanjur Studies.",
              href: "https://www.bdrc.io/blog/2021/09/21/seeking-buddhist-manuscripts-in-the-himalayas-the-tibetan-manuscripts-project-of-vienna",
            },
          ],
        },
      ],
    },
  ],
}

/** Works / Teachers pairs for one school, as facet links into the library app. */
const school = (tradition: string, worksLabel = "Works") => [
  { label: worksLabel, href: `/osearch/search?associatedTradition[0]=${tradition}` },
  { label: "Teachers", href: `/osearch/search?type[0]=Person&associatedTradition[0]=${tradition}` },
]

/*
 * The plates BUDA's Tibetan tradition page opens with, ported as they are:
 * /tbrc/ is BUDA's namespace on the shared root (see README), so these paths
 * resolve from here too — in production by the merged tree, in dev through the
 * proxy in vite.config.ts.
 */
const TIBETAN_PLATES: HubPlate[] = [
  { label: "Bon", href: "/tradition/bo/bon", img: "/tbrc/bon.jpg" },
  { label: "Nyingma", href: "/tradition/bo/nyingma", img: "/tbrc/nyingma.jpg" },
  { label: "Geluk", href: "/tradition/bo/geluk", img: "/tbrc/gelug.jpg" },
  { label: "Kagyu", href: "/tradition/bo/kagyu", img: "/tbrc/kagyu.jpg" },
  { label: "Sakya", href: "/tradition/bo/sakya", img: "/tbrc/sakya.jpg" },
  { label: "Jonang", href: "/tradition/bo/jonang", img: "/tbrc/jonang2.jpg" },
  { label: "Rime", href: "/tradition/bo/rime", img: "/tbrc/rismed.jpg" },
  { label: "Kadam", href: "/tradition/bo/kadampa", img: "/tbrc/kadam.jpg" },
  { label: "Shije", href: "/tradition/bo/zhije", img: "/tbrc/shije.jpg" },
  { label: "Poetry", href: "/tradition/bo/poetry", img: "/tbrc/poetry.jpg" },
  { label: "History", href: "/tradition/bo/history", img: "/tbrc/history.jpg" },
  { label: "Notice of Contents", href: "/tradition/bo/karchak", img: "/tbrc/karchak.jpg" },
]

const SCHOOLS: HubPage = {
  slug: "schools",
  title: "Schools of Tibetan Buddhism",
  description:
    "Nyingma, Kadam, Sakya, Kagyu, Geluk, Jonang, Rimé and Bön: scope the archive to one lineage.",
  eyebrow: "BUDA Orientation · The Catalog",
  standfirst:
    "Tibetan Buddhism moves in several great schools, each with its own lineages, monasteries, and literature. Scope the archive to any one of them.",
  hero: `${WP}2020/01/Notebooks-about-Kagyu-history-and-literature-1.jpg`,
  sections: [
    {
      title: "Selected works by school",
      blocks: [
        {
          kind: "prose",
          children: (
            <p>
              The same plates the{" "}
              <a href="/tradition/bo/?type[0]=Instance&language[0]=LangBo&sortBy=firstScanSyncDate_desc">
                Tibetan tradition page
              </a>{" "}
              opens with: each one is a shelf of selected works, by school and by genre.
            </p>
          ),
        },
        {
          kind: "plates",
          plates: TIBETAN_PLATES,
        },
      ],
    },
    {
      title: "When you arrive on a Selected Works page",
      blocks: [
        {
          kind: "steps",
          items: [
            <>
              A plate opens <strong>Selected Works</strong> for that school or genre — a shelf our
              librarians chose, not a search, so there is no filter sidebar and no result count.
            </>,
            <>
              The shelf is divided into <strong>categories</strong>: Nyingma opens on Compilations,
              Collected Writings, Revelations of Concealed Teachings and the Philosophical
              Traditions. Open one to reach the works themselves.
            </>,
            <>
              <strong>Back</strong> returns to the Tibetan tradition page, where all twelve plates
              sit together.
            </>,
          ],
        },
      ],
    },
    {
      title: "Choose a school",
      blocks: [
        {
          kind: "prose",
          children: (
            <p>
              A capsule for each plate above. The schools open the archive filtered to that tradition —
              its works, or the teachers who wrote them; the last three are genres rather than
              schools, and open their curated shelf. A note before you choose: tradition labels are
              editorial. Many texts belong to several schools, or to none, so treat the filter as a
              lens rather than a wall.
            </p>
          ),
        },
        {
          kind: "cards",
          cards: [
            {
              title: "Bön",
              body: "Alongside the Buddhist schools, Tibet's Bön tradition maintains its own canon, its own lineages, and a vast ritual and philosophical literature, well represented in the archive.",
              links: school("TraditionBon"),
            },
            {
              title: "Nyingma",
              body: 'The "Ancient" school, rooted in Tibet\'s first transmission of Buddhism and the figure of Padmasambhava. Its literature includes the treasure (terma) revelations and the works of Longchenpa, whose Seven Treasuries remain its philosophical summit.',
              links: school("TraditionNyingma"),
            },
            {
              title: "Geluk",
              body: "The school of Tsongkhapa, whose Great Treatise on the Stages of the Path (Lamrim Chenmo) anchors its curriculum. From Ganden monastery its influence spread across Tibet and Mongolia; the Dalai Lamas belong to this tradition.",
              links: school("TraditionGeluk"),
            },
            {
              title: "Kagyu",
              body: "The lineages descending from Marpa the Translator, the poet Milarepa, and Gampopa, carried today by several branches. The largest, the Karma Kagyu, is led by the line of the Karmapas; the other branches appear under their own names in the Tradition filter.",
              // Karma Kagyu is the branch with the material; the body says so, and
              // the other branches are their own facet values (see the note there).
              links: school("TraditionKarmaKagyu"),
            },
            {
              title: "Sakya",
              body: 'The school of the five founding masters of Sakya monastery, among them Sakya Paṇḍita, one of Tibet\'s great scholars. Its core transmission is the Lamdre, the "Path with its Fruit."',
              links: school("TraditionSakya"),
            },
            {
              title: "Jonang",
              body: 'The school of Dolpopa and Tāranātha, famous for its zhentong ("other-emptiness") philosophy and for surviving centuries of eclipse in the far east of Tibet.',
              links: school("TraditionJonang"),
            },
            {
              title: "Rimé",
              body: "The nineteenth-century non-sectarian movement of Jamgön Kongtrul and Jamyang Khyentse Wangpo, whose great compendia gathered teachings from every school and preserved many that would otherwise be lost.",
              links: school("TraditionRime"),
            },
            {
              title: "Kadam",
              body: "The eleventh-century school of Atiśa's followers, source of the mind-training (lojong) literature. Its lineages were later absorbed by the other schools, above all the Geluk.",
              links: school("TraditionKadam"),
            },
            {
              title: "Shije",
              body: 'The "Pacification of Suffering", brought from India by Padampa Sangye and carried outside the great monastic schools, alongside the Chöd of his student Machig Labdrön.',
              links: school("TraditionZhije"),
            },
            // The last three are topics in BUDA's tradition config (tmp:T281,
            // tmp:T1134, tmp:T13), not traditions, so there is no
            // associatedTradition facet to send them to: they open the same
            // curated shelf their plate does.
            {
              title: "Poetry",
              body: "Tibetan poetics — the art of kāvya, taken up from the Indian treatises and practised for centuries in verse, praise and ornament.",
              links: [{ label: "Works", href: "/tradition/bo/poetry" }],
            },
            {
              title: "History",
              body: "Histories of the dharma and of the lineages that carried it: how Tibet told the story of its own transmission.",
              links: [{ label: "Works", href: "/tradition/bo/history" }],
            },
            {
              title: "Notice of Contents",
              body: "The dkar chag: the catalogue a collection or a printery makes of itself, and one of the most useful genres for finding your way through a large set.",
              links: [{ label: "Works", href: "/tradition/bo/karchak" }],
            },
          ],
          columns: 6,
        },
      ],
    },
    {
      title: "When you arrive on a BUDA query page",
      blocks: [
        {
          kind: "steps",
          items: [
            <>
              A capsule's <strong>Works</strong> link opens a search with the tradition filter
              already applied; it appears in the sidebar and can be removed with one click.
            </>,
            <>
              The best second move is the <strong>Genre</strong> filter: Nyingma plus Biography, or
              Geluk plus Commentary, quickly produces a readable shelf.
            </>,
            <>
              On a Teachers link, results are <strong>person records</strong>; open one to reach
              everything that person wrote.
            </>,
          ],
          guide: <>The sidebar and result cards are explained in {readingGuide()}.</>,
        },
      ],
    },
    {
      title: "Go deeper",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "The Tibetan Canon",
              body: "The scriptures all the schools share.",
              href: `${GS}/tibetan-canon`,
            },
            {
              title: "People",
              body: "The full biographical index, across every school.",
              href: `${GS}/people`,
            },
          ],
        },
      ],
    },
    {
      title: "Further reading",
      blocks: [
        {
          kind: "prose",
          children: <p>Introductions to individual traditions and their literature.</p>,
        },
        {
          kind: "cards",
          cards: [
            {
              title: "The Nyingma Tradition",
              body: "The school's literature in the archive, and the lamas whose friendship built the collection.",
              href: "https://www.bdrc.io/blog/2019/05/17/the-nyingma-tradition",
            },
            {
              title: "The Nyingma Kama Collections",
              body: "The oral transmissions, and how they differ from the treasure literature.",
              href: "https://www.bdrc.io/blog/2014/03/12/the-nyingma-kama-collections",
            },
            {
              title: "The Kagyu Tradition",
              body: "Kagyu literary heritage in the archive, and the lamas who entrusted it.",
              href: "https://www.bdrc.io/blog/2019/05/25/the-kagyu-tradition",
            },
            {
              title: "Karma Pakshi",
              body: "The founder of the Karmapa lineage, advisor to the Mongol Khans.",
              href: "https://www.bdrc.io/blog/2023/01/24/karma-pakshi-the-founder-of-the-karmapa-lineage",
            },
            {
              title: "Rare Bön Texts",
              body: "What the archive holds of Tibet's other great textual tradition.",
              href: "https://www.bdrc.io/blog/2019/05/10/rare-bon-texts-from-the-bdrc-archive",
            },
            {
              title: "Tulku Lines and Networks",
              body: "How the catalog maps incarnation lineages across generations.",
              href: "https://www.bdrc.io/blog/2014/08/28/tibetan-tulku-lines-and-networks",
            },
          ],
        },
      ],
    },
  ],
}

const COLLECTIONS: HubPage = {
  slug: "collections",
  title: "Collections",
  description: "The archive by provenance: bodies of texts that entered BDRC together.",
  eyebrow: "BUDA Orientation · The Catalog",
  standfirst:
    "The archive by provenance: bodies of texts that entered BDRC together, each carrying its own history of survival.",
  hero: "/assets/khmer.jpg",
  ctas: [{ label: "Browse all collections", href: "/osearch/search?type%5B0%5D=Collection" }],
  sections: [
    {
      title: "What you will find",
      blocks: [
        {
          kind: "prose",
          children: (
            <>
              <p>
                A collection is a group of texts with a shared origin: a monastery's library
                photographed on site, a preservation project's output, a national library's holdings,
                a scholar's personal shelves. The range is wide. The{" "}
                <a href={`${GS}/pl480`}>PL480 Collection</a> preserves the reprints that founded
                Tibetan studies in the West; the Fragile Palm Leaves collection gathers Southeast
                Asian manuscripts rescued in Bangkok; Gene Smith's personal collection holds the
                working library of BDRC's founder.
              </p>
              <p>
                Provenance is not bookkeeping. Where a copy comes from tells you which edition it is,
                how it survived, and sometimes why it exists at all.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "Why enter here",
      blocks: [
        {
          kind: "why",
          children: (
            <p>
              For librarians, historians, and anyone tracing a particular archive; for partner
              institutions looking for their own material; and for readers drawn to the survival
              stories, which is where the human drama of preservation lives.
            </p>
          ),
        },
      ],
    },
    {
      title: "When you arrive on a BUDA query page",
      blocks: [
        {
          kind: "steps",
          items: [
            <>
              Each result is a <strong>collection record</strong>, not a text. Open one to read its
              description and browse its contents.
            </>,
            <>
              Collections range from a dozen items to tens of thousands; the count on each record
              tells you the scale before you enter.
            </>,
            <>
              From any text elsewhere in the archive, the "In Collection" line on its card leads back
              to this level.
            </>,
          ],
          guide: <>The cards and filters are explained in {readingGuide()}.</>,
        },
      ],
    },
    {
      title: "Go deeper",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "The PL480 Collection",
              body: "How an American food-aid law helped save Tibetan literature.",
              href: `${GS}/pl480`,
              primary: true,
            },
            {
              title: "Recent Acquisitions",
              body: "Watch the newest collections arrive.",
              href: `${GS}/recent-acquisitions`,
            },
            {
              title: "Places",
              body: "The monasteries and libraries these collections come from.",
              href: `${GS}/places`,
            },
          ],
        },
      ],
    },
    {
      title: "Further reading",
      blocks: [
        {
          kind: "prose",
          children: <p>Individual collections, and the partners who entrusted them.</p>,
        },
        {
          kind: "cards",
          cards: [
            {
              title: "Dharma Jewels Online",
              body: "A guided tour through a selection of the collections in BUDA.",
              href: "https://www.bdrc.io/blog/2021/12/23/dharma-jewels-online-the-bdrc-collections",
            },
            {
              title: "Indian Partners",
              body: "The institutions in India, in many ways the birthplace of this work.",
              href: "https://www.bdrc.io/blog/2021/03/19/indian-partners-and-their-collections",
            },
            {
              title: "The National Library of Mongolia",
              body: "Cataloguing and digitizing its Tibetan manuscripts and xylographs in Ulaanbaatar.",
              href: "https://www.bdrc.io/blog/2018/09/11/digitizing-the-national-library-of-mongolia",
            },
            {
              title: "BDRC in Thailand",
              body: "Preserving the Fragile Palm Leaves collection in Bangkok.",
              href: "https://www.bdrc.io/blog/2018/06/28/bdrc-in-thailand-2",
            },
            {
              title: "From Discovery to Digitization",
              body: "How a collection travels from a shelf in Tibet to the archive.",
              href: "https://www.bdrc.io/blog/2024/07/30/discovery-to-digitization-amplifying-religious-text-publication-in-tibet",
            },
            {
              title: "BDRC Programs",
              body: "The preservation and access work behind every collection here.",
              href: "https://www.bdrc.io/programs",
            },
          ],
        },
      ],
    },
  ],
}

const PL480: HubPage = {
  slug: "pl480",
  title: "The PL480 Collection",
  description: "The exile-era reprints that seeded BDRC, and the story of Gene Smith.",
  eyebrow: "BUDA Orientation · The Catalog",
  standfirst:
    "Texts carried into exile, reprinted so their transmission would not be broken, and shared with the world — the collection that seeded BDRC itself.",
  hero: "/assets/support-bg.jpg",
  ctas: [{ label: "Browse the collection", href: "/osearch/search?inCollection%5B0%5D=PR1PL480" }],
  sections: [
    {
      title: "What you will find",
      blocks: [
        {
          kind: "prose",
          children: (
            <>
              <p>
                When Tibetans went into exile in 1959, among the things they carried were books: texts
                saved at great cost, often the only copies of their kind to leave Tibet. Many
                libraries inside Tibet did not survive the years that followed. In India, Nepal,
                Bhutan, and Sikkim, lamas and lay scholars set about reprinting what had been brought
                out, so that what had been rescued would not be lost a second time.
              </p>
              <p>
                E. Gene Smith came to that effort already formed by the tradition it belonged to. In
                1960 a Rockefeller-funded program brought Tibetan teachers to the University of
                Washington, among them the Sakya scholar and meditation master Deshung Rinpoche; Gene
                studied with him for four years and lived with the Sakya family for five. He went to
                India in 1965 to study with masters of every tradition, and in 1968 joined the Library
                of Congress field office in New Delhi.
              </p>
              <p>
                There he was able to place the resources of a great library at the service of the
                community's work. Public Law 480 was an American food-aid law: countries bought
                surplus US grain in their own currency, and those funds returned to cultural and
                scientific programs in the same country. Gene used them to buy the volumes Tibetan
                publishers were bringing out. The arithmetic mattered more than it may sound.
                Purchasing fifteen or twenty copies at a fair price covered the cost of printing two
                hundred, so a publisher could give the rest to monasteries and practitioners, or sell
                them at cost and print again. Over more than two and a half decades the effort saw
                more than 8,000 volumes into print, spanning every school of Tibetan Buddhism and the
                wider fields of Tibetan learning, most of them opened by prefaces and tables of
                contents Gene wrote himself. Sets went to dozens of research libraries across North
                America and to monasteries, and for a generation they were the working foundation of
                Tibetan studies.
              </p>
              <p>
                Gene understood himself as a temporary steward of what the community had entrusted to
                him, never as a collector. In 1999 he and a group of friends founded the organization
                that became BDRC, to digitize his library — by then the most comprehensive Tibetan
                library outside Asia — and give the texts away freely. Between 2009 and 2011 the
                physical volumes were scanned and shipped to Chengdu, where a library bearing his name
                opened in 2013. "They came from Asia," he told friends, "and Asia is where they
                belong." He died in December 2010, within hours of returning from another journey
                carrying the digital library across Asia. The scans gathered here are the seed from
                which the whole archive grew, and the work of completing the collection continues
                today.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "Why enter here",
      blocks: [
        {
          kind: "why",
          children: (
            <p>
              Come for the story, stay for the texts: the collection remains a remarkably broad
              library of Tibetan literature, and Gene's introductions, later gathered in{" "}
              <em>Among Tibetan Texts</em>, are classics of the field in their own right. Asked once
              how he had managed to gather so much of a scattered literature, he answered simply:
              "Karma, I guess."
            </p>
          ),
        },
      ],
    },
    {
      title: "When you arrive on a BUDA query page",
      blocks: [
        {
          kind: "steps",
          items: [
            <>The collection filter is already applied; each result is one reprinted volume or work.</>,
            <>
              These are <strong>twentieth-century reprints of much older works</strong>: publication
              dates reflect the reprinting, not the original composition.
            </>,
            <>
              The Tradition and Genre filters work well here, since the collection deliberately spans
              every school.
            </>,
          ],
          guide: <>The cards and filters are explained in {readingGuide()}.</>,
        },
      ],
    },
    {
      title: "Go deeper",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "Returning the Trust",
              body: "The final chapter: how Gene's library found its way home to the communities that created it.",
              href: "https://www.bdrc.io/blog/2026/02/05/returning-the-trust/",
              primary: true,
            },
            {
              title: "All Collections",
              body: "The other archives and projects, each with its own history.",
              href: `${GS}/collections`,
            },
            {
              title: "The Tibetan Tradition",
              body: "The full Tibetan collection this seed grew into.",
              href: `${GS}/tradition-tibetan`,
            },
          ],
        },
      ],
    },
    {
      title: "More about Gene Smith",
      blocks: [
        { kind: "prose", children: <p>His life, his teachers, and the vision that became BDRC.</p> },
        {
          kind: "cards",
          cards: [
            {
              title: "E. Gene Smith",
              body: "A biography: Utah in 1936, through the years in India, to the founding of TBRC.",
              href: "https://www.bdrc.io/people/e-gene-smith",
            },
            {
              title: "Remembering Gene Smith",
              body: "BDRC on its founder and the vision the organization still works from.",
              href: "https://www.bdrc.io/blog/2023/12/15/remembering-bdrc-founder-gene-smith",
            },
            {
              title: "Deshung Rinpoche and Gene Smith",
              body: "Lama Migmar Tseten's recollections of the teacher and the student who shaped this work together.",
              href: "https://www.bdrc.io/blog/2014/10/17/remembering-dezhung-rinpoche-and-gene-smith",
            },
            {
              title: "White Lotus",
              body: "The Tibetan-language biography of Jamyang Gene Smith, by BDRC senior librarian Kelsang Lhamo.",
              href: "https://www.bdrc.io/blog/2023/03/28/white-lotus-the-tibetan-biography-of-gene-smith",
            },
            {
              title: "Gene's Personal Collection",
              body: "Digitizing the uncatalogued texts he kept on his own shelves.",
              href: "https://www.bdrc.io/blog/2025/05/09/bdrc-to-digitize-invaluable-tibetan-texts-from-gene-smiths-personal-collection",
            },
            {
              title: "Access Policies",
              body: "The guidelines for who may read what, first set out by Gene himself.",
              href: "https://www.bdrc.io/access-policies",
            },
          ],
        },
      ],
    },
  ],
}

const PEOPLE: HubPage = {
  slug: "people",
  title: "People",
  description: "The biographical index of the archive: authors, translators, lineage teachers.",
  eyebrow: "BUDA Orientation · The Catalog",
  standfirst:
    "The biographical index of the archive: the authors, translators, and lineage teachers behind the texts.",
  hero: "/assets/lib-buda.jpg",
  ctas: [{ label: "Browse all people", href: "/osearch/search?type%5B0%5D=Person" }],
  sections: [
    {
      title: "What you will find",
      blocks: [
        {
          kind: "prose",
          children: (
            <>
              <p>
                A person record gathers what the archive knows about one figure: dates, alternative
                names and titles, incarnation lines, and — most usefully — links to every work they
                wrote, translated, or appear in. Built over decades of cataloguing, this index has
                become a reference work for Tibetan history in its own right.
              </p>
              <p>
                It is also the most reliable way into the texts. Tibetan names and titles have many
                spellings and many forms; a person record collects the variants in one place, so one
                good landing gathers everything.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "Why enter here",
      blocks: [
        {
          kind: "why",
          children: (
            <p>
              "Texts by this teacher" and "texts about this teacher" are among the commonest reasons
              anyone opens the archive. Entering through the person beats searching titles: open
              Tsongkhapa's record and his collected works are one click away, under whatever spelling
              you started from.
            </p>
          ),
        },
      ],
    },
    {
      title: "When you arrive on a BUDA query page",
      blocks: [
        {
          kind: "steps",
          items: [
            <>
              Results are <strong>person records</strong>, not texts. Open a record to reach the
              person's works.
            </>,
            <>
              Names display in Wylie transliteration and Tibetan script. If Wylie is unfamiliar,
              search by rough phonetics instead: <em>tsongkhapa</em> works.
            </>,
            <>
              Records distinguish roles: author, translator, subject of a biography. The same person
              may appear in all three.
            </>,
          ],
          guide: <>The cards and filters are explained in {readingGuide()}.</>,
        },
      ],
    },
    {
      title: "Go deeper",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "Example: Tsongkhapa",
              body: "Open the record of the Geluk founder (1357–1419) and see how a person page works.",
              href: "/show/bdr:P64",
              // A person record has no picture; the Living Library's own person
              // mark stands in for one.
              image: { src: "/assets/icons/person.svg", icon: true },
              cta: "Open the record →",
              primary: true,
            },
            {
              title: "Teachers by school",
              body: "Browse the figures of one tradition at a time.",
              href: `${GS}/schools`,
            },
            {
              title: "Searching the Archives",
              body: "Find a person by any spelling you have.",
              href: `${GS}/search`,
            },
          ],
        },
      ],
    },
    {
      title: "Further reading",
      blocks: [
        {
          kind: "prose",
          children: <p>How the biographical catalog is built, and who it brings to light.</p>,
        },
        {
          kind: "cards",
          cards: [
            {
              title: "Lotsawa: The Eyes of the World",
              body: "On translators, the node in the transmission that lets the rest of us read.",
              href: "https://www.bdrc.io/blog/2021/06/28/lotsawa-the-eyes-of-the-world",
            },
            {
              title: "Authors and Translators Initiative",
              body: "The scholarly project to identify who wrote and who translated what.",
              href: "https://www.bdrc.io/blog/2022/01/21/the-authors-and-translators-identification-initiative",
            },
            {
              title: "Tulku Lines and Networks",
              body: "Mapping incarnation lineages across generations of person records.",
              href: "https://www.bdrc.io/blog/2014/08/28/tibetan-tulku-lines-and-networks",
            },
            {
              title: "Women Writers in the Archive",
              body: "The Database of Contemporary Tibetan Women, expanded and enhanced.",
              href: "https://www.bdrc.io/blog/2024/03/21/featuring-women-writers-and-female-figures-in-the-bdrc-archive-copy",
            },
            {
              title: "The Collected Works of Bod Khepa",
              body: 'Recovering the "lost" writings of a great scholar of poetry and medicine.',
              href: "https://www.bdrc.io/blog/2022/08/30/the-collected-works-of-bokepa-the-lost-writings-of-one-of-tibets-greatest-scholars-of-poetry-and-medicine",
            },
          ],
        },
      ],
    },
  ],
}

const PLACES: HubPage = {
  slug: "places",
  title: "Places",
  description: "Monasteries, printing houses, and hermitages: the geography of the archive.",
  eyebrow: "BUDA Orientation · The Catalog",
  standfirst:
    "Monasteries, printing houses, and hermitages: the geography of the archive, place by place.",
  hero: `${WP}2025/03/IMG_3419-scaled.jpg`,
  ctas: [{ label: "Browse all places", href: "/osearch/search?type%5B0%5D=Place" }],
  sections: [
    {
      title: "What you will find",
      blocks: [
        {
          kind: "prose",
          children: (
            <>
              <p>
                Tibetan books name their places. A colophon will tell you where a text was composed,
                where the blocks were carved, where the copy was kept — and the catalog records it
                all. Each place record connects a monastery, printery, hermitage, or town to the texts
                and people associated with it.
              </p>
              <p>
                Some of these places are legendary in their own right. The printing house of Derge,
                whose carved blocks produced the most cited edition of the canon, is as much a part of
                Tibetan literary history as any author.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "Why enter here",
      blocks: [
        {
          kind: "why",
          children: (
            <p>
              For anyone who thinks geographically: historians of a region, researchers tracing a
              monastery's library, travelers who stood in a courtyard and want to know what was
              written there. Place is also provenance — knowing where a copy was printed often tells
              you exactly which edition you are reading.
            </p>
          ),
        },
      ],
    },
    {
      title: "When you arrive on a BUDA query page",
      blocks: [
        {
          kind: "steps",
          items: [
            <>
              Results are <strong>place records</strong>. Open one to see its associated texts, people,
              and daughter institutions.
            </>,
            <>
              Places have types — monastery, printery, valley, town — and the type filter is the
              quickest way to, say, list the great printing houses.
            </>,
            <>
              Place names appear in Wylie and Tibetan script; phonetic search works here as everywhere.
            </>,
          ],
          guide: <>The cards and filters are explained in {readingGuide()}.</>,
        },
      ],
    },
    {
      title: "Go deeper",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "How the Books Were Made",
              body: "What happened inside those printing houses.",
              href: `${GS}/formats`,
            },
            {
              title: "Collections",
              body: "The libraries these places kept, as they entered the archive.",
              href: `${GS}/collections`,
            },
            {
              title: "People",
              body: "The teachers who lived and wrote in these places.",
              href: `${GS}/people`,
            },
          ],
        },
      ],
    },
    {
      title: "Further reading",
      blocks: [
        {
          kind: "prose",
          children: <p>Monasteries, printeries, and the places texts travel to.</p>,
        },
        {
          kind: "cards",
          cards: [
            {
              title: "Discovering Inner Asian Monasteries",
              body: "A major addition to the archive's geographic data for Buddhist sites.",
              href: "https://www.bdrc.io/blog/2022/05/25/discovering-inner-asian-monasteries",
            },
            {
              title: "The Derge Printing House",
              body: "Twin preservation projects linking Derge, a temple in California, and BDRC.",
              href: "https://www.bdrc.io/blog/2025/03/14/its-a-miracle-the-derge-printing-house-and-a-temple-in-california-connected-through-twin-preservation-projects",
            },
            {
              title: "Lamyig: Books of Travel",
              body: "The pilgrimage guide, a genre written entirely about places.",
              href: "https://www.bdrc.io/blog/2023/08/31/the-tibetan-books-of-living-and-traveling",
            },
            {
              title: "Treasures from Cambodia",
              body: "Vatt Phum Thmei, a monastic library on the Mekong, digitized in full.",
              href: "https://www.bdrc.io/blog/2020/09/30/treasures-from-cambodia",
            },
          ],
        },
      ],
    },
  ],
}

const TOPICS: HubPage = {
  slug: "topics",
  title: "Topics",
  description: "Browse the archive by subject, from meditation manuals to medical treatises.",
  eyebrow: "BUDA Orientation · The Catalog",
  standfirst:
    "Browse by subject: what the texts are about, from meditation manuals to medical treatises.",
  hero: "/assets/lib-reading.jpg",
  ctas: [{ label: "Browse all topics", href: "/osearch/search?type%5B0%5D=Topic" }],
  sections: [
    {
      title: "What you will find",
      blocks: [
        {
          kind: "prose",
          children: (
            <>
              <p>
                The subject index of the archive. Instead of asking who wrote a text or where it was
                printed, topics ask what it is about: meditation, monastic law, grammar, poetry,
                astrology, history, tantra, logic. The index is a hierarchy — broad subjects contain
                narrower ones — so you can descend from "medicine" to a specific therapeutic tradition
                in a few clicks.
              </p>
              <p>
                It is worth knowing that the archive is not only religion. Tibet and its neighbors
                wrote on everything they knew, and the medical, grammatical, and historical literature
                here surprises most first-time visitors.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "Why enter here",
      blocks: [
        {
          kind: "why",
          children: (
            <p>
              This is the door for anyone with an interest but no names yet. You do not need to know a
              single author or title to find the medical texts, the biographies, or the poetry: the
              subject is enough.
            </p>
          ),
        },
      ],
    },
    {
      title: "When you arrive on a BUDA query page",
      blocks: [
        {
          kind: "steps",
          items: [
            <>
              Results are <strong>topic records</strong>; open one to see the texts filed under it,
              and its narrower sub-topics.
            </>,
            <>
              Labels mix English terms with Tibetan genre names (<em>sgrub thabs</em> for practice
              manuals, for instance); both lead to the same texts.
            </>,
            <>
              Topics combine well with the Tradition filter: a subject within one school is often
              exactly the shelf you wanted.
            </>,
          ],
          guide: <>The cards and filters are explained in {readingGuide()}.</>,
        },
      ],
    },
    {
      title: "Go deeper",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "Searching the Archives",
              body: "When your interest has a name after all.",
              href: `${GS}/search`,
            },
            {
              title: "Schools of Tibetan Buddhism",
              body: "Cross a subject with a lineage.",
              href: `${GS}/schools`,
            },
            {
              title: "The Digital Archives",
              body: "The front door, if you are new here.",
              href: `${GS}/welcome`,
            },
          ],
        },
      ],
    },
    {
      title: "Further reading",
      blocks: [
        { kind: "prose", children: <p>A few subjects, opened up.</p> },
        {
          kind: "cards",
          cards: [
            {
              title: "Medical & Astrological Literature",
              body: "Why the archive collects far beyond strictly religious texts.",
              href: "https://www.bdrc.io/blog/2020/02/28/tibetan-medical-astrological-literature",
            },
            {
              title: "Lamyig: Books of Travel",
              body: "The pilgrimage guide, one of the most engaging Tibetan genres.",
              href: "https://www.bdrc.io/blog/2023/08/31/the-tibetan-books-of-living-and-traveling",
            },
            {
              title: "Dan Martin's Tibetan Histories",
              body: "The standard bibliography of Tibetan historical writing.",
              href: "https://www.bdrc.io/blog/2020/12/21/dan-martins-tibetan-histories",
            },
            {
              title: "Women's Works in the Archive",
              body: "A library of texts by and about Tibetan women.",
              href: "https://www.bdrc.io/blog/2022/12/01/womens-works-in-the-bdrc-archive",
            },
            {
              title: "Poetry and Medicine",
              body: "The recovered collected works of Bod Khepa.",
              href: "https://www.bdrc.io/blog/2022/08/30/the-collected-works-of-bokepa-the-lost-writings-of-one-of-tibets-greatest-scholars-of-poetry-and-medicine",
            },
          ],
        },
      ],
    },
  ],
}

/*
 * The three print-method cards open a search over versions, so they carry BUDA's
 * own mark for a version rather than a picture — the way the Tsongkhapa card
 * carries the person mark. /icons is BUDA's namespace on the shared root, as
 * Access.tsx already relies on for the place mark.
 */
const VERSION_MARK: Thumb = { src: "/icons/search/instance.svg", icon: true }

const FORMATS: HubPage = {
  slug: "formats",
  title: "How the Books Were Made",
  description:
    "Manuscripts, woodblock prints, and modern editions: the archive by the way each book was produced.",
  eyebrow: "BUDA Orientation · The Catalog",
  standfirst:
    "Manuscripts, woodblock prints, and modern editions: browse the archive by the way each book was physically produced.",
  hero: "/assets/impact-bg.jpg",
  ctas: [
    {
      label: "Browse the manuscripts",
      href: "/osearch/search?printMethod%5B0%5D=PrintMethod_Manuscript",
    },
  ],
  sections: [
    {
      title: "What you will find",
      blocks: [
        {
          kind: "prose",
          children: (
            <p>
              For most of Buddhist history, books were made by hand, and the making tells a story the
              text alone cannot. A manuscript may be the only copy of its work on earth. A woodblock
              print tells you which printery carved it, and therefore which edition you are reading. A
              modern reprint tells you how a text survived the twentieth century.
            </p>
          ),
        },
        {
          kind: "cards",
          cards: [
            {
              title: "Manuscripts",
              body: "Hand-copied volumes and loose-leaf pothi books, from gold-ink canons to village ritual texts. Many are unique copies.",
              href: "/osearch/search?printMethod%5B0%5D=PrintMethod_Manuscript",
              cta: "Browse manuscripts →",
              image: VERSION_MARK,
              primary: true,
            },
            {
              // TODO: verify facet value for woodblock prints before deploy
              title: "Woodblock prints",
              body: "Pages printed from carved wooden blocks, the great publishing technology of Tibet, from printeries such as Derge.",
              href: "/osearch/search?printMethod%5B0%5D=PrintMethod_Relief_WoodBlock",
              cta: "Browse woodblock prints →",
              image: VERSION_MARK,
            },
            {
              // TODO: verify facet value for modern publications before deploy
              title: "Modern publications",
              body: "Typeset and photo-offset editions of the twentieth and twenty-first centuries, including the exile-era reprints that saved many texts.",
              href: "/osearch/search?printMethod%5B0%5D=PrintMethod_Modern",
              cta: "Browse modern editions →",
              image: VERSION_MARK,
            },
          ],
        },
      ],
    },
    {
      title: "Why enter here",
      blocks: [
        {
          kind: "why",
          children: (
            <p>
              The material book is the most visual side of the archive, and this door rewards
              browsing: thumbnails here show the objects themselves. Codicologists get their working
              set in one click; everyone else gets to see what a Tibetan or Southeast Asian book
              actually looks like.
            </p>
          ),
        },
      ],
    },
    {
      title: "When you arrive on a BUDA query page",
      blocks: [
        {
          kind: "steps",
          items: [
            <>
              The print-method filter is already applied; the sidebar shows the other methods so you
              can switch.
            </>,
            <>
              Combining with <strong>Century</strong> or <strong>Script</strong> turns the list into a
              history of book production.
            </>,
            <>
              This is a page to browse visually: open items and page through the scans rather than
              reading cards only.
            </>,
          ],
          guide: <>The cards and filters are explained in {readingGuide()}.</>,
        },
      ],
    },
    {
      title: "Go deeper",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "Places",
              body: "The printeries and monasteries where these books were made.",
              href: `${GS}/places`,
            },
            {
              title: "The Tibetan Canon",
              body: "The woodblock editions par excellence.",
              href: `${GS}/tibetan-canon`,
            },
            {
              title: "The PL480 Collection",
              body: "The modern reprints that saved a literature.",
              href: `${GS}/pl480`,
            },
          ],
        },
      ],
    },
    {
      title: "Further reading",
      blocks: [
        {
          kind: "prose",
          children: <p>The physical book, from palm leaf to woodblock to typewriter.</p>,
        },
        {
          kind: "cards",
          cards: [
            {
              title: "The Gilt Manuscripts",
              body: "Kammavācā manuscripts in lacquer and gold, from the Fragile Palm Leaves collection.",
              href: "https://www.bdrc.io/blog/2018/02/12/the-gilt-manuscripts-of-the-fragile-palm-leaves-collection",
            },
            {
              title: "The Digital Woodblock",
              body: "Scans returning to paper: reprinting a canon from digital images.",
              href: "https://www.bdrc.io/blog/2015/11/18/the-digital-woodblock-reprinting-the-ragya-kanjur-from-tbrc-scans",
            },
            {
              title: "The Derge Printing House",
              body: "The most famous printery in Tibet, and a preservation project that reaches California.",
              href: "https://www.bdrc.io/blog/2025/03/14/its-a-miracle-the-derge-printing-house-and-a-temple-in-california-connected-through-twin-preservation-projects",
            },
            {
              title: "The Matho Fragments",
              body: "The oldest manuscripts found in Ladakh, surviving only in pieces.",
              href: "https://www.bdrc.io/blog/2024/01/10/matho-fragments",
            },
            {
              title: "A Tibetan Typewriter",
              body: "A short chapter between the woodblock and the digital age.",
              href: "https://www.bdrc.io/blog/2025/06/18/a-close-up-view-of-a-tibetan-typewriter",
            },
          ],
        },
      ],
    },
  ],
}

const ETEXTS: HubPage = {
  slug: "etexts",
  title: "E-Texts & OCR",
  description: "The machine-readable layer of the archive: texts you can search inside and cite.",
  eyebrow: "BUDA Orientation · The Catalog",
  standfirst:
    "Texts you can search inside, copy from, and cite: the machine-readable layer of the archive.",
  hero: "/assets/lib-ocr.jpg",
  ctas: [{ label: "Browse works with e-text", href: "/osearch/search?etext_access%5B0%5D=3" }],
  sections: [
    {
      title: "What you will find",
      blocks: [
        {
          kind: "prose",
          children: (
            <>
              <p>
                An e-text is an electronic transcription of a work: not a photograph of the page, but
                the words themselves, searchable and copyable. Some were typed in and reviewed by
                human editors; a growing number are produced by OCR — optical character recognition —
                software that BDRC runs across the scanned archive, including OCR built for Tibetan
                script.
              </p>
              <p>
                The link above opens every work that has a readable e-text, of whatever quality. Each
                carries a quality badge, from manually reviewed transcriptions down to rough OCR, so
                you always know what you are reading. Some further works are indexed for search only:
                their text can be found but not displayed, usually for access reasons.
              </p>
              <p>
                For translators and editors this layer changes the daily work: search a phrase across
                the corpus, copy a passage in Tibetan script instead of retyping it, and check a
                citation against the scan of the original page, which is never more than a click away.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "Why enter here",
      blocks: [
        {
          kind: "why",
          children: (
            <p>
              Scans preserve the books; e-texts make them answer questions. This is also the forward
              edge of BDRC's work — as OCR improves, the searchable share of those tens of millions of
              pages keeps growing, and this page is where the growth shows.
            </p>
          ),
        },
      ],
    },
    {
      title: "When you arrive on a BUDA query page",
      blocks: [
        {
          kind: "steps",
          items: [
            <>
              Every result here has a readable e-text; the <strong>quality badge</strong> on each card
              tells you its tier.
            </>,
            <>
              On a work's page you can switch between the <strong>e-text view</strong> and the{" "}
              <strong>scan view</strong> of the same passage.
            </>,
            <>
              At the lower OCR tiers, expect recognition errors — useful for finding a passage, not
              yet for quoting it unchecked.
            </>,
          ],
          guide: <>The cards and filters are explained in {readingGuide()}.</>,
        },
      ],
    },
    {
      title: "Go deeper",
      blocks: [
        {
          kind: "cards",
          cards: [
            {
              title: "Searching the Archives",
              body: "Full-text search reaches inside every e-text on this list.",
              href: `${GS}/search`,
            },
            {
              title: "Image and E-text Viewer",
              body: "The user guide to reading, comparing, and downloading texts.",
              href: "https://www.bdrc.io/buda-user-guide/image-and-etext-viewer",
            },
            {
              title: "The Digital Archives",
              body: "The front door, if you are new here.",
              href: `${GS}/welcome`,
            },
          ],
        },
      ],
    },
    {
      title: "Further reading",
      blocks: [
        { kind: "prose", children: <p>How the searchable layer is being built.</p> },
        {
          kind: "cards",
          cards: [
            {
              title: "BDRC's OCR Project",
              body: "The effort to bring millions of pages of primary material into machine-readable text.",
              href: "https://www.bdrc.io/blog/2024/08/28/transforming-tibetan-text-digitization-bdrcs-groundbreaking-ocr-project",
            },
            {
              title: "An OCR App for Tibetan",
              body: "Recognition software for Tibetan script, released for anyone to use.",
              href: "https://www.bdrc.io/blog/2025/03/14/bdrc-announces-the-release-of-ocr-app-for-tibetan",
            },
            {
              title: "AI at BDRC",
              body: "Where machine learning fits in the work of preservation.",
              href: "https://www.bdrc.io/blog/2023/05/09/how-are-we-using-artificial-intelligence-at-bdrc",
            },
          ],
        },
      ],
    },
  ],
}

export const HUB_PAGES: HubPage[] = [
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

/** Every path this page set owns — kept in sync with landing-namespace.json. */
export const HUB_PATHS = HUB_PAGES.map((p) => (p.slug ? `${GS}/${p.slug}` : GS))

export function findHubPage(slug: string | undefined): HubPage | undefined {
  return HUB_PAGES.find((p) => p.slug === (slug ?? ""))
}

/**
 * The hero of the orientation page a card points at, so a card into this set
 * carries the picture of what it opens — the way the bdrc.io cards carry the
 * WordPress thumbnail of the article they open (see ./thumbs).
 */
export function heroThumb(href: string): Thumb | undefined {
  if (href !== GS && !href.startsWith(`${GS}/`)) return undefined
  const slug = href.slice(GS.length).replace(/^\//, "").split(/[?#]/)[0]
  const page = HUB_PAGES.find((p) => p.slug === slug)
  return page ? { src: page.hero } : undefined
}
