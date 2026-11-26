import { useTranslation } from "react-i18next"
import { linkProps } from "../lib/links"

// Programs, People and Partners: three panels of bdrc.io's home page, brought
// over when this landing became the BDRC home. Copy is bdrc.io's own.
//
// Partner logos link to bdrc.io's partners page, never out to the partners'
// own sites: one of those domains (A Khmer Buddhist Foundation's) no longer
// belongs to the foundation. Logos are still served by bdrc.io's WordPress.
// The first three of bdrc.io's Major Funding Partners, in its order.
const WP = "https://www.bdrc.io/wp-content/uploads/"

const PARTNERS = [
  { key: "khyentse", logo: "2020/01/Khyentse-Foundation-logo.jpg" },
  { key: "ho", logo: "2020/01/The-Robert-H-N-Ho-Family-Foundation.jpg" },
  { key: "yenching", logo: "2026/11/Harvard-Yenching-Library-logo-300x300.png" },
]

const PANELS = [
  { key: "programs", href: "https://www.bdrc.io/programs/" },
  { key: "people", href: "https://www.bdrc.io/people/" },
]

const CTA_CLASS =
  "inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.14em] text-brand no-underline transition-all duration-300 hover:gap-3 hover:text-brand-hover"

export default function Organization() {
  const { t } = useTranslation()
  return (
    <section id="organization" className="px-10 py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-11 border-b border-[rgba(139,30,43,0.18)] pb-6">
          <span className="mb-[10px] block text-[12px] font-bold uppercase tracking-[0.2em] text-brand">
            {t("organization.eyebrow")}
          </span>
          <h2 className="m-0 font-serif text-[42px] font-normal leading-[1.1] text-ink-soft">
            {t("organization.title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr_1.3fr]">
          {PANELS.map((panel) => (
            <div key={panel.key} className="flex flex-col">
              <h3 className="m-0 mb-4 font-serif text-[28px] font-normal text-ink-soft">
                {t(`organization.${panel.key}.title`)}
              </h3>
              <p className="m-0 mb-6 text-pretty text-[16px] leading-[1.7] text-[#5C4A42]">
                {t(`organization.${panel.key}.body`)}
              </p>
              <a {...linkProps(panel.href)} className={`mt-auto ${CTA_CLASS}`}>
                {t(`organization.${panel.key}.cta`)} →
              </a>
            </div>
          ))}

          <div className="flex flex-col">
            <h3 className="m-0 mb-4 font-serif text-[28px] font-normal text-ink-soft">
              {t("organization.partners.title")}
            </h3>
            <div className="mb-6 grid grid-cols-3 gap-4">
              {PARTNERS.map((p) => (
                <a
                  key={p.key}
                  {...linkProps("https://www.bdrc.io/partners/")}
                  className="flex flex-col items-center gap-3 rounded-[3px] border border-[rgba(42,18,8,0.08)] bg-[#FFFEFA] p-4 text-center no-underline transition-colors hover:border-gold"
                >
                  <img
                    src={WP + p.logo}
                    alt=""
                    loading="lazy"
                    className="h-[72px] w-[72px] object-contain"
                  />
                  <span className="text-[13px] font-semibold leading-[1.35] text-ink-soft">
                    {t(`organization.partners.names.${p.key}`)}
                  </span>
                </a>
              ))}
            </div>
            <a {...linkProps("https://www.bdrc.io/partners/")} className={`mt-auto ${CTA_CLASS}`}>
              {t("organization.partners.cta")} →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
