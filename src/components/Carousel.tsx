import { useRef } from "react"
import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import { linkProps } from "../lib/links"

const VIEW_ALL = "/buda"

const CARDS = [
  {
    key: "digitalDharma",
    icon: "menu_book",
    image: "/assets/lib-digital-dharma.webp",
    alt: "Gene Smith, founder of BDRC",
    // his library's exhibition, which links his biography on bdrc.io
    href: "/exhibition/gene-smith",
  },
  {
    key: "recentAcquisitions",
    icon: "new_releases",
    image: "/assets/hero.jpg",
    alt: "Newly digitized Buddhist manuscript",
    href: "/buda#recent-acquisitions",
  },
  // Reading room off until it exists — re-enable with the /reading page.
  // {
  //   key: "reading",
  //   icon: "local_library",
  //   image: "/assets/lib-reading.jpg",
  //   alt: "Illuminated manuscript miniature",
  //   href: "/reading",
  // },
  {
    key: "buda",
    icon: "explore",
    image: "/assets/lib-buda.jpg",
    alt: "Tibetan manuscript leaf",
    href: "/buda",
  },
  {
    key: "ocr",
    icon: "smart_toy",
    image: "/assets/lib-ocr.jpg",
    alt: "Woodblock-printed mandala",
    // BDRC's OCR service: upload scans, get the text back, fast and in bulk
    href: "https://ocr.bdrc.io/uploads",
  },
  // The "Mobile App" card had nowhere to go (href "#", testers' feedback): removed
  // until there is an app to point at.
]

const GAP = 32 // matches gap-8
// Four cards, all on screen at once from lg up: the arrows have nothing to scroll to
// there, so they are off until the band holds more cards than it shows.
const SHOW_ARROWS = false

export default function Carousel() {
  const { t } = useTranslation()
  const trackRef = useRef<HTMLDivElement>(null)

  function scrollBy(dir: 1 | -1) {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector("a")
    const step = card ? card.getBoundingClientRect().width + GAP : track.clientWidth
    track.scrollBy({ left: dir * step, behavior: "smooth" })
  }

  return (
    <section id="living-library" className="px-10 pb-[88px] pt-24">
      <div className="mx-auto max-w-[1440px]">
      {/* Header */}
      <div className="mb-11 flex flex-wrap items-end justify-between gap-6 border-b border-[rgba(139,30,43,0.18)] pb-[22px]">
        <div>
          <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.2em] text-brand">
            {t("carousel.eyebrow")}
          </span>
          <h2 className="m-0 mb-[14px] font-serif text-[42px] font-normal leading-[1.1] text-ink-soft">
            {t("carousel.title")}
          </h2>
          <p className="m-0 max-w-[640px] text-[16.5px] leading-[1.6] text-[#7D6350]">
            {t("carousel.subtitle")}
          </p>
        </div>
        <div className="flex flex-shrink-0 items-center gap-6">
          <a
            {...linkProps(VIEW_ALL)}
            className="whitespace-nowrap border-b-2 border-transparent pb-1 text-[12.5px] font-bold uppercase tracking-[0.16em] text-brand no-underline transition-colors duration-300 hover:border-brand"
          >
            {t("carousel.viewAll")}
          </a>
          {SHOW_ARROWS && (
          <div className="flex gap-[10px]">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label={t("carousel.prev")}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[rgba(139,30,43,0.35)] bg-[#FFFEFA] text-brand transition-all duration-300 hover:bg-brand hover:text-cream"
            >
              <Icon name="arrow_back" style={{ fontSize: 20 }} />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label={t("carousel.next")}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[rgba(139,30,43,0.35)] bg-[#FFFEFA] text-brand transition-all duration-300 hover:bg-brand hover:text-cream"
            >
              <Icon name="arrow_forward" style={{ fontSize: 20 }} />
            </button>
          </div>
          )}
        </div>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        role="region"
        aria-label={t("carousel.title")}
        className="flex snap-x snap-mandatory gap-8 overflow-x-auto px-1 pb-3 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {CARDS.map((card) => (
          <a
            key={card.key}
            {...linkProps(card.href)}
            className="group block flex-[0_0_300px] lg:flex-[0_0_calc((100%-96px)/4)] snap-start border border-[rgba(42,18,8,0.08)] bg-[#FFFEFA] no-underline transition-all duration-[400ms] ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(42,18,8,0.14)]"
          >
            <span className="relative block aspect-square overflow-hidden">
              <img
                src={card.image}
                alt={card.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]"
              />
            </span>
            <span className="block border-t border-[rgba(42,18,8,0.08)] px-6 pb-6 pt-[22px]">
              <span className="mb-1.5 flex items-center gap-2">
                <Icon name={card.icon} className="text-brand" style={{ fontSize: 18 }} />
                <span className="font-serif text-[22px] text-ink-soft">
                  {t(`carousel.cards.${card.key}.title`)}
                </span>
              </span>
              <span className="block text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#7D6350]">
                {t(`carousel.cards.${card.key}.subtitle`)}
              </span>
            </span>
          </a>
        ))}
      </div>
      </div>
    </section>
  )
}
