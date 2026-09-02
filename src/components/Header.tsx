import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import LanguageSwitcher from "./LanguageSwitcher"
import { linkProps } from "../lib/links"

const NAV = [
  { key: "gettingStarted", href: "/getting-started" },
  {
    key: "collections",
    href: "/osearch/search?type%5B0%5D=Collection",
  },
  // Reading room off until it exists — re-enable with the /reading page.
  // { key: "reading", href: "/reading" },
  { key: "tools", href: "https://github.com/buda-base/" },
  { key: "programs", href: "https://www.bdrc.io/programs/" },
  { key: "about", href: "https://www.bdrc.io/about-us/" },
]

export default function Header() {
  const { t } = useTranslation()
  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Announcement bar */}
      <div className="bg-brand px-10 py-[7px] text-[12px] tracking-[0.08em] text-[rgba(255,250,245,0.92)]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6">
          <span className="min-w-0 flex-1 truncate uppercase tracking-[0.18em] opacity-85">
            {t("header.announcement")}
          </span>
          <div className="flex flex-shrink-0 items-center gap-6">
            <LanguageSwitcher />
            <a
              {...linkProps("https://www.bdrc.io/donation/")}
              className="font-bold uppercase tracking-[0.12em] text-gold-soft no-underline hover:text-[#FFDF9E]"
            >
              {t("header.support")}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-[rgba(229,168,50,0.25)] bg-maroon px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-7 gap-y-[14px] py-4">
          {/* The brand is this page's own home, not bdrc.io — it came pointing
              there from the standalone mockup. Routed rather than a plain href so
              it costs nothing on the landing itself; linkProps still carries the
              page's ?font= across. */}
          <Link
            to={linkProps("/").href}
            className="flex flex-shrink-0 items-center gap-[14px] no-underline"
          >
            <img
              src="/assets/logo.svg"
              alt="BDRC endless knot"
              className="block h-[52px] w-auto brightness-0 invert"
            />
            <span className="flex flex-col gap-px">
              <span className="font-serif text-[23px] leading-[1.15] tracking-[0.015em] text-[#FBF4E8]">
                Buddhist Digital
                <br />
                Resource Center
              </span>
            </span>
          </Link>

          <nav className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-x-2 gap-y-[10px]">
            {NAV.map((item) => (
              <a
                key={item.key}
                {...linkProps(item.href)}
                className="rounded-[2px] px-[13px] py-[9px] text-[13.5px] font-semibold uppercase tracking-[0.12em] text-[rgba(251,244,232,0.82)] no-underline transition-colors duration-300 hover:bg-[rgba(229,168,50,0.14)] hover:text-gold"
              >
                {t(`nav.${item.key}`)}
              </a>
            ))}
          </nav>

          <button
            title={t("header.search")}
            aria-label={t("header.search")}
            className="inline-flex flex-shrink-0 cursor-pointer items-center gap-2 rounded-[2px] border border-brand bg-brand px-[18px] py-[10px] text-[13px] font-bold uppercase tracking-[0.12em] text-[#FBF4E8] shadow-[0_6px_16px_rgba(139,30,43,0.35)] transition-all duration-300 hover:border-brand-hover hover:bg-brand-hover"
          >
            <Icon name="search" style={{ fontSize: 19 }} /> {t("header.search")}
          </button>
        </div>
      </div>
    </header>
  )
}
