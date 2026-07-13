import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import { useWordPressPosts, type WPPost } from "../hooks/useWordPressPosts"
import { linkProps } from "../lib/links"

// BUDA (41) posts, excluding "Highlights from the archive" (12).
const BUDA_CAT = 41
const HIGHLIGHTS_CAT = 12

function Card({ post }: { post: WPPost }) {
  const { t } = useTranslation()
  return (
    <a
      {...linkProps(post.link)}
      className="group flex h-full flex-col overflow-hidden rounded-[4px] border border-[rgba(42,18,8,0.08)] bg-[rgba(255,253,248,0.45)] no-underline transition-all duration-[400ms] ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-1 hover:border-gold hover:bg-[rgba(255,253,248,0.95)] hover:shadow-[0_22px_50px_rgba(42,18,8,0.14)]"
    >
      <div className="relative h-[180px] overflow-hidden">
        {post.image ? (
          <img
            src={post.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-brand/5 text-brand/30">
            <Icon name="terminal" style={{ fontSize: 44 }} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col border-t border-[rgba(42,18,8,0.08)] px-5 pb-7 pt-6">
        <h3 className="m-0 mb-[10px] font-serif text-[22px] font-normal leading-[1.2] text-ink-soft">
          {post.title}
        </h3>
        <p className="m-0 mb-5 text-[14.5px] leading-[1.6] text-[#5C4A42]">{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-brand transition-all duration-300 group-hover:gap-3">
          {t("technology.readMore")} <Icon name="arrow_forward" style={{ fontSize: 16 }} />
        </span>
      </div>
    </a>
  )
}

function Skeleton() {
  return (
    <div className="flex h-full animate-pulse flex-col overflow-hidden rounded-[4px] border border-[rgba(42,18,8,0.08)] bg-[rgba(255,253,248,0.45)]">
      <div className="h-[180px] w-full bg-[rgba(42,18,8,0.08)]" />
      <div className="flex flex-col gap-3 border-t border-[rgba(42,18,8,0.08)] px-5 pb-7 pt-6">
        <div className="h-6 w-3/4 rounded bg-[rgba(42,18,8,0.1)]" />
        <div className="h-4 w-full rounded bg-[rgba(42,18,8,0.06)]" />
        <div className="h-4 w-2/3 rounded bg-[rgba(42,18,8,0.06)]" />
      </div>
    </div>
  )
}

export default function Technology() {
  const { t } = useTranslation()
  const { posts, status } = useWordPressPosts({
    count: 4,
    categories: [BUDA_CAT],
    categoriesExclude: [HIGHLIGHTS_CAT],
  })

  return (
    <section id="technology" className="bg-cream-bg px-10 py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-11 border-b border-[rgba(139,30,43,0.18)] pb-6">
          <span className="mb-[10px] block text-[12px] font-bold uppercase tracking-[0.2em] text-brand">
            {t("technology.eyebrow")}
          </span>
          <h2 className="m-0 mb-[14px] font-serif text-[42px] font-normal leading-[1.1] text-ink-soft">
            {t("technology.title")}
          </h2>
          <p className="m-0 max-w-[640px] text-[16.5px] leading-[1.6] text-[#7D6350]">
            {t("technology.subtitle")}
          </p>
        </div>

        {status === "error" ? (
          <p className="text-[15px] text-[#7D6350]">{t("technology.error")}</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {status === "loading"
              ? [0, 1, 2, 3].map((i) => <Skeleton key={i} />)
              : posts.map((post) => <Card key={post.id} post={post} />)}
          </div>
        )}
      </div>
    </section>
  )
}
