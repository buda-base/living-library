import { useEffect } from "react"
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

function Block({ block, ctas }: { block: HubBlock; ctas?: HubCta[] }) {
  switch (block.kind) {
    case "prose":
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

function HubDocument({ page }: { page: HubPage }) {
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
        <div className="wrap">
          {page.sections.map((section) => (
            <section key={section.title}>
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
