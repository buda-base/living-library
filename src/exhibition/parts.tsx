import type { ReactElement, ReactNode } from "react"
import type { TFunction } from "i18next"
import { Trans, useTranslation } from "react-i18next"
import AppLink from "../components/AppLink"
import Icon from "../components/Icon"
import { LISTED_EXHIBITIONS } from "./collections"
import { record } from "./links"
import { linkProps } from "../lib/links"

/*
 * Pieces shared by the Fragile Palm Leaves pages (pages/Exhibition.tsx) and the
 * collection exhibitions built on one template (pages/CollectionExhibition.tsx).
 * The design is exhibition.css; these only lay out its classes.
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

/**
 * A translated phrase with markup, from any namespace: <strong>, <em>, <i>,
 * <br/> work as they are, so the translator sees the whole sentence with its tags.
 */
/**
 * A translated string with its inline markup. `links` adds tags of its own that wrap
 * their text in a link, e.g. { geneBio: "https://…" } for "<geneBio>E. Gene Smith</geneBio>".
 */
export function Rich({ t, k, links }: { t: TFunction<string>; k: string; links?: Record<string, string> }) {
  const markup: Record<string, ReactElement> = { strong: <strong />, em: <em />, i: <i />, br: <br /> }
  for (const [tag, href] of Object.entries(links ?? {})) markup[tag] = <a {...linkProps(href)} />
  return <Trans t={t} i18nKey={k} components={markup} />
}

export function Facts({ facts }: { facts: Fact[] }) {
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

export function Meta({ rows }: { rows: Row[] }) {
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

/** Breadcrumb over an exhibition chapter, with the way on to the next one. */
export function Crumbs({
  parent,
  here,
  next,
}: {
  parent: { href: string; label: string }
  here: string
  next: { href: string; label: string }
}) {
  const { t } = useTranslation()
  return (
    <div className="exh-crumbs">
      <div className="wrap">
        <nav aria-label={t("nav.breadcrumb")}>
          <AppLink href="/">{t("nav.home")}</AppLink>
          <span>/</span>
          <AppLink href={parent.href}>{parent.label}</AppLink>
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
 * A full-bleed opening sequence: the archive's own images of one object, in the
 * order it photographs them, each captioned on its own. The picture runs edge to
 * edge; the caption stays on the page gutter with everything else.
 */
export function OpeningSequence({
  sequence,
  imageLabel,
}: {
  sequence: Sequence
  /** "img. 3", in the page's language. */
  imageLabel: (num: number) => string
}) {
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
              {sequence.mw}&nbsp;·&nbsp;{imageLabel(image.num)}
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

/** Every exhibition in the landing band's order, Fragile Palm Leaves first. */
const ORDER = [
  { slug: "fpl", href: "/exhibition/fpl", titleKey: "exhibition.title" },
  ...LISTED_EXHIBITIONS.map((e) => ({
    slug: e.slug,
    href: `/exhibition/${e.slug}`,
    titleKey: `exhibitions.${e.slug}.title`,
  })),
]

/** Chevrons on the hero's edges to the previous and next exhibition, wrapping round. */
export function HeroChevrons({ current }: { current: string }) {
  const { t } = useTranslation()
  const i = ORDER.findIndex((e) => e.slug === current)
  if (i < 0 || ORDER.length < 2) return null
  const prev = ORDER[(i - 1 + ORDER.length) % ORDER.length]
  const next = ORDER[(i + 1) % ORDER.length]
  return (
    <>
      <AppLink
        href={prev.href}
        className="exh-chev prev"
        aria-label={`${t("exhibitions.common.prev")}: ${t(prev.titleKey)}`}
      >
        <Icon name="chevron_left" style={{ fontSize: 48 }} />
      </AppLink>
      <AppLink
        href={next.href}
        className="exh-chev next"
        aria-label={`${t("exhibitions.common.next")}: ${t(next.titleKey)}`}
      >
        <Icon name="chevron_right" style={{ fontSize: 48 }} />
      </AppLink>
    </>
  )
}

/**
 * The line under every exhibition's hero saying its text was drafted by machine
 * and is not yet reviewed (Élie's feedback: "There should be a clear indication
 * on auto generated text"). Shown on all of them, Fragile Palm Leaves included.
 */
export function AutoNotice() {
  const { t } = useTranslation()
  return (
    <aside className="exh-auto">
      <div className="wrap">
        <p>
          <Rich t={t} k="exhibitions.common.autoGenerated" />
        </p>
      </div>
    </aside>
  )
}
