import { useEffect, useMemo, type ReactNode } from "react"
import { useTranslation } from "react-i18next"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Icon from "../components/Icon"
import AppLink from "../components/AppLink"
import useHashScroll from "../hooks/useHashScroll"
import { COLLECTION, record } from "../exhibition/links"
import {
  ANNOUNCEMENT_ARTICLE,
  GILT_ARTICLE,
  entryContent,
  paliContent,
  rich,
  skillingContent,
  type ExhT,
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
 *
 * Text comes from two places: the "exhibition" namespace (fetched on first
 * visit, see content.tsx) for the pages themselves, and the default bundle for
 * the chapter titles and the breadcrumb, which the landing page shares.
 */

const EXH = "/exhibition"

type Page = "entry" | "pali" | "skilling"

/** The chapter titles are in the default bundle, shared with the landing page. */
const TITLE_KEY: Record<Page, string> = {
  entry: "exhibition.title",
  pali: "exhibition.paliTitle",
  skilling: "exhibition.skillingTitle",
}

function useDocumentTitle(title: string | null) {
  useEffect(() => {
    if (title === null) return
    const previous = document.title
    document.title = title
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
function OpeningSequence({ t, sequence }: { t: ExhT; sequence: Sequence }) {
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
              {sequence.mw}&nbsp;·&nbsp;{t("common.image", { num: image.num })}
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

function Entry({ t }: { t: ExhT }) {
  const { t: tApp } = useTranslation()
  const content = useMemo(() => entryContent(t), [t])
  useHashScroll()

  return (
    <>
      <section className="exh-hero">
        <img src="/assets/fpl/hero-wrapper.jpg" alt={t("entry.hero.alt")} />
        <span className="veil" />
        <div className="wrap">
          <span className="kicker">{t("entry.hero.kicker")}</span>
          <h1>{tApp("exhibition.title")}</h1>
          <p className="standfirst">{rich(t, "entry.hero.standfirst")}</p>
          <Facts facts={content.heroFacts} />
        </div>
      </section>

      <OpeningSequence t={t} sequence={content.sequence} />

      <section className="exh-note">
        <div className="wrap">
          <div>
            <span className="eyebrow">{t("entry.note.eyebrow")}</span>
            <p className="lede">{t("entry.note.lede")}</p>
            <p className="justify">{rich(t, "entry.note.p1")}</p>
            <p className="justify">{rich(t, "entry.note.p2")}</p>
            <p className="justify">{rich(t, "entry.note.p3")}</p>
            <p className="justify">{rich(t, "entry.note.p4")}</p>
          </div>
          <aside className="exh-credits">
            {content.credits.map((row) => (
              <div key={row.label}>
                <span className="label">{row.label}</span>
                <span className="value">{row.value}</span>
              </div>
            ))}
            <p className="footnote">{t("entry.credits.footnote")}</p>
          </aside>
        </div>
      </section>

      <section className="exh-chapters">
        <div className="wrap">
          {content.chapters.map((chapter) => (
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
            <span className="eyebrow">{t("entry.making.eyebrow")}</span>
            <h2>{t("entry.making.title")}</h2>
            <p className="justify">{rich(t, "entry.making.p1")}</p>
            <p className="justify">{rich(t, "entry.making.p2")}</p>
            <div className="exh-chips">
              {content.materials.map((material) => (
                <span key={material}>{material}</span>
              ))}
            </div>
          </div>
          <figure className="exh-figure">
            <span className="frame">
              <img
                src="/assets/fpl/process-folios-ready.jpg"
                alt={t("entry.making.figure.alt")}
                loading="lazy"
              />
            </span>
            <figcaption>
              <span>{rich(t, "entry.making.figure.caption")}</span>
              <span className="cote">{t("common.photo2018")}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="exh-quote">
        <p>{rich(t, "entry.quote.text")}</p>
        <span className="source">{t("entry.quote.source")}</span>
      </section>

      <section className="exh-closer">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="eyebrow">{t("entry.closer.eyebrow")}</span>
              <h2>{t("entry.closer.title")}</h2>
            </div>
            <span className="object">
              {rich(t, "entry.closer.object")}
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
            <img src="/assets/fpl/anatomy-leaf.jpg" alt={t("entry.closer.alt")} loading="lazy" />
            {content.hotspots.map((spot) => (
              <span key={spot.num} className="pin" style={{ top: spot.top, left: spot.left }}>
                {spot.num}
              </span>
            ))}
          </div>
          <div className="exh-hotspots">
            {content.hotspots.map((spot) => (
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
            <Icon name="zoom_in" style={{ fontSize: 19 }} /> {t("entry.closer.button")}
          </AppLink>
        </div>
      </section>

      <section className="exh-plates" id="chapter-2">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="kicker">{t("entry.plates.kicker")}</span>
              <h2>{t("entry.plates.title")}</h2>
            </div>
            <AppLink href={COLLECTION} className="browse">
              {t("entry.plates.browse")}
            </AppLink>
          </div>
          <div className="grid">
            {content.plates.map((plate) => (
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
                  alt={t("common.teamAlt")}
                  loading="lazy"
                />
              </span>
              <span className="cap">
                <span>{rich(t, "entry.plates.team")}</span>
                <span className="cote">{t("common.photo2017")}</span>
              </span>
            </AppLink>
          </div>
        </div>
      </section>

      <section className="exh-doors">
        <div className="wrap">
          <span className="kicker">{t("entry.doors.kicker")}</span>
          <div className="grid">
            <AppLink href={`${EXH}/pali`} className="exh-door">
              <img src="/assets/fpl/ch3-01.jpg" alt={t("entry.doors.paliAlt")} loading="lazy" />
              <span className="veil" />
              <span className="in">
                <span className="num">{t("common.chapter3")}</span>
                <span className="title">{tApp("exhibition.paliTitle")}</span>
                <span className="blurb">{t("entry.doors.paliBlurb")}</span>
                <span className="go">{t("common.enterChapter3")}</span>
              </span>
            </AppLink>
            <AppLink href={`${EXH}/skilling`} className="exh-door">
              <img
                src="/assets/fpl/process-scanning-station.jpg"
                alt={t("common.scanningStationAlt")}
                loading="lazy"
              />
              <span className="veil" />
              <span className="in">
                <span className="num">{t("common.chapter4")}</span>
                <span className="title">{tApp("exhibition.skillingTitle")}</span>
                <span className="blurb">{t("entry.doors.skillingBlurb")}</span>
                <span className="go">{t("common.enterChapter4")}</span>
              </span>
            </AppLink>
          </div>
        </div>
      </section>
    </>
  )
}

/* ---- chapter III -------------------------------------------------------- */

function Pali({ t }: { t: ExhT }) {
  const { t: tApp } = useTranslation()
  const content = useMemo(() => paliContent(t), [t])
  return (
    <>
      <Crumbs
        here={t("common.chapter3")}
        next={{
          href: `${EXH}/skilling`,
          label: t("common.next", { title: tApp("exhibition.skillingTitle") }),
        }}
      />
      <section className="exh-hero chapter">
        <img src="/assets/fpl/hero-ch3.jpg" alt={t("pali.hero.alt")} />
        <span className="veil" />
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <span className="kicker">{t("common.chapter3")}</span>
              <h1>{tApp("exhibition.paliTitle")}</h1>
              <p className="standfirst">{rich(t, "pali.hero.standfirst")}</p>
            </div>
            <Meta rows={content.meta} />
          </div>
        </div>
      </section>

      <OpeningSequence t={t} sequence={content.sequence} />

      <section className="exh-essay">
        <div className="wrap">
          <div>
            <p className="lede">{t("pali.essay.lede")}</p>
            <p className="justify">{rich(t, "pali.essay.p1")}</p>
            <p className="justify">{rich(t, "pali.essay.p2")}</p>
            <p className="justify">{rich(t, "pali.essay.p3")}</p>
            <AppLink href={COLLECTION} className="more">
              {t("pali.essay.more")} <Icon name="arrow_forward" style={{ fontSize: 18 }} />
            </AppLink>
          </div>
          <figure className="exh-figure">
            <span style={{ display: "block", border: "1px solid var(--exh-line)" }}>
              <img
                src="/assets/fpl/ch3-01.jpg"
                alt={t("pali.hero.alt")}
                style={{ display: "block", width: "100%", height: "auto" }}
                loading="lazy"
              />
            </span>
            <figcaption>
              <span>{rich(t, "pali.essay.figure")}</span>
              <span className="cote">MW1FPL1006</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="exh-genres">
        <div className="wrap">
          <span className="kicker">{t("pali.genres.kicker")}</span>
          <h2>{t("pali.genres.title")}</h2>
          <div className="grid">
            {content.genres.map((genre) => (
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
          <p className="footnote">{t("pali.genres.footnote")}</p>
        </div>
      </section>

      <section className="exh-cards">
        <div className="wrap">
          <div className="head">
            <h2>{t("pali.objects.title")}</h2>
            <span className="hint">{t("pali.objects.hint")}</span>
          </div>
          <div className="grid">
            {content.objects.map((object) => (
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
              alt={t("common.scanningStationAlt")}
              loading="lazy"
            />
            <span className="veil" />
            <span className="in">
              <span className="num">{t("pali.door.num")}</span>
              <span className="title">{tApp("exhibition.skillingTitle")}</span>
              <span className="blurb">{t("pali.door.blurb")}</span>
              <span className="go">{t("common.enterChapter4")}</span>
            </span>
          </AppLink>
        </div>
      </section>
    </>
  )
}

/* ---- chapter IV --------------------------------------------------------- */

function Skilling({ t }: { t: ExhT }) {
  const { t: tApp } = useTranslation()
  const content = useMemo(() => skillingContent(t), [t])
  return (
    <>
      <Crumbs
        here={t("common.chapter4")}
        next={{
          href: `${EXH}/pali`,
          label: t("common.previous", { title: tApp("exhibition.paliTitle") }),
        }}
      />
      <section className="exh-hero chapter">
        <img src="/assets/fpl/hero-ch4.jpg" alt={t("skilling.hero.alt")} />
        <span className="veil" />
        <div className="wrap">
          <span className="kicker">{t("common.chapter4")}</span>
          <h1>{tApp("exhibition.skillingTitle")}</h1>
          <p className="standfirst">{rich(t, "skilling.hero.standfirst")}</p>
          <Facts facts={content.facts} />
        </div>
      </section>

      <OpeningSequence t={t} sequence={content.sequence} />

      <section className="exh-story">
        <p className="lede">{t("skilling.story.lede")}</p>
        <div className="cols">
          <p>{rich(t, "skilling.story.p1")}</p>
          <p>{rich(t, "skilling.story.p2")}</p>
          <p>{rich(t, "skilling.story.p3")}</p>
          <p>{rich(t, "skilling.story.p4")}</p>
        </div>
      </section>

      <section className="exh-timeline">
        <span className="kicker">{t("skilling.timeline.kicker")}</span>
        <h2>{t("skilling.timeline.title")}</h2>
        <div className="rail">
          {content.timeline.map((entry) => (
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
        <p className="footnote">{t("skilling.timeline.footnote")}</p>
      </section>

      <section className="exh-collection">
        <div className="wrap">
          <AppLink href={ANNOUNCEMENT_ARTICLE} className="exh-shot tall">
            <img
              src="/assets/fpl/process-fpl-team.jpg"
              alt={t("common.teamAlt")}
              loading="lazy"
            />
            <span className="cap">
              <span className="title">{t("skilling.collection.teamTitle")}</span>
              <span className="text">{t("skilling.collection.teamText")}</span>
            </span>
          </AppLink>
          <div className="stack">
            <AppLink href={GILT_ARTICLE} className="exh-shot small">
              <img
                src="/assets/fpl/kammavaca-folios.jpg"
                alt={t("skilling.collection.kammavacaAlt")}
                loading="lazy"
              />
              <span className="cap">
                <span className="title">{t("skilling.collection.kammavacaTitle")}</span>
              </span>
            </AppLink>
            <AppLink href={GILT_ARTICLE} className="exh-shot small">
              <img
                src="/assets/fpl/process-folios-ready.jpg"
                alt={t("skilling.collection.foliosAlt")}
                loading="lazy"
              />
              <span className="cap">
                <span className="title">{t("skilling.collection.foliosTitle")}</span>
              </span>
            </AppLink>
          </div>
        </div>
      </section>

      <section className="exh-readon">
        <div className="wrap">
          <span className="kicker">{t("skilling.readOn.kicker")}</span>
          <div className="grid">
            {content.articles.map((article) => (
              <AppLink key={article.href} href={article.href} className="exh-article">
                <span className="shot">
                  <img src={article.src} alt={article.alt} loading="lazy" />
                </span>
                <span className="body">
                  <span className="kick">{article.kicker}</span>
                  <span className="title">{article.title}</span>
                  <span className="blurb">{article.blurb}</span>
                  <span className="go">{t("skilling.readOn.go")}</span>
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
              <h2>{t("skilling.end.title")}</h2>
              <p>{t("skilling.end.text")}</p>
            </div>
            <div className="actions">
              <AppLink href={COLLECTION} className="solid">
                {t("skilling.end.open")}
              </AppLink>
              <AppLink href={EXH} className="ghost">
                {t("skilling.end.back")}
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

/* ---- shell -------------------------------------------------------------- */

const BODY: Record<Page, (props: { t: ExhT }) => ReactNode> = {
  entry: Entry,
  pali: Pali,
  skilling: Skilling,
}

export default function Exhibition({ page }: { page: Page }) {
  const { t: tApp } = useTranslation()
  // the page text is a namespace of its own, fetched on first visit: until it
  // lands, the frame shows without the (otherwise key-filled) body
  const { t, ready } = useTranslation("exhibition", { useSuspense: false })
  useDocumentTitle(ready ? t("common.documentTitle", { title: tApp(TITLE_KEY[page]) }) : null)

  // Following a chapter link keeps the old scroll offset on these long pages.
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [page])

  const Body = BODY[page]
  return (
    <>
      <Header />
      <main className="exh">{ready && <Body t={t} />}</main>
      <Footer />
    </>
  )
}
