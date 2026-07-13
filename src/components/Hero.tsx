import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import SearchBox from "./SearchBox"
import { linkProps } from "../lib/links"

const QUICK_LINKS = [
  {
    icon: "temple_buddhist",
    key: "tibetan",
    href: "https://library.bdrc.io/tradition/bo/?type[0]=Instance&language[0]=LangBo&sortBy=firstScanSyncDate_desc",
  },
  { icon: "spa", key: "pali", href: "https://library.bdrc.io/tradition/pi/" },
  { icon: "history_edu", key: "sanskrit", href: "https://library.bdrc.io/tradition/sa/" },
  { icon: "draw", key: "chinese", href: "https://library.bdrc.io/tradition/zh/" },
]

export default function Hero() {
  const { t } = useTranslation()
  return (
    <section
      id="main-content"
      className="relative flex h-[84vh] min-h-[660px] w-full items-center justify-center bg-cream-bg"
    >
      {/* Background layers (clipped; the Ken Burns scale must not overflow) */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center [animation:ken-burns_40s_ease-in-out_infinite_alternate]"
          style={{ backgroundImage: "url('/assets/hero.jpg')" }}
        />
        {/* Cream veils */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 64% 60% at 50% 46%, rgba(251,248,242,0.95) 0%, rgba(251,248,242,0.78) 46%, rgba(251,248,242,0.22) 78%, rgba(251,248,242,0) 100%), linear-gradient(180deg, rgba(251,248,242,0.5) 0%, rgba(251,248,242,0.18) 40%, rgba(251,248,242,0.66) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 flex w-full max-w-[980px] flex-col items-center px-10 text-center">
        <span className="mb-[30px] inline-flex items-center gap-[10px] rounded-full border border-[rgba(139,30,43,0.25)] bg-[rgba(139,30,43,0.1)] px-5 py-[9px] text-[12.5px] font-bold uppercase tracking-[0.2em] text-brand">
          <Icon name="diamond" style={{ fontSize: 16 }} /> {t("hero.badge")}
        </span>

        <h1 className="m-0 mb-9 max-w-[880px] text-balance font-serif text-[56px] font-normal leading-[1.1] tracking-[-0.01em] text-ink [text-shadow:0_1px_0_rgba(251,248,242,0.6)]">
          {t("hero.title")}
        </h1>

        {/* Dominant search with autocomplete */}
        <SearchBox />

        {/* Quick links */}
        <div className="mt-[22px] flex flex-col items-center gap-3">
          <span className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-brand">
            {t("hero.quickLinksLabel")}
          </span>
          <div className="flex flex-wrap justify-center gap-[10px]">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.key}
                {...linkProps(link.href)}
                className="inline-flex items-center gap-2 rounded-full border border-[rgba(42,18,8,0.16)] bg-[#FFFEFA] px-[18px] py-[10px] text-[14px] font-semibold text-[#3B2414] no-underline shadow-[0_4px_14px_rgba(42,18,8,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand"
              >
                <Icon name={link.icon} className="text-brand" style={{ fontSize: 18 }} />
                {t(`hero.traditions.${link.key}`)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
