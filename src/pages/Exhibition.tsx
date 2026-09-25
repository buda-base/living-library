import { useEffect, type ReactNode } from "react"
import { useTranslation } from "react-i18next"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Icon from "../components/Icon"
import AppLink from "../components/AppLink"
import useHashScroll from "../hooks/useHashScroll"
import { COLLECTION, record } from "../exhibition/links"
import {
  ANNOUNCEMENT_ARTICLE,
  ARTICLES,
  CHAPTERS,
  CREDITS,
  ENTRY_SEQUENCE,
  GENRES,
  GILT_ARTICLE,
  HERO_FACTS,
  HOTSPOTS,
  MATERIALS,
  PALI_META,
  PALI_OBJECTS,
  PALI_SEQUENCE,
  PLATES,
  SKILLING_FACTS,
  SKILLING_SEQUENCE,
  TIMELINE,
  type Fact,
  type Row,
  type Sequence,
} from "../exhibition/content"
import "../exhibition/exhibition.css"

/*
 * The Fragile Palm Leaves exhibition: the entry page at /exhibition and its two
 * chapters at /exhibition/pali and /exhibition/skilling. Ported from
 * mockups/FPL Exhibition mockup/; the copy and the object list live in
 * exhibition/content.tsx, the design in exhibition/exhibition.css.
 *
 * As with the orientation pages, the mockup's own topbar and footer are dropped:
 * these pages wear this site's Header and Footer.
 */

const EXH = "/exhibition"

type Page = "entry" | "pali" | "skilling"

/** The chapter titles are in the i18n bundles; the long-form copy is not. */
const TITLE_KEY: Record<Page, string> = {
  entry: "exhibition.title",
  pali: "exhibition.paliTitle",
  skilling: "exhibition.skillingTitle",
}

function useDocumentTitle(title: string) {
  useEffect(() => {
    const previous = document.title
    document.title = `${title} — Fragile Palm Leaves`
    return () => {
      document.title = previous
    }
  }, [title])
}

function Facts({ facts }: { facts: Fact[] }) {
  return (
    <div className="exh-facts">
      {facts.map((fact) => (
        <span key={fact.label}>
          <span className="value">{fact.value}</span>
          <span className="label">{fact.label}</span>
        </span>
      ))}
    </div>
  )
}

function Meta({ rows }: { rows: Row[] }) {
  return (
    <div className="exh-meta">
      {rows.map((row) => (
        <div key={row.label}>
          <span className="label">{row.label}</span>
          <span className="value">{row.value}</span>
        </div>
      ))}
    </div>
  )
}

/** Breadcrumb over a chapter, with the way on to the next one. */
function Crumbs({ here, next }: { here: string; next: { href: string; label: string } }) {
  const { t } = useTranslation()
  return (
    <div className="exh-crumbs">
      <div className="wrap">
        <nav aria-label={t("nav.breadcrumb")}>
          <AppLink href="/">BDRC</AppLink>
          <span>/</span>
          <AppLink href={EXH}>{t("exhibition.title")}</AppLink>
          <span>/</span>
          <span aria-current="page">{here}</span>
        </nav>
        <AppLink href={next.href} className="next">
          {next.label}
        </AppLink>
      </div>
    </div>
  )
}

/*
 * A full-bleed opening sequence: the archive's own first images of one object, in
 * the order it photographs them, each captioned on its own. The picture runs edge
 * to edge; the caption stays on the page gutter with everything else.
 */
function OpeningSequence({ sequence }: { sequence: Sequence }) {
  return (
    <section className="exh-seq">
      {sequence.images.map((image) => (
        <figure key={image.num}>
          <AppLink href={record(sequence.mw)}>
            <img src={image.src} alt={image.alt} loading="lazy" />
          </AppLink>
          <figcaption>
            <span>{image.caption}</span>
            <span className="cote">
              {sequence.mw}&nbsp;·&nbsp;img.&nbsp;{image.num}
            </span>
          </figcaption>
        </figure>
      ))}
      <div className="wrap">
        <AppLink href={record(sequence.mw)} className="all">
          {sequence.all}
        </AppLink>
      </div>
    </section>
  )
}

/* ---- entry page --------------------------------------------------------- */

function Entry() {
  const { t } = useTranslation()
  useHashScroll()

  return (
    <>
      <section className="exh-hero">
        <img
          src="/assets/fpl/hero-wrapper.jpg"
          alt="A Fragile Palm Leaves bundle in its wrapper, embroidered with gold lotus petals, its woven ribbon coiled beside it"
        />
        <span className="veil" />
        <div className="wrap">
          <span className="kicker">Online exhibition · Open now</span>
          <h1>{t("exhibition.title")}</h1>
          <p className="standfirst">
            Eleven thousand Burmese-style manuscript bundles — palm leaf, gilding, lacquer and
            woven ribbon — rescued from the market, catalogued in Nonthaburi, and photographed leaf
            by leaf.
          </p>
          <Facts facts={HERO_FACTS} />
        </div>
      </section>

      <OpeningSequence sequence={ENTRY_SEQUENCE} />

      <section className="exh-note">
        <div className="wrap">
          <div>
            <span className="eyebrow">Curatorial note</span>
            <p className="lede">Almost every bundle here arrived wrapped, tied and gilded.</p>
            <p className="justify">
              The catalogue records the cloth and the ribbon as carefully as the text — because for
              most of these manuscripts, that is what survived intact.
            </p>
            <p className="justify">
              In the early 1990s the scholar Peter Skilling and BDRC's founder E. Gene Smith heard
              that Buddhist manuscripts were being sold in the markets of northern Thailand. In
              Kengtung they found baskets of palm-leaf manuscripts on sale as souvenirs. The
              preservation effort Skilling started in response became the Fragile Palm Leaves
              Foundation, which now holds an estimated 22,000 manuscripts at Nonthaburi, near
              Bangkok.
            </p>
            <p className="justify">
              BDRC began digitizing the collection in 2016 with the support of the Khyentse
              Foundation, and photographed a further 300 bundles with the British Library's
              Endangered Archives Programme and Arcadia. Eleven thousand one hundred and ninety-two
              bundles are online today; the images and records are preserved with Harvard Library.
            </p>
            <p className="justify">
              Twelve of them are shown here, in the order the archive photographed them: wrapper
              first, then ribbon, then covers, then the leaves. Each plate opens the full scan in
              the Buddhist Digital Archives.
            </p>
          </div>
          <aside className="exh-credits">
            {CREDITS.map((row) => (
              <div key={row.label}>
                <span className="label">{row.label}</span>
                <span className="value">{row.value}</span>
              </div>
            ))}
            <p className="footnote">
              Figures counted from BDRC collection bdr:PR1FPL01, September 2026. Curator credit and
              rights line still to confirm.
            </p>
          </aside>
        </div>
      </section>

      <section className="exh-chapters">
        <div className="wrap">
          {CHAPTERS.map((chapter) => (
            <AppLink key={chapter.num} href={chapter.href}>
              <span className="num">{chapter.num}</span>
              <span className="title">{chapter.title}</span>
              <span className="blurb">{chapter.blurb}</span>
            </AppLink>
          ))}
        </div>
      </section>

      <section className="exh-chapter" id="chapter-1">
        <div className="wrap">
          <div>
            <span className="eyebrow">Chapter I</span>
            <h2>Making a bundle</h2>
            <p className="justify">
              The leaves are cut from the palm, boiled, dried flat under weight and polished until a
              stylus will glide. The scribe incises the text without ink; soot and oil are rubbed
              across the surface afterwards, settling into the cuts and blackening the letters in a
              single pass. Two holes are pierced through every leaf for the cord.
            </p>
            <p className="justify">
              Then the bundle is finished like an object: edges gilded and banded with vermilion,
              teak covers lacquered red, the whole tied with a woven <em>sarsekyo</em> ribbon — 22
              cm to 773 cm long in this collection, most around 357 cm — and wrapped in printed
              cotton. The chips below are counted from the 10,395 catalogued bundles that carry a
              description.
            </p>
            <div className="exh-chips">
              {MATERIALS.map((material) => (
                <span key={material}>{material}</span>
              ))}
            </div>
          </div>
          <figure className="exh-figure">
            <span className="frame">
              <img
                src="/assets/fpl/process-folios-ready.jpg"
                alt="Palm-leaf folios laid out at a BDRC digitization station, ready for imaging"
                loading="lazy"
              />
            </span>
            <figcaption>
              <span>A digitization station with palm-leaf folios ready for imaging.</span>
              <span className="cote">Photo BDRC, 2018</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="exh-quote">
        <p>
          “Traveling to Kengtung, Burma, they were alarmed to find that the reports were true —
          baskets of palm-leaf manuscripts were being sold as souvenirs.”
        </p>
        <span className="source">
          BDRC · “The Gilt Manuscripts of the Fragile Palm Leaves Collection”, 2018
        </span>
      </section>

      <section className="exh-closer">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="eyebrow">Look closer</span>
              <h2>Anatomy of a leaf</h2>
            </div>
            <span className="object">
              Leaf 7 of <em>sut pādheyya pāḷi-tō</em> — teak covers with black and red lacquer on
              the edges, and lacquered leaves.
              <br />
              <span className="cote">MW1FPL3984</span>
            </span>
          </div>
          {/*
            The leaf is about 8:1, so it runs full width at its own aspect ratio
            instead of being cropped into a portrait box. The hotspot coordinates
            were read off this image and do match what is visible there.
          */}
          <div className="exh-plate-zoom">
            <img
              src="/assets/fpl/anatomy-leaf.jpg"
              alt="A single palm leaf incised with Burmese round script, two string holes, lacquered right edge"
              loading="lazy"
            />
            {HOTSPOTS.map((spot) => (
              <span key={spot.num} className="pin" style={{ top: spot.top, left: spot.left }}>
                {spot.num}
              </span>
            ))}
          </div>
          <div className="exh-hotspots">
            {HOTSPOTS.map((spot) => (
              <div key={spot.num}>
                <span className="num">{spot.num}</span>
                <span>
                  <span className="title">{spot.title}</span>
                  <span className="text">{spot.text}</span>
                </span>
              </div>
            ))}
          </div>
          <AppLink href={record("MW1FPL3984")} className="exh-button">
            <Icon name="zoom_in" style={{ fontSize: 19 }} /> Open all 489 images in BUDA
          </AppLink>
        </div>
      </section>

      <section className="exh-plates" id="chapter-2">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="kicker">Chapter II · The plates</span>
              <h2>Twelve objects, shown as scanned</h2>
            </div>
            <AppLink href={COLLECTION} className="browse">
              Browse all 11,192 bundles →
            </AppLink>
          </div>
          <div className="grid">
            {PLATES.map((plate) => (
              <AppLink
                key={plate.mw}
                href={record(plate.mw)}
                className="plate"
                style={{ gridColumn: `span ${plate.span}` }}
              >
                <span className="shot" style={{ height: plate.height }}>
                  <img src={plate.src} alt={plate.alt} loading="lazy" />
                </span>
                <span className="cap">
                  <span>{plate.caption}</span>
                  <span className="cote">{plate.mw}</span>
                </span>
              </AppLink>
            ))}
            <AppLink
              href={ANNOUNCEMENT_ARTICLE}
              className="plate"
              style={{ gridColumn: "span 6" }}
            >
              <span className="shot" style={{ height: 360 }}>
                <img
                  src="/assets/fpl/process-fpl-team.jpg"
                  alt="The Fragile Palm Leaves digitization team with a sample of documents"
                  loading="lazy"
                />
              </span>
              <span className="cap">
                <span>
                  The Fragile Palm Leaves digitization team, with a sample of the documents they
                  photograph.
                </span>
                <span className="cote">Photo BDRC, 2017</span>
              </span>
            </AppLink>
          </div>
        </div>
      </section>

      <section className="exh-doors">
        <div className="wrap">
          <span className="kicker">Continue</span>
          <div className="grid">
            <AppLink href={`${EXH}/pali`} className="exh-door">
              <img
                src="/assets/fpl/ch3-01.jpg"
                alt="A gilded palm leaf incised with Pali in Burmese script"
                loading="lazy"
              />
              <span className="veil" />
              <span className="in">
                <span className="num">Chapter III</span>
                <span className="title">{t("exhibition.paliTitle")}</span>
                <span className="blurb">
                  One canonical language, written in Burmese letters, and the word-by-word
                  translations that grew around it.
                </span>
                <span className="go">Enter chapter III</span>
              </span>
            </AppLink>
            <AppLink href={`${EXH}/skilling`} className="exh-door">
              <img
                src="/assets/fpl/process-scanning-station.jpg"
                alt="A scanning station in BDRC's Bangkok office"
                loading="lazy"
              />
              <span className="veil" />
              <span className="in">
                <span className="num">Chapter IV</span>
                <span className="title">{t("exhibition.skillingTitle")}</span>
                <span className="blurb">
                  From baskets of manuscripts in a Kengtung market to 11,192 bundles anyone can
                  open.
                </span>
                <span className="go">Enter chapter IV</span>
              </span>
            </AppLink>
          </div>
        </div>
      </section>
    </>
  )
}

/* ---- chapter III -------------------------------------------------------- */

function Pali() {
  const { t } = useTranslation()
  return (
    <>
      <Crumbs
        here="Chapter III"
        next={{ href: `${EXH}/skilling`, label: `Next: ${t("exhibition.skillingTitle")} →` }}
      />
      <section className="exh-hero chapter">
        <img
          src="/assets/fpl/hero-ch3.jpg"
          alt="Two gilded palm leaves incised with Pali in Burmese script"
        />
        <span className="veil" />
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <span className="kicker">Chapter III</span>
              <h1>{t("exhibition.paliTitle")}</h1>
              <p className="standfirst">
                Pali has no script of its own. In this collection it is written in Burmese letters,
                and it rarely travels alone: a quarter of the bundles are <em>nissaya</em> — the
                Pali broken into words with a Burmese gloss after each one.
              </p>
            </div>
            <Meta rows={PALI_META} />
          </div>
        </div>
      </section>

      <OpeningSequence sequence={PALI_SEQUENCE} />

      <section className="exh-essay">
        <div className="wrap">
          <div>
            <p className="lede">Two thirds of the titles are Pali, a third Burmese.</p>
            <p className="justify">
              Most of the time they are the same manuscript, taking turns line by line.
            </p>
            <p className="justify">
              A <em>nissaya</em> cuts the Pali into short phrases and follows each with its Burmese
              equivalent. It is a translation, a teaching aid and a commentary at once, and it is
              how the canon was actually read in Burmese monasteries. 2,662 bundles in this
              collection carry one — more than the root texts do on their own.
            </p>
            <p className="justify">
              The rest of the shelf follows the same logic of layers: 1,125 commentaries
              (<em>aṭṭhakathā</em>), 944 sub-commentaries (<em>ṭīkā</em>), 700 bundles of Kaccāyana
              grammar and its <em>sandhi</em> sections — the apparatus you need before the canon
              will open at all.
            </p>
            <AppLink href={COLLECTION} className="more">
              Search the collection in BUDA <Icon name="arrow_forward" style={{ fontSize: 18 }} />
            </AppLink>
          </div>
          <figure className="exh-figure">
            <span style={{ display: "block", border: "1px solid var(--exh-line)" }}>
              <img
                src="/assets/fpl/ch3-01.jpg"
                alt="Two gilded palm leaves incised with Pali in Burmese script"
                style={{ display: "block", width: "100%", height: "auto" }}
                loading="lazy"
              />
            </span>
            <figcaption>
              <span>
                Gilded leaves with a vermilion band, from <em>abhidhammatthasaṅgaha pāṭh</em>.
              </span>
              <span className="cote">MW1FPL1006</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="exh-genres">
        <div className="wrap">
          <span className="kicker">Six kinds of book</span>
          <h2>One language, layer upon layer</h2>
          <div className="grid">
            {GENRES.map((genre) => (
              <div key={genre.name} className="cell">
                <div className="top">
                  <span className="name">{genre.name}</span>
                  <span className="count">{genre.count}</span>
                </div>
                <span className="role">{genre.role}</span>
                <span className="note">{genre.note}</span>
              </div>
            ))}
          </div>
          <p className="footnote">
            Counted by title across all 11,192 records in bdr:PR1FPL01, September 2026. A bundle
            carrying both a root text and its gloss is counted in both rows.
          </p>
        </div>
      </section>

      <section className="exh-cards">
        <div className="wrap">
          <div className="head">
            <h2>Selected manuscripts</h2>
            <span className="hint">Six objects · each opens its record in BUDA</span>
          </div>
          <div className="grid">
            {PALI_OBJECTS.map((object) => (
              <AppLink key={object.mw} href={record(object.mw)} className="card">
                <span className="shot">
                  <img src={object.src} alt={object.alt} loading="lazy" />
                </span>
                <span className="name">{object.title}</span>
                <span className="meta">
                  {object.meta} · {object.mw}
                </span>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      <section className="exh-doors">
        <div className="wrap">
          <AppLink href={`${EXH}/skilling`} className="exh-door">
            <img
              src="/assets/fpl/process-scanning-station.jpg"
              alt="A scanning station in BDRC's Bangkok office"
              loading="lazy"
            />
            <span className="veil" />
            <span className="in">
              <span className="num">Next · Chapter IV</span>
              <span className="title">{t("exhibition.skillingTitle")}</span>
              <span className="blurb">
                Thirty years of gathering, and what happens to a private library when it becomes
                public.
              </span>
              <span className="go">Enter chapter IV</span>
            </span>
          </AppLink>
        </div>
      </section>
    </>
  )
}

/* ---- chapter IV --------------------------------------------------------- */

function Skilling() {
  const { t } = useTranslation()
  return (
    <>
      <Crumbs
        here="Chapter IV"
        next={{ href: `${EXH}/pali`, label: `← Previous: ${t("exhibition.paliTitle")}` }}
      />
      <section className="exh-hero chapter">
        <img
          src="/assets/fpl/hero-ch4.jpg"
          alt="A woven sarsekyo ribbon coiled on the gilded edges of a bundle, red lacquer cover at the edge"
        />
        <span className="veil" />
        <div className="wrap">
          <span className="kicker">Chapter IV</span>
          <h1>{t("exhibition.skillingTitle")}</h1>
          <p className="standfirst">
            A preservation effort begun when Peter Skilling found palm-leaf manuscripts on sale as
            souvenirs — now a foundation at Nonthaburi holding some 22,000 of them, and an open
            archive of 11,192.
          </p>
          <Facts facts={SKILLING_FACTS} />
        </div>
      </section>

      <OpeningSequence sequence={SKILLING_SEQUENCE} />

      <section className="exh-story">
        <p className="lede">Collections like this one are usually described as rescued.</p>
        <div className="cols">
          <p>
            This one literally was: bought off market stalls where palm-leaf manuscripts were being
            sold as souvenirs. In the early 1990s Peter Skilling and E. Gene Smith, BDRC's founder,
            heard reports that Buddhist manuscripts were being sold in the markets of northern
            Thailand and the countries next door. They travelled to Kengtung, in Burma, and found
            the reports were true. What Skilling started in response became the Fragile Palm Leaves
            Foundation.
          </p>
          <p>
            The Foundation now holds an estimated 22,000 manuscripts at Nonthaburi: around 7,000
            Burmese-style palm-leaf bundles and about as many in the Khun style, plus paper
            manuscripts, stiffened cloth, wood blocks, manuscript chests, and the woven{" "}
            <em>sarsekyo</em> ribbons that tie the loose leaves together.
          </p>
          <p>
            Digitization began in 2003, when the Lumbini International Research Institute
            photographed part of the collection with Reiyukai funding. BDRC started its own
            programme in 2016 with the support of the Khyentse Foundation, setting up two production
            systems and working through the collection bundle by bundle — its first major effort in
            Pali and other Southeast Asian languages rather than Tibetan.
          </p>
          <p>
            11,192 bundles are online today, catalogued down to the colour of the wrapper and the
            length of the ribbon. The images and records are preserved with Harvard Library, and the
            cataloguing is guided by a committee of scholars of Burmese and Pali manuscripts chaired
            by Skilling himself.
          </p>
        </div>
      </section>

      <section className="exh-timeline">
        <span className="kicker">A working chronology</span>
        <h2>From cabinet to archive</h2>
        <div className="rail">
          {TIMELINE.map((entry) => (
            <div key={entry.year} className="row">
              <span className="year">{entry.year}</span>
              <span className="tick" />
              <span className="body">
                <span className="title">{entry.title}</span>
                <span className="text">{entry.text}</span>
              </span>
            </div>
          ))}
        </div>
        <p className="footnote">
          Dates from BDRC's published accounts of the project (2017, 2018). The Foundation's own
          founding date is still to be confirmed with FPL.
        </p>
      </section>

      <section className="exh-collection">
        <div className="wrap">
          <AppLink href={ANNOUNCEMENT_ARTICLE} className="exh-shot tall">
            <img
              src="/assets/fpl/process-fpl-team.jpg"
              alt="The Fragile Palm Leaves digitization team with a sample of documents"
              loading="lazy"
            />
            <span className="cap">
              <span className="title">The people doing it</span>
              <span className="text">
                The Fragile Palm Leaves digitization team, with a sample of the documents they
                photograph. Photo BDRC, 2017.
              </span>
            </span>
          </AppLink>
          <div className="stack">
            <AppLink href={GILT_ARTICLE} className="exh-shot small">
              <img
                src="/assets/fpl/kammavaca-folios.jpg"
                alt="Folios from a Kammavācā manuscript, gold and lacquer"
                loading="lazy"
              />
              <span className="cap">
                <span className="title">Folios from a Kammavācā manuscript</span>
              </span>
            </AppLink>
            <AppLink href={GILT_ARTICLE} className="exh-shot small">
              <img
                src="/assets/fpl/process-folios-ready.jpg"
                alt="Palm-leaf folios at a digitization station, ready for imaging"
                loading="lazy"
              />
              <span className="cap">
                <span className="title">Folios ready for imaging</span>
              </span>
            </AppLink>
          </div>
        </div>
      </section>

      <section className="exh-readon">
        <div className="wrap">
          <span className="kicker">Read on</span>
          <div className="grid">
            {ARTICLES.map((article) => (
              <AppLink key={article.href} href={article.href} className="exh-article">
                <span className="shot">
                  <img src={article.src} alt={article.alt} loading="lazy" />
                </span>
                <span className="body">
                  <span className="kick">{article.kicker}</span>
                  <span className="title">{article.title}</span>
                  <span className="blurb">{article.blurb}</span>
                  <span className="go">Read the article →</span>
                </span>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      <section className="exh-end">
        <div className="wrap">
          <div className="band">
            <div>
              <h2>End of the exhibition</h2>
              <p>
                Everything shown here is open in the archive, at full resolution, with its catalogue
                record.
              </p>
            </div>
            <div className="actions">
              <AppLink href={COLLECTION} className="solid">
                Open the archive
              </AppLink>
              <AppLink href={EXH} className="ghost">
                Back to chapter I
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

/* ---- shell -------------------------------------------------------------- */

const BODY: Record<Page, () => ReactNode> = {
  entry: Entry,
  pali: Pali,
  skilling: Skilling,
}

export default function Exhibition({ page }: { page: Page }) {
  const { t } = useTranslation()
  useDocumentTitle(t(TITLE_KEY[page]))

  // Following a chapter link keeps the old scroll offset on these long pages.
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [page])

  const Body = BODY[page]
  return (
    <>
      <Header />
      <main className="exh">
        <Body />
      </main>
      <Footer />
    </>
  )
}
