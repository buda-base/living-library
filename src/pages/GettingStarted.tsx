import { Children, Fragment, isValidElement, useEffect, useRef, type ReactNode } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import Header from "../components/Header"
import Footer from "../components/Footer"
import { linkProps } from "../lib/links"
import {
  findHubPage,
  GS,
  heroThumb,
  type HubBlock,
  type HubCard,
  type HubCta,
  type HubPage,
  type HubSection,
} from "../gettingStarted/pages"
import { bdrcThumb } from "../gettingStarted/thumbs"
import "../gettingStarted/hub.css"

/*
 * One renderer for the whole "Getting started" set — the orientation index at
 * /getting-started and its pages at /getting-started/:slug. The content lives in
 * gettingStarted/pages.tsx; the markup below is the design's (hero, section
 * bands, card grid), wrapped in this site's Header and Footer.
 */

/** "Read on bdrc.io →" off site, "Orientation →" inside the set. */
function defaultCta(href: string): string {
  if (/^https?:/i.test(href)) return "Read on bdrc.io →"
  return href.startsWith(GS) ? "Orientation →" : "Open in the archives →"
}

/**
 * Anchor for one hub destination. Sibling orientation pages are routed
 * client-side; everything else (BUDA's own paths, bdrc.io) goes through
 * linkProps, which decorates and targets it.
 */
function HubLink({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: React.ReactNode
}) {
  const props = linkProps(href)
  if (href === "/" || href.startsWith(GS)) {
    return (
      <Link to={props.href} className={className}>
        {children}
      </Link>
    )
  }
  return (
    <a {...props} className={className}>
      {children}
    </a>
  )
}

function Cta({ cta }: { cta: HubCta }) {
  return (
    <HubLink href={cta.href} className={cta.ghost ? "cta ghost" : "cta"}>
      {cta.label}
    </HubLink>
  )
}

function Card({ card }: { card: HubCard }) {
  // A card carries the picture of what it opens: the WordPress thumbnail for a
  // bdrc.io article, the target page's hero for a card into this set. A card
  // naming its own picture keeps it; a card into the library app (/show/…,
  // /osearch/…) has none and stays plain.
  const image =
    card.image ?? (card.href ? (bdrcThumb(card.href) ?? heroThumb(card.href)) : undefined)

  const className = ["card", card.primary && "primary", image && "thumbed"]
    .filter(Boolean)
    .join(" ")

  const thumb =
    image &&
    (image.icon ? (
      // Drawn as a mask, like the facet marks on the landing: the icon files are
      // currentColor-based, so as an <img> they would not take the card's colour.
      <span className="thumb thumb-icon" aria-hidden>
        <span style={{ maskImage: `url(${image.src})`, WebkitMaskImage: `url(${image.src})` }} />
      </span>
    ) : (
      <span className={image.contain ? "thumb thumb-contain" : "thumb"}>
        <img
          src={image.src}
          alt={image.alt ?? ""}
          loading="lazy"
          style={image.position ? { objectPosition: image.position } : undefined}
        />
      </span>
    ))

  const title = <span className="card-title">{card.title}</span>
  const body = <p>{card.body}</p>

  // The school capsules are not links: they carry a Works / Teachers pair.
  if (!card.href) {
    return (
      <div className={className}>
        {title}
        {body}
        {card.links && (
          <span className="links">
            {card.links.map((link) => (
              <a key={link.href} {...linkProps(link.href)}>
                {link.label}
              </a>
            ))}
          </span>
        )}
      </div>
    )
  }

  const go = <span className="go">{card.cta ?? defaultCta(card.href)}</span>

  return (
    <HubLink href={card.href} className={className}>
      {image ? (
        <>
          {thumb}
          <span className="body">
            {title}
            {body}
            {go}
          </span>
        </>
      ) : (
        <>
          {title}
          {body}
          {go}
        </>
      )}
    </HubLink>
  )
}

/*
 * A section long enough to unbalance the page's two columns takes the full width instead
 * and lays its own text out in two columns of the same measure (see .wide in hub.css).
 *
 * "Long enough" is counted, not declared, so a page that grows a paragraph gets the
 * treatment on its own — four paragraphs of prose, which is where a section starts to
 * stand as tall as everything meant to sit beside it.
 *
 * The paragraphs are authored as a fragment, hence the unwrapping: Children.count on a
 * fragment counts one.
 */
const PARAGRAPHS_WIDE = 4

function paragraphCount(node: ReactNode): number {
  let n = 0
  Children.forEach(node, (child) => {
    if (!isValidElement(child)) return
    if (child.type === Fragment) n += paragraphCount((child.props as { children?: ReactNode }).children)
    else n += 1
  })
  return n
}

function isWide(section: HubSection): boolean {
  // prose only: a numbered list of steps in two columns reads as two lists, and step 2
  // ending in one column to be finished in the other is worse than a short column
  return section.blocks.some(
    (b) => b.kind === "prose" && paragraphCount(b.children) >= PARAGRAPHS_WIDE,
  )
}

function Block({ block, ctas }: { block: HubBlock; ctas?: HubCta[] }) {
  switch (block.kind) {
    case "prose":
      // bare paragraphs: the section is a two-column grid and each one is an item of it
      // (see "the section grid" in hub.css)
      return <>{block.children}</>
    case "why":
      // The hero's call to action is repeated under the "why" note, as in the
      // "BUDA Hub Welcome" design.
      return (
        <>
          <div className="why">{block.children}</div>
          {ctas?.map((cta) => <Cta key={cta.href} cta={cta} />)}
        </>
      )
    case "bullets":
      return (
        <ul className="bullets">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )
    case "steps":
      return (
        <>
          <ol className="steps">
            {block.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
          {block.guide && <p className="guide-link">{block.guide}</p>}
        </>
      )
    case "cards":
      return (
        <div className={block.columns === 6 ? "cards cards-6" : "cards"}>
          {block.cards.map((card) => (
            <Card key={card.title} card={card} />
          ))}
        </div>
      )
    case "plates":
      // BUDA's own tradition-page tiles, same markup: the picture fills the
      // 4:3 frame and the label sits over its bottom-left corner. alt is empty
      // because that label is the link's text.
      return (
        <div className="plates">
          {block.plates.map((plate) => (
            <a key={plate.href} {...linkProps(plate.href)} className="plate">
              <img src={plate.img} alt="" loading="lazy" />
              <span>{plate.label}</span>
            </a>
          ))}
        </div>
      )
    case "table":
      return (
        <table>
          <thead>
            <tr>
              <th>{block.head[0]}</th>
              <th>{block.head[1]}</th>
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, i) => (
              <tr key={i}>
                <td>
                  <code>{row[0]}</code>
                </td>
                <td>{row[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )
  }
}

/**
 * Breadcrumb under the hero, modelled on BUDA's `.ariane` (maroon links, the
 * current page as plain text, a ">" put in by CSS) so the trail reads the same
 * on both sides of the shared root.
 */
function Crumbs({ page }: { page: HubPage }) {
  const { t } = useTranslation()
  const hub = t("nav.gettingStarted")
  return (
    <nav className="hub-crumbs" aria-label={t("nav.breadcrumb")}>
      <div className="wrap">
        <HubLink href="/">{t("nav.home")}</HubLink>
        {page.slug ? (
          <>
            <HubLink href={GS}>{hub}</HubLink>
            <span aria-current="page">{page.title}</span>
          </>
        ) : (
          <span aria-current="page">{hub}</span>
        )}
      </div>
    </nav>
  )
}

/*
 * Where the second column starts.
 *
 * The sections of a page flow in two columns (see hub.css), and left to itself the
 * browser balances them: it fills the first column only up to half the total height, so
 * whenever one section is tall the first column comes out the shorter of the two — 676px
 * against 1201 on the results-page guide. Read on the page that looks like a mistake;
 * a first column longer than the second does not.
 *
 * So the break is placed rather than balanced: measure the sections of each run, and
 * force the column break at the first one that takes the run past its own half. Order is
 * preserved — the second column is always the tail of the first, never a reshuffle — and
 * the first column ends up the taller by construction.
 *
 * A run is a stretch of sections between two full-width ones (the card and plate grids,
 * and the long prose sections; they span every column and break the flow anyway). Below
 * the two-column threshold the page is a single column and every mark is removed.
 */
function useColumnBreaks(deps: unknown) {
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrap.current
    if (!el) return

    const place = () => {
      const sections = [...el.children].filter(
        (c): c is HTMLElement => c instanceof HTMLElement && c.tagName === "SECTION",
      )
      const single = getComputedStyle(el).columnCount === "1"
      const marked = new Set<HTMLElement>()

      if (!single) {
        let run: HTMLElement[] = []
        const flush = () => {
          if (run.length < 2) return (run = [])
          const heights = run.map((s) => s.offsetHeight)
          const total = heights.reduce((a, b) => a + b, 0)
          let sum = 0
          for (let i = 0; i < run.length - 1; i++) {
            sum += heights[i]
            if (sum >= total / 2) {
              marked.add(run[i + 1])
              break
            }
          }
          run = []
        }
        for (const s of sections) {
          // a full-width section ends the run it follows and starts none
          if (getComputedStyle(s).columnSpan === "all") flush()
          else run.push(s)
        }
        flush()
      }

      for (const s of sections) s.classList.toggle("col-break", marked.has(s))
    }

    place()
    const ro = new ResizeObserver(place)
    ro.observe(el)
    return () => ro.disconnect()
  }, [deps])

  return wrap
}

function HubDocument({ page }: { page: HubPage }) {
  const wrap = useColumnBreaks(page.slug)

  useEffect(() => {
    const previous = document.title
    document.title = page.documentTitle ?? `${page.title} — BUDA Orientation`
    return () => {
      document.title = previous
    }
  }, [page])

  // Follow a card into another orientation page and the browser keeps the old
  // scroll offset, which lands mid-article on these long pages.
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [page])

  return (
    <div className="hub-page">
      <section className="hero">
        <div className="hero-img" style={{ backgroundImage: `url('${page.hero}')` }} />
        <div className="hero-veil" />
        <div className="hero-in">
          <div className="hero-txt">
            <div className="eyebrow">{page.eyebrow}</div>
            <h1>{page.title}</h1>
            <p className="standfirst">{page.standfirst}</p>
            {page.ctas?.map((cta) => <Cta key={cta.href} cta={cta} />)}
          </div>
        </div>
      </section>

      <Crumbs page={page} />

      <main>
        <div className="wrap" ref={wrap}>
          {page.sections.map((section) => (
            <section key={section.title} className={isWide(section) ? "wide" : undefined}>
              <h2>{section.title}</h2>
              {section.blocks.map((block, i) => (
                <Block key={i} block={block} ctas={page.ctas} />
              ))}
            </section>
          ))}
        </div>
      </main>
    </div>
  )
}

export default function GettingStarted() {
  const { slug } = useParams()
  const page = findHubPage(slug)

  if (!page) return <Navigate to={GS} replace />

  return (
    <>
      <Header />
      <HubDocument page={page} />
      <Footer />
    </>
  )
}
