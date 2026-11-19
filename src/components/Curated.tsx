import { useTranslation } from "react-i18next"
import AppLink from "./AppLink"
import { collectionPage } from "../lib/collectionPage"

const FEATURE = {
  href: "/buda",
  image: "/assets/support-bg.jpg",
  alt: "Red lacquered library shelves holding Tibetan texts",
  titleKey: "curated.featureTitle",
  subtitleKey: "curated.featureSubtitle",
}

const SIDE = [
  {
    // was associated/WA0BC001 — the Kangyur alone, under a label that promises the
    // whole canon. The orientation page carries both halves, Kangyur and Tengyur.
    href: "/getting-started/tibetan-canon",
    image: "/assets/mission-bg.jpg",
    alt: "Gold Tibetan script on black ground",
    titleKey: "curated.tibetanCanon",
  },
  {
    // the Khmer exhibition, not the bare list (see lib/collectionPage)
    href: collectionPage("PR1KDPP00"),
    image: "/assets/khmer.jpg",
    alt: "Wall of Thai Khoen manuscript bundles",
    titleKey: "curated.khmer",
  },
]

export default function Curated() {
  const { t } = useTranslation()
  return (
    <section id="discover" className="px-10 pb-20 pt-24">
      <div className="mx-auto max-w-[1440px]">
      <div className="mb-11 border-b border-[rgba(139,30,43,0.18)] pb-[22px]">
        <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.2em] text-brand">
          {t("curated.eyebrow")}
        </span>
        <h2 className="m-0 mb-[14px] font-serif text-[42px] font-normal leading-[1.1] text-ink-soft">
          {t("curated.title")}
        </h2>
        <p className="m-0 max-w-[680px] text-[16.5px] leading-[1.6] text-[#7D6350]">
          {t("curated.subtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[2fr_1fr]">
        {/* Feature card */}
        <AppLink href={FEATURE.href} className="group flex h-full flex-col no-underline">
          <span className="relative block min-h-[480px] flex-1 overflow-hidden border border-[rgba(42,18,8,0.08)] bg-[#F4EBDC]">
            <img
              src={FEATURE.image}
              alt={FEATURE.alt}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
            />
          </span>
          <span className="block h-20 px-0.5 pt-5">
            <span className="mb-1 block font-serif text-[26px] text-ink-soft">
              {t(FEATURE.titleKey)}
            </span>
            <span className="block text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7D6350]">
              {t(FEATURE.subtitleKey)}
            </span>
          </span>
        </AppLink>

        {/* Side stack */}
        <div className="flex flex-col gap-8">
          {SIDE.map((item) => (
            <AppLink
              key={item.titleKey}
              href={item.href}
              className="group flex flex-col no-underline"
            >
              <span className="relative block h-[232px] overflow-hidden border border-[rgba(42,18,8,0.08)] bg-[#F4EBDC]">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.05]"
                />
              </span>
              <span className="block h-20 px-0.5 pt-5">
                <span className="block font-serif text-[22px] text-ink-soft">{t(item.titleKey)}</span>
              </span>
            </AppLink>
          ))}
        </div>
      </div>
      </div>
    </section>
  )
}
