import { useRef } from "react"
import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import { scrollToCard } from "../lib/scrollToCard"

// The photo history from bdrc.io's home page ("Preserving Buddhist Literature
// for the World: some Highlights"), cut to twelve. Left out: the photos whose
// captions had gone stale (the "BDRC office" ones: BDRC has been remote since
// 2025; the 2015 Board) and the scan of the Economist obituary.
//
// The images are still served by bdrc.io's WordPress. Copy them into
// /public/assets/history/ before that media library is retired.
const WP = "https://www.bdrc.io/wp-content/uploads/2024/08/"

const PHOTOS: { file: string; key: string }[] = [
  { file: "Gene-Smith-tutoring-Sakya-family-in-Seattle-scaled.jpg", key: "seattle" },
  { file: "Gene-Smith-with-his-collection-of-Tibetan-Buddhist-texts.jpg", key: "collection" },
  { file: "3_TBRC-Demo-at-Songtsen-Library-1-scaled.jpg", key: "songtsen" },
  { file: "Gene-Smith-with-Ven.-Matthieu-Ricard-scaled.jpg", key: "shechen" },
  { file: "2_Gene-presents-hard-drive-of-texts-to-Chokyi-Nyima-Rinpoche-scaled.jpg", key: "hardDrive" },
  { file: "In-the-early-days-TBRC-created-CDS-of-digitized-Buddhist-texts.jpg", key: "cds" },
  { file: "11_discovering-texts-in-the-field-scaled.jpg", key: "field" },
  { file: "9_Scanning-texts-at-Mentsekhang-Library-India.jpg", key: "mentsekhang" },
  { file: "10_Scanning-Khmer-texts-in-Cambodia-scaled.jpg", key: "khmer" },
  { file: "12_Digitizing-Fragile-Palm-Leaves-texts-from-Burma-scaled.jpg", key: "fpl" },
  { file: "7_Organizing-Library-at-Shugseb-Nunnery.jpg", key: "shugseb" },
  { file: "25_BDRC-wins-the-Aming-Tu-Prize_March-2024-scaled.jpg", key: "amingTu" },
]

export default function History() {
  const { t } = useTranslation()
  const trackRef = useRef<HTMLDivElement>(null)

  return (
    <section id="history" className="border-y border-[rgba(42,18,8,0.1)] bg-[#F4EBDC] px-10 py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-11 flex flex-wrap items-end justify-between gap-6 border-b border-[rgba(139,30,43,0.18)] pb-6">
          <div>
            <span className="mb-[10px] block text-[12px] font-bold uppercase tracking-[0.2em] text-brand">
              {t("history.eyebrow")}
            </span>
            <h2 className="m-0 mb-[14px] font-serif text-[42px] font-normal leading-[1.1] text-ink-soft">
              {t("history.title")}
            </h2>
            <p className="m-0 max-w-[640px] text-[16.5px] leading-[1.6] text-[#7D6350]">
              {t("history.subtitle")}
            </p>
          </div>
          <div className="flex gap-2">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => scrollToCard(trackRef.current, dir)}
                aria-label={t(dir < 0 ? "history.prev" : "history.next")}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[rgba(139,30,43,0.3)] bg-transparent text-brand transition-colors hover:bg-brand hover:text-cream"
              >
                <Icon name={dir < 0 ? "chevron_left" : "chevron_right"} style={{ fontSize: 22 }} />
              </button>
            ))}
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:thin] lg:snap-none"
        >
          {PHOTOS.map((photo) => (
            <figure
              key={photo.key}
              className="m-0 w-[300px] flex-shrink-0 snap-start sm:w-[380px]"
            >
              <div className="h-[240px] overflow-hidden rounded-[3px] bg-[rgba(42,18,8,0.06)] sm:h-[280px]">
                <img
                  src={WP + photo.file}
                  alt={t(`history.photos.${photo.key}`)}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-pretty text-[14px] leading-[1.55] text-[#5C4A42]">
                {t(`history.photos.${photo.key}`)}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
