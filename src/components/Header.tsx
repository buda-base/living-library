import { useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import LanguageSwitcher from "./LanguageSwitcher"
import { SEARCH_INPUT_ID } from "./SearchBox"
import { linkProps } from "../lib/links"

// `also`: other paths of this app under which the item is the current one.
const NAV: { key: string; href: string; also?: string }[] = [
  { key: "gettingStarted", href: "/getting-started" },
  // Collections (BUDA's collection search) gave way to the exhibitions.
  // { key: "collections", href: "/osearch/search?type%5B0%5D=Collection" },
  { key: "exhibitions", href: "/exhibitions", also: "/exhibition" },
  // Reading room off until it exists — re-enable with the /reading page.
  // { key: "reading", href: "/reading" },
  { key: "publications", href: "/publications" },
  { key: "programs", href: "https://www.bdrc.io/programs/" },
  { key: "tools", href: "https://github.com/buda-base/" },
]

// The three sites, in the same order on each of them. This landing is "Home":
// every page of it counts as the current site.
const SITES: { key: string; href: string; label?: string; current?: boolean }[] = [
  { key: "home", href: "/", current: true },
  { key: "buda", href: "/buda", label: "BUDA" },
  { key: "bdrc", href: "https://www.bdrc.io/", label: "BDRC" },
]

// Pixels of travel before a direction counts: ignores jitter and the bounce of
// touch scrolling.
const SCROLL_SLOP = 8

export default function Header() {
  const { t } = useTranslation()
  // Below lg the nav collapses behind a burger: wrapped onto several rows, the
  // sticky header ate half a phone screen.
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname, hash } = useLocation()
  // Only this app's own routes can be the current page; the rest of the nav
  // leaves the site or goes to BUDA.
  const under = (path: string) => pathname === path || pathname.startsWith(`${path}/`)
  const isCurrent = ({ href, also }: { href: string; also?: string }) =>
    href.startsWith("/") && !href.includes("?") && (under(href) || (!!also && under(also)))

  // Close on navigation and Escape; and when the viewport grows past lg, where
  // the panel has no burger left to close it.
  useEffect(() => setMenuOpen(false), [pathname, hash])
  useEffect(() => {
    if (!menuOpen) return
    const wide = window.matchMedia("(min-width: 1024px)")
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false)
    const onWide = () => wide.matches && setMenuOpen(false)
    document.addEventListener("keydown", onKey)
    wide.addEventListener("change", onWide)
    return () => {
      document.removeEventListener("keydown", onKey)
      wide.removeEventListener("change", onWide)
    }
  }, [menuOpen])

  // Slides away while scrolling down, back as soon as the visitor scrolls up:
  // the page gets the whole screen, the nav stays one flick away. The strip and
  // the bar move separately, as on BUDA: each gets the same 300ms, the bar for
  // the whole header height and the strip for its own, so the strip trails.
  // `lift` is that whole height while hidden, 0 while shown.
  const ref = useRef<HTMLElement>(null)

  // Publish the strip's and the header's heights for the page background, which
  // paints the header's colours behind its own spot (index.css, body). Measured,
  // since the bar changes height with the viewport (wrapped nav, phone sizes);
  // transforms do not affect layout, so sliding away leaves the values alone.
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
      {/* Announcement bar: the same strip on the three sites (this landing, BUDA,
          bdrc.io) — the tagline, then the three sites, the language, Donate. */}
      <div className={`${slide} ${hidden ? "-translate-y-full" : ""} relative z-10 bg-brand px-4 py-[7px] sm:px-10 text-[12px] tracking-[0.08em] text-[rgba(255,250,245,0.92)]`}>
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6">
          <span className="hidden min-w-0 flex-1 truncate italic tracking-[0.04em] opacity-85 md:block">
            {t("header.announcement")}
          </span>
          <div className="flex flex-shrink-0 items-center gap-4 max-md:w-full max-md:justify-between sm:gap-6">
            <nav aria-label={t("header.sites")} className="flex items-center gap-4 sm:gap-5">
              {SITES.map((site) => (
                <a
                  key={site.key}
                  {...linkProps(site.href)}
                  aria-current={site.current ? "true" : undefined}
                  className="font-semibold uppercase tracking-[0.12em] text-[rgba(255,250,245,0.92)] no-underline decoration-gold decoration-[1.5px] underline-offset-[5px] transition-colors hover:text-gold aria-[current=true]:underline"
                >
                  {site.label ?? t(`nav.${site.key}`)}
                </a>
              ))}
            </nav>
            <span className="flex items-center gap-4 sm:gap-6">
              <LanguageSwitcher />
              <a
                {...linkProps("https://www.bdrc.io/donation/")}
                className="font-bold uppercase tracking-[0.12em] text-gold-soft no-underline hover:text-[#FFDF9E]"
              >
                {t("header.donate")}
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`${slide} relative border-b border-[rgba(229,168,50,0.25)] bg-maroon px-4 sm:px-10`}
        style={hidden ? { transform: `translateY(-${lift}px)` } : undefined}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-x-3 py-3 sm:gap-x-7 lg:flex-wrap lg:gap-y-[14px] lg:py-4">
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
                Resource Center"). The caption gives way on the narrowest phones. */}
            <span className="flex flex-col gap-[2px] whitespace-nowrap">
              <span className="font-serif text-[22px] leading-none tracking-[0.04em] text-[#FBF4E8] sm:text-[28px]">
                Ratnasāgara
              </span>
              <span className="text-[10.5px] font-semibold uppercase leading-[1.2] tracking-[0.16em] text-gold max-[400px]:hidden">
                The ocean of jewels
              </span>
            </span>
          </Link>

          <nav className="hidden min-w-0 flex-1 flex-wrap items-center justify-end gap-x-2 gap-y-[10px] lg:flex">
            {NAV.map((item) => (
              <a
                key={item.key}
                {...linkProps(item.href)}
                aria-current={isCurrent(item) ? "page" : undefined}
                className="rounded-[2px] px-[13px] py-[9px] text-[13.5px] font-semibold uppercase tracking-[0.12em] text-[rgba(251,244,232,0.82)] no-underline transition-colors duration-300 hover:bg-[rgba(229,168,50,0.14)] hover:text-gold aria-[current=page]:bg-[rgba(229,168,50,0.14)] aria-[current=page]:text-gold"
              >
                {t(`nav.${item.key}`)}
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
              className="inline-flex flex-shrink-0 cursor-pointer items-center gap-2 rounded-[2px] border border-brand bg-brand px-[10px] py-[10px] sm:px-[18px] text-[13px] font-bold uppercase tracking-[0.12em] text-[#FBF4E8] no-underline shadow-[0_6px_16px_rgba(139,30,43,0.35)] transition-all duration-300 hover:border-brand-hover hover:bg-brand-hover"
            >
              <Icon name="search" style={{ fontSize: 19 }} /> <span className="hidden sm:inline">{t("header.search")}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={t(menuOpen ? "header.closeMenu" : "header.menu")}
              className="inline-flex cursor-pointer items-center justify-center rounded-[2px] border border-[rgba(229,168,50,0.35)] bg-transparent p-[9px] text-[#FBF4E8] transition-colors hover:bg-[rgba(229,168,50,0.14)] hover:text-gold lg:hidden"
            >
              <Icon name={menuOpen ? "close" : "menu"} style={{ fontSize: 22 }} />
            </button>
          </div>
        </div>

        {/* Mobile panel: absolute, so opening it does not change the header's
            measured height (see useHashScroll). */}
        {menuOpen && (
          <nav
            id="mobile-nav"
            className="absolute inset-x-0 top-full max-h-[75dvh] overflow-y-auto border-b border-[rgba(229,168,50,0.25)] bg-maroon px-4 pb-4 shadow-[0_16px_36px_rgba(42,18,8,0.35)] sm:px-10 lg:hidden"
          >
            {NAV.map((item) => (
              <a
                key={item.key}
                {...linkProps(item.href)}
                onClick={() => setMenuOpen(false)}
                aria-current={isCurrent(item) ? "page" : undefined}
                className="aria-[current=page]:text-gold block border-t border-[rgba(229,168,50,0.15)] px-[13px] py-[14px] text-[14px] font-semibold uppercase tracking-[0.12em] text-[rgba(251,244,232,0.82)] no-underline transition-colors hover:bg-[rgba(229,168,50,0.14)] hover:text-gold"
              >
                {t(`nav.${item.key}`)}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
