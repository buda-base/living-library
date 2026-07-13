import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import { useWordPressPosts, type WPPost } from "../hooks/useWordPressPosts"
import { dateLocale } from "../lib/dateLocale"
import { linkProps } from "../lib/links"

const NEWS_PAGE = "https://www.bdrc.io/news/"

function Card({ post }: { post: WPPost }) {
  const { i18n } = useTranslation()
  const date = new Date(post.date).toLocaleDateString(dateLocale(i18n.language), {
    year: "numeric",
    month: "long",
  })
  return (
    <a
      {...linkProps(post.link)}
      className="flex flex-col overflow-hidden rounded-[2px] border border-[rgba(42,18,8,0.08)] bg-[#FFFEFA] no-underline transition-[box-shadow,transform] duration-[400ms] hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(42,18,8,0.14)]"
    >
      <span className="relative block h-[220px] overflow-hidden">
        {post.image ? (
          <img
            src={post.image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center bg-brand/5 text-brand/30">
            <Icon name="article" style={{ fontSize: 48 }} />
          </span>
        )}
      </span>
      <span className="block px-7 pb-8 pt-7">
        <span className="mb-[14px] flex items-center gap-3">
          {post.category && (
            <span className="rounded-full bg-[rgba(139,30,43,0.08)] px-[11px] py-[5px] text-[10.5px] font-bold uppercase tracking-[0.16em] text-brand">
              {post.category}
            </span>
          )}
          <span className="text-[12.5px] text-[#9C8475]">{date}</span>
        </span>
        <span className="mb-3 block font-serif text-[24px] leading-[1.2] text-ink-soft">
          {post.title}
        </span>
        <span className="block text-[15px] leading-[1.65] text-[#5C4A42]">
          {post.excerpt}
        </span>
      </span>
    </a>
  )
}

function Skeleton() {
  return (
    <div className="flex animate-pulse flex-col overflow-hidden rounded-[2px] border border-[rgba(42,18,8,0.08)] bg-[#FFFEFA]">
      <div className="h-[220px] w-full bg-[rgba(42,18,8,0.08)]" />
      <div className="flex flex-col gap-3 px-7 pb-8 pt-7">
        <div className="h-4 w-1/3 rounded-full bg-[rgba(42,18,8,0.08)]" />
        <div className="h-6 w-4/5 rounded bg-[rgba(42,18,8,0.1)]" />
        <div className="h-4 w-full rounded bg-[rgba(42,18,8,0.06)]" />
        <div className="h-4 w-2/3 rounded bg-[rgba(42,18,8,0.06)]" />
      </div>
    </div>
  )
}

export default function News() {
  const { t } = useTranslation()
  const { posts, status } = useWordPressPosts({ count: 3 })

  return (
    <section id="news" className="bg-cream-bg px-10 py-24">
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="mb-11 flex items-end justify-between gap-6 border-b border-[rgba(139,30,43,0.18)] pb-[22px]">
          <div>
            <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.2em] text-brand">
              {t("news.eyebrow")}
            </span>
            <h2 className="m-0 mb-[14px] font-serif text-[42px] font-normal leading-[1.1] text-ink-soft">
              {t("news.title")}
            </h2>
            <p className="m-0 max-w-[640px] text-[16.5px] leading-[1.6] text-[#7D6350]">
              {t("news.subtitle")}
            </p>
          </div>
          <a
            {...linkProps(NEWS_PAGE)}
            className="whitespace-nowrap border-b-2 border-transparent pb-1 text-[12.5px] font-bold uppercase tracking-[0.16em] text-brand no-underline transition-colors duration-300 hover:border-brand"
          >
            {t("news.allNews")}
          </a>
        </div>

        {/* Grid */}
        {status === "error" ? (
          <p className="text-[15px] text-[#7D6350]">
            {t("news.error")}{" "}
            <a {...linkProps(NEWS_PAGE)} className="text-brand underline">
              {t("news.errorLink")}
            </a>
            .
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {status === "loading"
              ? [0, 1, 2].map((i) => <Skeleton key={i} />)
              : posts.map((post) => <Card key={post.id} post={post} />)}
          </div>
        )}
      </div>
    </section>
  )
}
