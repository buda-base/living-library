import { useTranslation } from "react-i18next"
import { useWordPressPosts } from "../hooks/useWordPressPosts"
import { linkProps } from "../lib/links"
import { Card, Skeleton } from "./PostCard"

// "Highlights from the archive" (WordPress category 12): the stories bdrc.io's
// home page ran under that title, brought over when this landing became the
// BDRC home. Its "See all" went to the news page, as here.
const HIGHLIGHTS_CAT = 12

export default function Highlights() {
  const { t } = useTranslation()
  const { posts, status } = useWordPressPosts({ count: 4, categories: [HIGHLIGHTS_CAT] })

  return (
    <section id="highlights" className="px-10 py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-11 flex flex-wrap items-end justify-between gap-6 border-b border-[rgba(139,30,43,0.18)] pb-6">
          <div>
            <span className="mb-[10px] block text-[12px] font-bold uppercase tracking-[0.2em] text-brand">
              {t("highlights.eyebrow")}
            </span>
            <h2 className="m-0 mb-[14px] font-serif text-[42px] font-normal leading-[1.1] text-ink-soft">
              {t("highlights.title")}
            </h2>
            <p className="m-0 max-w-[640px] text-[16.5px] leading-[1.6] text-[#7D6350]">
              {t("highlights.subtitle")}
            </p>
          </div>
          <a
            {...linkProps("https://www.bdrc.io/news/")}
            className="text-[12.5px] font-bold uppercase tracking-[0.16em] text-brand no-underline hover:text-brand-hover"
          >
            {t("highlights.viewAll")} →
          </a>
        </div>

        {status === "error" ? (
          <p className="text-[15px] text-[#7D6350]">{t("highlights.error")}</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {status === "loading"
              ? [0, 1, 2, 3].map((i) => <Skeleton key={i} />)
              : posts.map((post) => (
                  <Card key={post.id} post={post} cta={t("highlights.readStory")} />
                ))}
          </div>
        )}
      </div>
    </section>
  )
}
