import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import { linkProps } from "../lib/links"

const SUBLINKS = [
  { href: "/exhibition/pali", titleKey: "exhibition.paliTitle", descKey: "exhibition.paliDesc" },
  {
    href: "/exhibition/skilling",
    titleKey: "exhibition.skillingTitle",
    descKey: "exhibition.skillingDesc",
  },
]

export default function Exhibition() {
  const { t } = useTranslation()
  return (
    <section
      id="exhibition"
      className="overflow-hidden border-y border-[rgba(42,18,8,0.1)] bg-[#F4EBDC]"
    >
      <div className="grid min-h-[640px] grid-cols-1 lg:grid-cols-2">
        {/* Image */}
        <div className="group relative min-h-[360px] overflow-hidden lg:border-r lg:border-[rgba(42,18,8,0.1)]">
          <img
            src="/assets/exhibition.jpg"
            alt="Conservator cleaning palm-leaf manuscripts by lamplight at the FPL office"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[2000ms] group-hover:scale-[1.06]"
          />
          <span className="absolute bottom-4 left-5 text-[10.5px] uppercase tracking-[0.08em] text-[rgba(255,253,248,0.75)]">
            {t("exhibition.credit")}
          </span>
        </div>

        {/* Content */}
        <div className="relative flex flex-col justify-center bg-[#F4EBDC] px-8 py-20 md:py-[88px] md:pl-24 md:pr-[max(6rem,calc((100vw-1440px)/2))]">
          <span className="pointer-events-none absolute left-8 top-8 h-[88px] w-[88px] border-l border-t border-[rgba(139,30,43,0.35)]" />

          <span className="mb-6 flex items-center gap-4 text-[12px] font-bold uppercase tracking-[0.2em] text-brand">
            <span className="h-px w-11 bg-brand" /> {t("exhibition.eyebrow")}
          </span>

          <h2 className="m-0 mb-[18px] font-serif text-[52px] font-normal leading-[1.05] text-ink-soft">
            {t("exhibition.title")}
          </h2>

          <p className="m-0 mb-7 max-w-[540px] text-[16.5px] leading-[1.6] text-[#7D6350]">
            {t("exhibition.lead")}
          </p>
          <p className="m-0 mb-10 max-w-[540px] text-pretty text-[17.5px] leading-[1.7] text-[#5C4A42]">
            {t("exhibition.body")}
          </p>

          <div className="mb-[52px] flex flex-wrap gap-5">
            <a
              {...linkProps("/exhibition")}
              className="inline-flex items-center gap-3 rounded-[2px] bg-brand px-9 py-[18px] text-[13px] font-bold uppercase tracking-[0.14em] text-cream no-underline shadow-[0_14px_34px_rgba(139,30,43,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-hover"
            >
              {t("exhibition.cta")} <Icon name="arrow_forward" style={{ fontSize: 18 }} />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-8 border-t border-[rgba(42,18,8,0.14)] pt-9 sm:grid-cols-2">
            {SUBLINKS.map((link) => (
              <a key={link.titleKey} {...linkProps(link.href)} className="group block no-underline">
                <span className="mb-2 block font-serif text-[24px] text-ink-soft transition-colors duration-300 group-hover:text-brand">
                  {t(link.titleKey)}
                </span>
                <span className="block text-[15.5px] leading-[1.6] text-[#7D6350]">
                  {t(link.descKey)}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
