import { useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import DonateIcon from "./DonateIcon"
import LanguageSwitcher from "./LanguageSwitcher"
import { SEARCH_INPUT_ID } from "./SearchBox"
import { BUDA, RESOURCES } from "./resources"
import { linkProps, withSiteParams } from "../lib/links"

// The header has two rows, each with one job.
//
// The bar is the library: what BDRC holds and does. `label` is the i18n key;
// `also`: other paths of this app under which the item is the current one.
/** Scroll distance (px) that counts as a change of direction, so a jittery
 *  trackpad does not flicker the header. */
const SCROLL_SLOP = 8

const NAV: { key: string; label: string; href: string; also?: string }[] = [
  { key: "gettingStarted", label: "nav.gettingStarted", href: "/getting-started" },
  // Collections is the guide to the largest collections, one of the getting-started
  // pages; the exhibitions have an entry of their own (Greg: two pages answered to
  // "collections"). Exhibitions takes the place of "Archive", which led to BUDA like
  // the strip's "BUDA" link, so nothing is lost.
  { key: "collections", label: "nav.collections", href: "/getting-started/collections" },
  { key: "exhibitions", label: "nav.exhibitions", href: "/exhibitions", also: "/exhibition" },
  // Reading room off until it exists — re-enable with the /reading page.
  // { key: "reading", label: "nav.reading", href: "/reading" },
  { key: "publications", label: "nav.publications", href: "/publications" },
  { key: "programs", label: "nav.programs", href: "https://www.bdrc.io/programs/" },
  // Tools left the bar for the menu (RESOURCES, ./resources).
]

// The strip is the organisation: BUDA (see below), About us, Contact, News,
// then the language. No "Home" (the logo does it) and no "BDRC" (this landing
// is the BDRC home).
type OrgLink = { key: string; label: string; href: string; phone?: boolean; untranslatedIn?: string[] }

const ORG: OrgLink[] = [
  { key: "about", label: "nav.about", href: "https://www.bdrc.io/about-us/", phone: true },
  // Contact gives way on phones, where the strip has no room; the menu has it.
  { key: "contact", label: "footer.links.contact", href: "https://www.bdrc.io/contact/" },
  { key: "news", label: "nav.news", href: "https://www.bdrc.io/news/", phone: true },
]

// The menu's Organization group: the strip's links, plus Partners after About
// us (menu only: the strip stays the same on the three sites). bdrc.io has no
// Chinese Partners page, so in Chinese the link goes to the English one.
const ORG_MENU: OrgLink[] = [
  ORG[0],
  { key: "partners", label: "footer.links.partners", href: "https://www.bdrc.io/partners/", untranslatedIn: ["zh"] },
  ...ORG.slice(1),
]

// BUDA (from ./resources) keeps its place at the head of the strip, as on the
// BUDA app and bdrc.io, for whoever looks for the library under that name.

// The menu: everything in the two rows, then the tools. A group's `title` is
// an i18n key; the first group (the bar's own items) needs none.
const MENU = [
  { key: "library", title: null, items: NAV },
  { key: "resources", title: "footer.columns.resources", items: RESOURCES },
  { key: "organization", title: "footer.columns.organization", items: ORG_MENU },
]

/**
 * Header links stay in this tab, bdrc.io's included: it is the same
 * organisation's site, and its header leads back here. (Elsewhere on the page
 * linkProps opens external links in a new tab.)
 */
function sameTab(href: string, untranslatedIn?: string[]) {
  return { href: /^https?:/i.test(href) ? withSiteParams(href, untranslatedIn) : linkProps(href).href }
}

const STRIP_LINK =
  "inline-flex items-center py-[3px] font-semibold uppercase tracking-[0.12em] text-[rgba(255,250,245,0.92)] no-underline transition-colors hover:text-gold"

export default function Header() {
  const { t } = useTranslation()
  // The ☰ menu is there at every width: below 1260px it stands in for the bar's
  // nav (wrapped onto several rows, the sticky header ate half a phone screen);
  // above, it is where the tools live, next to every link of the two rows.
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname, hash } = useLocation()
  // Only this app's own routes can be the current page; the rest of the nav
  // leaves the site or goes to BUDA.
  const under = (path: string) => pathname === path || pathname.startsWith(`${path}/`)
  const matches = ({ href, also }: { href: string; also?: string }) =>
    href.startsWith("/") && !href.includes("?") && (under(href) || (!!also && under(also)))
  // The most specific entry wins: on /getting-started/collections that is
  // Collections, not Getting started as well.
  const current = NAV.filter(matches).sort((a, b) => b.href.length - a.href.length)[0]
  const isCurrent = (item: { key: string; href: string; also?: string }) =>
    NAV.some((n) => n.key === item.key) ? item.key === current?.key : matches(item)

  // Close on navigation, on Escape and on a click outside the header.
  useEffect(() => setMenuOpen(false), [pathname, hash])
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false)
    const onDown = (e: MouseEvent) =>
      ref.current && !ref.current.contains(e.target as Node) && setMenuOpen(false)
    document.addEventListener("keydown", onKey)
    document.addEventListener("mousedown", onDown)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("mousedown", onDown)
    }
  }, [menuOpen])

  // The header slides away on the way down and comes back on the way up (as before
  // Nov. 25, when the two-row rewrite had made it stay put; Nico preferred this).
  const ref = useRef<HTMLElement>(null)

  // Publish the strip's and the header's heights for the page background, which
  // paints the header's colours behind its own spot (index.css, body). Measured,
  // since the bar changes height with the viewport (wrapped nav, phone sizes).
  useEffect(() => {
    const header = ref.current
    const strip = header?.firstElementChild
    if (!header || !(strip instanceof HTMLElement)) return
    const root = document.documentElement.style
    const publish = () => {
      root.setProperty("--topbar-h", `${strip.offsetHeight}px`)
      root.setProperty("--header-h", `${header.offsetHeight}px`)
    }
    publish()
    const ro = new ResizeObserver(publish)
    ro.observe(header)
    ro.observe(strip)
    return () => ro.disconnect()
  }, [])

  // `lift` is the header's whole height while hidden, 0 while shown.
  const [lift, setLift] = useState(0)
  useEffect(() => {
    let last = window.scrollY
    let frame: number | undefined
    const onScroll = () => {
      if (frame !== undefined) return
      frame = requestAnimationFrame(() => {
        frame = undefined
        const y = window.scrollY
        // Never hide while the header still covers its own spot at the top.
        const height = ref.current?.offsetHeight ?? 0
        if (y <= height) {
          setLift(0)
          last = y
        } else if (Math.abs(y - last) > SCROLL_SLOP) {
          setLift(y > last ? height : 0)
          last = y
        }
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (frame !== undefined) cancelAnimationFrame(frame)
    }
  }, [])

  const hidden = lift > 0 && !menuOpen
  const slide = "transition-transform duration-300 ease-[ease] motion-reduce:transition-none"

  return (
    <header
      ref={ref}
      // Keyboard focus landing in a hidden header brings it back.
      onFocus={() => setLift(0)}
      // The header box itself stays put, empty once its two rows are gone: let
      // clicks through to the page under it.
      className={`sticky top-0 z-50 w-full ${hidden ? "pointer-events-none" : ""}`}
    >
      {/* Strip: the tagline, then the organisation's links and the language.
          Links are 24px tall (3px padding on an 18px line) inside a 32px strip. */}
      <div className={`${slide} ${hidden ? "-translate-y-full" : ""} relative z-10 bg-brand px-4 py-[4px] sm:px-10 text-[12px] tracking-[0.08em] text-[rgba(255,250,245,0.92)]`}>
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6">
          <span className="hidden min-w-0 flex-1 truncate italic tracking-[0.04em] opacity-85 md:block">
            {t("header.announcement")}
          </span>
          <div className="flex flex-shrink-0 items-center gap-[14px] max-md:ml-auto sm:gap-6">
            <nav
              aria-label={t("footer.columns.organization")}
              className="flex items-center gap-[14px] sm:gap-6"
            >
              <a {...sameTab(BUDA.href)} className={STRIP_LINK}>
                {BUDA.text}
              </a>
              {ORG.map((item) => (
                <a
                  key={item.key}
                  {...sameTab(item.href)}
                  className={`${STRIP_LINK} ${item.phone ? "" : "max-sm:hidden"}`}
                >
                  {t(item.label)}
                </a>
              ))}
            </nav>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`${slide} relative border-b border-[rgba(229,168,50,0.25)] bg-maroon px-4 sm:px-10`}
        style={hidden ? { transform: `translateY(-${lift}px)` } : undefined}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-x-3 py-3 sm:gap-x-7 lg:py-4">
          {/* The brand is this page's own home, not bdrc.io — it came pointing
              there from the standalone mockup. Routed rather than a plain href so
              it costs nothing on the landing itself; linkProps still carries the
              page's ?font= across. */}
          <Link
            to={linkProps("/").href}
            className="flex min-w-0 flex-shrink items-center gap-[10px] no-underline sm:gap-[14px]"
          >
            <img
              src="/assets/logo.svg"
              alt="BDRC endless knot"
              className="block h-[40px] w-auto flex-shrink-0 brightness-0 invert sm:h-[52px]"
            />
            {/* Wordmark and gold caption, drawn as BUDA and bdrc.io draw theirs
                ("BUDA / The Buddhist Digital Archives", "BDRC / Buddhist Digital
                Resource Center"). On phones (600px and below, as on bdrc.io) the
                caption goes and the wordmark is centred on its own. */}
            <span className="flex flex-col gap-[2px] whitespace-nowrap">
              {/* BDRC's own lockup: this landing is now the BDRC home page.
                  Ratnasāgara, the library's name, moved to the Mission band. */}
              <span className="font-serif text-[22px] leading-none tracking-[0.04em] text-[#FBF4E8] sm:text-[28px]">
                BDRC
              </span>
              <span className="text-[10.5px] font-semibold uppercase leading-[1.2] tracking-[0.16em] text-gold max-[600px]:hidden">
                Buddhist Digital Resource Center
              </span>
            </span>
          </Link>

          {/* Five items: they fit on one row next to the BDRC lockup and the two
              buttons from 1260px (a 1280px laptop shows them); below that, the
              burger. Roomier from 1400px. */}
          <nav className="hidden min-w-0 flex-1 items-center justify-end gap-x-[2px] min-[1260px]:flex min-[1400px]:gap-x-2">
            {NAV.map((item) => (
              <a
                key={item.key}
                {...sameTab(item.href)}
                aria-current={isCurrent(item) ? "page" : undefined}
                className="whitespace-nowrap rounded-[2px] px-[9px] py-[9px] text-[13px] font-semibold uppercase tracking-[0.09em] min-[1400px]:px-[13px] min-[1400px]:text-[13.5px] min-[1400px]:tracking-[0.12em] text-[rgba(251,244,232,0.82)] no-underline transition-colors duration-300 hover:bg-[rgba(229,168,50,0.14)] hover:text-gold aria-[current=page]:bg-[rgba(229,168,50,0.14)] aria-[current=page]:text-gold"
              >
                {t(item.label)}
              </a>
            ))}
          </nav>

          <div className="flex flex-shrink-0 items-center gap-2">
            {/* Back to the hero's search box: scrolled to and focused in place on
                the landing, reached through a link from the other pages (the
                landing focuses it on arrival, see SearchBox). */}
            <Link
              to={linkProps("/").href}
              state={{ focusSearch: true }}
              onClick={(e) => {
                const input = document.getElementById(SEARCH_INPUT_ID)
                if (!input) return
                e.preventDefault()
                setMenuOpen(false)
                // centred rather than the page top: on a phone the box sits
                // below the fold of the hero
                input.scrollIntoView({ block: "center", behavior: "smooth" })
                input.focus({ preventScroll: true })
              }}
              title={t("header.search")}
              aria-label={t("header.search")}
              // An icon only: the filled button is Donate's.
              className="inline-flex flex-shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-[rgba(229,168,50,0.35)] bg-transparent p-[9px] text-[#FBF4E8] no-underline transition-colors hover:bg-[rgba(229,168,50,0.14)] hover:text-gold"
            >
              <Icon name="search" style={{ fontSize: 22 }} />
            </Link>

            {/* Donate: the header's one filled button, as on bdrc.io. */}
            <a
              {...sameTab("https://www.bdrc.io/donation/")}
              // the label hides below 400px (it pushed the icons onto the wordmark):
              // the heart alone keeps the name for screen readers
              aria-label={t("header.donate")}
              className="inline-flex flex-shrink-0 items-center gap-2 rounded-[2px] border border-brand bg-brand px-[12px] py-[10px] text-[13px] font-bold uppercase tracking-[0.12em] text-[#FBF4E8] no-underline shadow-[0_6px_16px_rgba(139,30,43,0.35)] transition-all duration-300 hover:border-brand-hover hover:bg-brand-hover sm:px-[18px]"
            >
              <DonateIcon className="block" />
              <span className="max-[399px]:hidden">{t("header.donate")}</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={t(menuOpen ? "header.closeMenu" : "header.menu")}
              className="inline-flex cursor-pointer items-center justify-center rounded-[2px] border border-[rgba(229,168,50,0.35)] bg-transparent p-[9px] text-[#FBF4E8] transition-colors hover:bg-[rgba(229,168,50,0.14)] hover:text-gold"
            >
              <Icon name={menuOpen ? "close" : "menu"} style={{ fontSize: 22 }} />
            </button>
          </div>
        </div>

        {/* Menu panel: absolute, so opening it does not change the header's
            measured height (see useHashScroll). Edge to edge below 1260px; above,
            a panel under the ☰ button, at the right of the bar's own column. */}
        {menuOpen && (
          <div className="absolute inset-x-0 top-full min-[1260px]:pointer-events-none min-[1260px]:px-10">
            <div className="mx-auto max-w-[1440px] min-[1260px]:flex min-[1260px]:justify-end">
              <nav
                id="mobile-nav"
                className="max-h-[75dvh] overflow-y-auto border-b border-[rgba(229,168,50,0.25)] bg-maroon px-4 pb-4 shadow-[0_16px_36px_rgba(42,18,8,0.35)] sm:px-10 min-[1260px]:pointer-events-auto min-[1260px]:w-[340px] min-[1260px]:rounded-b-[3px] min-[1260px]:border-x min-[1260px]:px-4"
              >
                {MENU.map((group) => (
                  <div key={group.key}>
                    {group.title && (
                      <div className="border-t border-[rgba(229,168,50,0.15)] px-[13px] pb-1 pt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                        {t(group.title)}
                      </div>
                    )}
                    {group.items.map((item) => (
                      <a
                        key={item.key}
                        {...("external" in item && item.external
                          ? linkProps(item.href)
                          : sameTab(item.href, "untranslatedIn" in item ? item.untranslatedIn : undefined))}
                        onClick={() => setMenuOpen(false)}
                        aria-current={isCurrent(item) ? "page" : undefined}
                        className="aria-[current=page]:text-gold block border-t border-[rgba(229,168,50,0.15)] px-[13px] py-[13px] text-[14px] font-semibold uppercase tracking-[0.12em] text-[rgba(251,244,232,0.82)] no-underline transition-colors hover:bg-[rgba(229,168,50,0.14)] hover:text-gold"
                      >
                        {"text" in item && item.text ? item.text : t(item.label ?? "")}
                      </a>
                    ))}
                  </div>
                ))}
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
