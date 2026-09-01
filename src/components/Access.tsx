import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import { linkProps } from "../lib/links"

/*
 * Person and Tradition carry the Living Library's own line-art marks, drawn in
 * the "Icon Set" design canvas. Topic keeps BUDA's datatype mark, copied locally
 * with its white liseré strokes stripped (see the note in the file — as a mask
 * they thickened the ring instead of cutting it). Place still reads BUDA's own
 * copy: /icons is BUDA's namespace, served through the dev proxy and merged in
 * production (see vite.config.ts), so that path resolves on both sides.
 *
 * All four are drawn as masks rather than <img>: the sources are either
 * multi-tone dark (BUDA's) or currentColor-based (ours), neither of which would
 * land on the maroon of the remaining glyphs. A mask keeps the shape and takes
 * the card's own colour.
 *
 * Collection and format have no line-art equivalent yet and stay on Material
 * Symbols, dialled down to wght 300 so their stroke sits closer to the line art
 * (the default 400 read heavier than every other card).
 */
type Facet = { key: string; href: string; icon?: string; mask?: string }

const FACETS: Facet[] = [
  {
    mask: "/assets/icons/tradition.svg",
    key: "tradition",
    href: "/osearch/search?associatedTradition%5B0%5D=TraditionGeluk",
  },
  {
    icon: "library_books",
    key: "collection",
    href: "/osearch/search?inCollection%5B0%5D=PR1PL480",
  },
  { mask: "/assets/icons/person.svg", key: "people", href: "/osearch/search?type%5B0%5D=Person" },
  { mask: "/icons/search/place.svg", key: "place", href: "/osearch/search?type%5B0%5D=Place" },
  { mask: "/assets/icons/topic.svg", key: "topic", href: "/osearch/search?type%5B0%5D=Topic" },
  {
    icon: "category",
    key: "format",
    href: "/osearch/search?printMethod%5B0%5D=PrintMethod_Manuscript",
  },
]

const MASK_STYLE = {
  width: 44,
  height: 44,
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
  maskPosition: "center",
  WebkitMaskPosition: "center",
  maskSize: "contain",
  WebkitMaskSize: "contain",
} as const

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
              {facet.mask ? (
                <span
                  aria-hidden
                  className="block bg-brand"
                  style={{
                    ...MASK_STYLE,
                    maskImage: `url(${facet.mask})`,
                    WebkitMaskImage: `url(${facet.mask})`,
                  }}
                />
              ) : (
                <Icon
                  name={facet.icon!}
                  className="text-brand"
                  style={{ fontSize: 44, fontVariationSettings: "'opsz' 48, 'wght' 300" }}
                />
              )}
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
