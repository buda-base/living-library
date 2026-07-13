import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import { linkProps } from "../lib/links"

const FACETS = [
  {
    icon: "temple_buddhist",
    key: "tradition",
    href: "https://library.bdrc.io/osearch/search?associatedTradition%5B0%5D=TraditionGeluk",
  },
  {
    icon: "library_books",
    key: "collection",
    href: "https://library.bdrc.io/osearch/search?inCollection%5B0%5D=PR1PL480",
  },
  { icon: "group", key: "people", href: "https://library.bdrc.io/osearch/search?type%5B0%5D=Person" },
  { icon: "location_on", key: "place", href: "https://library.bdrc.io/osearch/search?type%5B0%5D=Place" },
  { icon: "topic", key: "topic", href: "https://library.bdrc.io/osearch/search?type%5B0%5D=Topic" },
  {
    icon: "category",
    key: "format",
    href: "https://library.bdrc.io/osearch/search?printMethod%5B0%5D=PrintMethod_Manuscript",
  },
]

export default function Access() {
  const { t } = useTranslation()
  return (
    <section
      id="browse"
      className="border-y border-[rgba(42,18,8,0.1)] bg-[#F4EBDC] px-10 py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mx-auto mb-12 max-w-[760px] text-center">
          <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.2em] text-brand">
            {t("access.eyebrow")}
          </span>
          <h2 className="m-0 mb-[14px] font-serif text-[42px] font-normal leading-[1.1] text-ink-soft">
            {t("access.title")}
          </h2>
          <p className="m-0 text-[16.5px] leading-[1.6] text-[#7D6350]">
            {t("access.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {FACETS.map((facet) => (
            <a
              key={facet.key}
              {...linkProps(facet.href)}
              className="flex flex-col items-center justify-center gap-4 rounded-[2px] border border-[rgba(42,18,8,0.08)] bg-[#FFFEFA] px-4 py-9 no-underline transition-all duration-[350ms] hover:-translate-y-[3px] hover:border-gold hover:shadow-[0_16px_36px_rgba(42,18,8,0.1)]"
            >
              <Icon name={facet.icon} className="text-brand" style={{ fontSize: 44 }} />
              <span className="text-[12.5px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                {t(`access.facets.${facet.key}`)}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
