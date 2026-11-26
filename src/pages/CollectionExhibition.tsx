import { useEffect } from "react"
import { useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import type { TFunction } from "i18next"
import Header from "../components/Header"
import Footer from "../components/Footer"
import AppLink from "../components/AppLink"
import UnderConstruction from "./UnderConstruction"
import useDocumentTitle from "../hooks/useDocumentTitle"
import useAllExhibitions from "../hooks/useAllExhibitions"
import { record } from "../exhibition/links"
import { Crumbs, Facts, HeroChevrons, OpeningSequence, Rich } from "../exhibition/parts"
import {
  exhImg,
  exhibitionBySlug,
  type CollectionExhibition as Exhibition,
  type ExhibitionChapter as Chapter,
} from "../exhibition/collections"
import "../exhibition/exhibition.css"

/*
 * A collection exhibition at /exhibition/<slug>, and its chapters at
 * /exhibition/<slug>/<chapter>: pages on the template of the Fragile Palm Leaves
 * ones (same design, exhibition.css), filled from exhibition/collections.ts and
 * the "exhibition-<slug>" namespace. See collections.ts for how the objects,
 * images and figures were gathered.
 */

type T = TFunction<string>

/** Links the credits' text may carry, as tags (see Rich): Gene Smith's name opens his
 *  biography on bdrc.io, from his library's exhibition. */
const CREDIT_LINKS = { geneBio: "https://www.bdrc.io/people/e-gene-smith/" }

const ROMAN = ["I", "II", "III", "IV", "V", "VI"]

/**
 * Three other exhibitions as doors out of this one: those that follow it in the
 * landing band's order, wrapping round, then the way to all of them.
 */
function Doors({ current }: { current: string }) {
  const { t } = useTranslation()
  const all = useAllExhibitions()
  const at = all.findIndex((e) => e.slug === current)
  const doors = [...all.slice(at + 1), ...all.slice(0, Math.max(at, 0))].slice(0, 3)
  return (
    <section className="exh-readon">
      <div className="wrap">
        <div className="exh-readon-head">
          <span className="kicker">{t("exhibitions.common.others")}</span>
          <AppLink href="/exhibitions" className="all">
            {t("exhibitions.common.viewAll")} →
          </AppLink>
        </div>
        <div className="grid">
          {doors.map((door) => (
            <AppLink key={door.slug} href={door.href} className="exh-article">
              <span className="shot">
                <img src={door.image} alt="" loading="lazy" style={{ objectPosition: door.position }} />
              </span>
              <span className="body">
                <span className="kick">{door.eyebrow}</span>
                <span className="title">{door.title}</span>
                <span className="blurb">{door.lead}</span>
                <span className="go">{t("exhibitions.common.enter")}</span>
              </span>
            </AppLink>
          ))}
        </div>
      </div>
    </section>
  )
}

/** The way into an exhibition's chapters, as on the Fragile Palm Leaves entry page. */
function ChapterDoors({ exh, t, except }: { exh: Exhibition; t: T; except?: string }) {
  const { t: tApp } = useTranslation()
  const chapters = (exh.chapters ?? []).filter((c) => c.slug !== except)
  if (!chapters.length) return null
  return (
    <section className="exh-doors">
      <div className="wrap">
        <span className="kicker">{t(except ? "chaptersDoor.kickerMore" : "chaptersDoor.kicker")}</span>
        <div className="grid">
          {chapters.map((chapter) => (
            <AppLink
              key={chapter.slug}
              href={`/exhibition/${exh.slug}/${chapter.slug}`}
              className="exh-door"
            >
              <img src={exhImg(exh.slug, chapter.door)} alt="" loading="lazy" />
              <span className="veil" />
              <span className="in">
                <span className="num">{t(`chapters.${chapter.slug}.num`)}</span>
                <span className="title">
                  {tApp(`exhibitions.${exh.slug}.chapters.${chapter.slug}.title`)}
                </span>
                <span className="blurb">{t(`chapters.${chapter.slug}.blurb`)}</span>
                <span className="go">{t("chaptersDoor.go")}</span>
              </span>
            </AppLink>
          ))}
        </div>
      </div>
    </section>
  )
}

function ChapterBody({ exh, chapter, t }: { exh: Exhibition; chapter: Chapter; t: T }) {
  const { t: tApp } = useTranslation()
  const img = (file: string) => exhImg(exh.slug, file)
  const k = (key: string) => `chapters.${chapter.slug}.${key}`
  const chapters = exh.chapters ?? []
  const next = chapters[(chapters.indexOf(chapter) + 1) % chapters.length]
  const titleOf = (c: Chapter) => tApp(`exhibitions.${exh.slug}.chapters.${c.slug}.title`)

  return (
    <>
      <Crumbs
        parent={{ href: `/exhibition/${exh.slug}`, label: tApp(`exhibitions.${exh.slug}.title`) }}
        here={t(k("num"))}
        next={
          next && next !== chapter
            ? {
                href: `/exhibition/${exh.slug}/${next.slug}`,
                label: tApp("exhibitions.common.nextChapter", { title: titleOf(next) }),
              }
            : { href: `/exhibition/${exh.slug}`, label: tApp("exhibitions.common.backToEntry") }
        }
      />
      <section className="exh-hero chapter">
        <img src={img(chapter.hero)} alt={t(k("hero.alt"))} />
        <span className="veil" />
        <div className="wrap">
          <span className="kicker">{t(k("num"))}</span>
          <h1>{titleOf(chapter)}</h1>
          <p className="standfirst">
            <Rich t={t} k={k("hero.standfirst")} />
          </p>
          {chapter.facts && (
            <Facts
              facts={chapter.facts.map((key) => ({
                value: t(k(`facts.${key}.value`)),
                label: t(k(`facts.${key}.label`)),
              }))}
            />
          )}
        </div>
      </section>

      {chapter.sequence && (
        <OpeningSequence
          imageLabel={(num) => tApp("exhibitions.common.image", { num })}
          sequence={{
            mw: chapter.sequence.mw,
            note: "",
            all: tApp("exhibitions.common.allImages", {
              count: chapter.sequence.count,
              mw: chapter.sequence.mw,
            }),
            images: chapter.sequence.files.map((file, i) => ({
              num: i + 1,
              src: img(file),
              alt: t(k(`sequence.img${i + 1}.alt`)),
              caption: <Rich t={t} k={k(`sequence.img${i + 1}.caption`)} />,
            })),
          }}
        />
      )}

      <section className="exh-essay">
        <div className="wrap">
          <div>
            <p className="lede">{t(k("essay.lede"))}</p>
            {Array.from({ length: chapter.essayParagraphs }, (_, i) => (
              <p key={i} className="justify">
                <Rich t={t} k={k(`essay.p${i + 1}`)} />
              </p>
            ))}
          </div>
          {chapter.figure && (
            <figure className="exh-figure">
              <AppLink
                href={chapter.figure.photo ? chapter.figure.photo.href : record(chapter.figure.mw ?? "")}
                className="frame"
              >
                <img src={img(chapter.figure.file)} alt={t(k("figure.alt"))} loading="lazy" />
              </AppLink>
              <figcaption>
                <span>
                  <Rich t={t} k={k("figure.caption")} />
                </span>
                <span className="cote">{chapter.figure.mw ?? t(k("figure.credit"))}</span>
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      {chapter.objects.length > 0 && (
        <section className="exh-cards">
          <div className="wrap">
            <div className="head">
              <h2>{t(k("objects.title"))}</h2>
              <span className="hint">{t(k("objects.hint"))}</span>
            </div>
            <div className="grid">
              {chapter.objects.map((object) => {
                const key = object.caption ?? object.mw
                return (
                  <AppLink key={key} href={record(object.mw)} className="card">
                    <span className="shot">
                      <img src={img(object.file)} alt={t(k(`objects.items.${key}.alt`))} loading="lazy" />
                    </span>
                    <span className="name">{t(k(`objects.items.${key}.name`))}</span>
                    <span className="meta">
                      {t(k(`objects.items.${key}.meta`))} · {object.mw}
                    </span>
                  </AppLink>
                )
              })}
            </div>
          </div>
        </section>
      )}

      <ChapterDoors exh={exh} t={t} except={chapter.slug} />

      <Doors current={exh.slug} />

      <section className="exh-end">
        <div className="wrap">
          <div className="band">
            <div>
              <h2>{t("end.title")}</h2>
              <p>{t("end.text")}</p>
            </div>
            <div className="actions">
              <AppLink href={exh.collection} className="solid">
                {t("end.open")}
              </AppLink>
              <AppLink href={`/exhibition/${exh.slug}`} className="ghost">
                {tApp("exhibitions.common.backToEntry")}
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function Body({ exh, t }: { exh: Exhibition; t: T }) {
  const { t: tApp } = useTranslation()
  const img = (file: string) => exhImg(exh.slug, file)
  const title = tApp(`exhibitions.${exh.slug}.title`)

  return (
    <>
      <section className="exh-hero has-chev">
        <img src={img(exh.hero)} alt={t("hero.alt")} />
        <span className="veil" />
        <HeroChevrons current={exh.slug} />
        <div className="wrap">
          <span className="kicker">{t("hero.kicker")}</span>
          <h1>{title}</h1>
          <p className="standfirst">
            <Rich t={t} k="hero.standfirst" />
          </p>
          <Facts
            facts={exh.facts.map((key) => ({
              value: t(`facts.${key}.value`),
              label: t(`facts.${key}.label`),
            }))}
          />
        </div>
      </section>

      <OpeningSequence
        imageLabel={(num) => tApp("exhibitions.common.image", { num })}
        sequence={{
          mw: exh.sequence.mw,
          note: "",
          all: tApp("exhibitions.common.allImages", {
            count: exh.sequence.count,
            mw: exh.sequence.mw,
          }),
          images: exh.sequence.files.map((file, i) => ({
            num: i + 1,
            src: img(file),
            alt: t(`sequence.img${i + 1}.alt`),
            caption: <Rich t={t} k={`sequence.img${i + 1}.caption`} />,
          })),
        }}
      />

      <section className="exh-note">
        <div className="wrap">
          <div>
            <span className="eyebrow">{t("note.eyebrow")}</span>
            <p className="lede">{t("note.lede")}</p>
            {Array.from({ length: exh.noteParagraphs }, (_, i) => (
              <p key={i} className="justify">
                <Rich t={t} k={`note.p${i + 1}`} />
              </p>
            ))}
          </div>
          <aside className="exh-credits">
            {exh.credits.map((key) => (
              <div key={key}>
                <span className="label">{t(`credits.${key}.label`)}</span>
                <span className="value"><Rich t={t} k={`credits.${key}.value`} links={CREDIT_LINKS} /></span>
              </div>
            ))}
            {/* not every exhibition has one */}
            {t("credits.footnote", { defaultValue: "" }) && <p className="footnote">{t("credits.footnote")}</p>}
          </aside>
        </div>
      </section>

      {exh.chapters && exh.chapters.length > 0 && (
        <section className="exh-chapters">
          {/* The chapter frieze, as on the Fragile Palm Leaves entry page: this
              page is chapter I, genres and selection together; its own
              chapters follow, one page each */}
          <div
            className="wrap"
            style={{ gridTemplateColumns: `repeat(${exh.chapters.length + 1}, 1fr)` }}
          >
            <AppLink href="#collection">
              <span className="num">I</span>
              <span className="title">{t("chaptersIndex.first.title")}</span>
              <span className="blurb">{t("chaptersIndex.first.blurb")}</span>
            </AppLink>
            {exh.chapters.map((chapter, i) => (
              <AppLink key={chapter.slug} href={`/exhibition/${exh.slug}/${chapter.slug}`}>
                <span className="num">{ROMAN[i + 1]}</span>
                <span className="title">
                  {tApp(`exhibitions.${exh.slug}.chapters.${chapter.slug}.title`)}
                </span>
                <span className="blurb">
                  {tApp(`exhibitions.${exh.slug}.chapters.${chapter.slug}.desc`)}
                </span>
              </AppLink>
            ))}
          </div>
        </section>
      )}

      {exh.genres && (
        <section className="exh-genres" id="collection">
          <div className="wrap">
            <span className="kicker">{t("genres.kicker")}</span>
            <h2>{t("genres.title")}</h2>
            <div className="grid">
              {exh.genres.map((genre) => (
                <AppLink
                  key={genre.key}
                  href={genre.href ?? record(genre.example?.mw ?? "")}
                  className="cell"
                >
                  {genre.image && (
                    <span className="thumb">
                      <img src={exhImg(exh.slug, genre.image)} alt="" loading="lazy" />
                    </span>
                  )}
                  <span className="top">
                    <span className="name">{t(`genres.items.${genre.key}.name`)}</span>
                    {genre.count > 0 && <span className="count">{genre.count}</span>}
                  </span>
                  <span className="role">{t(`genres.items.${genre.key}.role`)}</span>
                  <span className="note">{t(`genres.items.${genre.key}.note`)}</span>
                  <span className="example">
                    {genre.example
                      ? tApp("exhibitions.common.example", { title: genre.example.title })
                      : genre.linkKey
                        ? t(genre.linkKey)
                        : tApp("exhibitions.common.seeAll", { count: genre.count })}
                  </span>
                </AppLink>
              ))}
            </div>
            <p className="footnote">{t("genres.footnote")}</p>
          </div>
        </section>
      )}

      <section className="exh-plates" id="selection">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="kicker">{t("plates.kicker")}</span>
              <h2>{t("plates.title")}</h2>
            </div>
            <AppLink href={exh.collection} className="browse">
              {t("plates.browse")}
            </AppLink>
          </div>
          <div className="grid">
            {exh.plates.map((plate) => {
              const key = plate.caption ?? plate.mw ?? plate.photo?.key ?? plate.file
              return (
                <AppLink
                  key={key}
                  href={plate.photo ? plate.photo.href : record(plate.mw ?? "")}
                  className="plate"
                  style={{ gridColumn: `span ${plate.span}` }}
                >
                  <span className="shot" style={{ height: plate.height }}>
                    <img
                      src={img(plate.file)}
                      alt={t(`plates.items.${key}.alt`)}
                      loading="lazy"
                      style={{ objectPosition: plate.position }}
                    />
                  </span>
                  <span className="cap">
                    <span>
                      <Rich t={t} k={`plates.items.${key}.caption`} />
                    </span>
                    <span className="cote">
                      {plate.photo ? t(`plates.items.${key}.credit`) : plate.mw}
                    </span>
                  </span>
                </AppLink>
              )
            })}
          </div>
        </div>
      </section>

      {exh.chapters && <ChapterDoors exh={exh} t={t} />}

      <Doors current={exh.slug} />

      <section className="exh-end">
        <div className="wrap">
          <div className="band">
            <div>
              <h2>{t("end.title")}</h2>
              <p>{t("end.text")}</p>
            </div>
            <div className="actions">
              <AppLink href={exh.collection} className="solid">
                {t("end.open")}
              </AppLink>
              <AppLink href="/#exhibition" className="ghost">
                {tApp("exhibitions.common.back")}
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default function CollectionExhibition() {
  const { slug, chapter: chapterSlug } = useParams()
  const exh = exhibitionBySlug(slug)
  const chapter = chapterSlug ? exh?.chapters?.find((c) => c.slug === chapterSlug) : undefined
  const { t: tApp } = useTranslation()
  // page text is a namespace of its own, fetched on first visit (as for FPL)
  const { t, ready } = useTranslation(`exhibition-${slug}`, { useSuspense: false })
  const title = exh
    ? chapter
      ? tApp(`exhibitions.${exh.slug}.chapters.${chapter.slug}.title`)
      : tApp(`exhibitions.${exh.slug}.title`)
    : ""
  useDocumentTitle(exh && ready ? tApp("exhibitions.common.documentTitle", { title }) : null)

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [slug, chapterSlug])

  if (!exh || (chapterSlug && !chapter)) return <UnderConstruction />
  return (
    <>
      <Header />
      <main className="exh">
        {ready && (chapter ? <ChapterBody exh={exh} chapter={chapter} t={t} /> : <Body exh={exh} t={t} />)}
      </main>
      <Footer />
    </>
  )
}
