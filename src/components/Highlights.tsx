import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import { useWordPressPosts, type WPPost } from "../hooks/useWordPressPosts"
import { dateLocale } from "../lib/dateLocale"
import { linkProps } from "../lib/links"

// "Highlights from the archive" category.
const HIGHLIGHTS_CAT = 12
const HIGHLIGHTS_PAGE = "https://www.bdrc.io/category/highlights-from-the-archive/"

function Card({ post }: { post: WPPost }) {
  const { t, i18n } = useTranslation()
  const date = new Date(post.date).toLocaleDateString(dateLocale(i18n.language), {
    year: "numeric",
    month: "long",
  })
  return (
    <a
      {...linkProps(post.link)}
      className="group flex h-full flex-col overflow-hidden rounded-[3px] border border-[rgba(229,168,50,0.3)] bg-[rgba(251,244,232,0.06)] no-underline backdrop-blur-[6px] transition-all duration-[400ms] hover:-translate-y-1 hover:border-gold hover:bg-[rgba(251,244,232,0.1)]"
    >
      <div className="relative h-[200px] overflow-hidden">
        {post.image ? (
          <img
            src={post.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[600ms] group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-black/20 text-gold/40">
            <Icon name="auto_stories" style={{ fontSize: 48 }} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-7">
        <span className="mb-3 text-[12px] uppercase tracking-[0.16em] text-[rgba(251,244,232,0.55)]">
          {date}
        </span>
        <h3 className="m-0 mb-3 font-serif text-[23px] font-normal leading-[1.25] text-cream">
          {post.title}
        </h3>
        <p className="m-0 text-[15px] leading-[1.65] text-[rgba(251,244,232,0.75)]">
          {post.excerpt}
        </p>
        <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-gold transition-all duration-300 group-hover:gap-3">
          {t("highlights.readStory")} <Icon name="arrow_forward" style={{ fontSize: 16 }} />
        </span>
      </div>
    </a>
  )
}

function Skeleton() {
  return (
    <div className="flex h-full animate-pulse flex-col overflow-hidden rounded-[3px] border border-[rgba(229,168,50,0.2)] bg-[rgba(251,244,232,0.05)]">
      <div className="h-[200px] w-full bg-[rgba(251,244,232,0.08)]" />
      <div className="flex flex-col gap-3 p-7">
        <div className="h-4 w-1/3 rounded bg-[rgba(251,244,232,0.08)]" />
        <div className="h-6 w-4/5 rounded bg-[rgba(251,244,232,0.1)]" />
        <div className="h-4 w-full rounded bg-[rgba(251,244,232,0.06)]" />
      </div>
    </div>
  )
}

export default function Highlights() {
  const { t } = useTranslation()
  const { posts, status } = useWordPressPosts({
    count: 3,
    categories: [HIGHLIGHTS_CAT],
  })

  return (
    <section id="highlights" className="bg-maroon px-10 py-24 text-cream">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-11 flex items-end justify-between gap-6 border-b border-[rgba(229,168,50,0.25)] pb-[22px]">
          <div>
            <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.2em] text-gold">
              {t("highlights.eyebrow")}
            </span>
            <h2 className="m-0 mb-[14px] font-serif text-[42px] font-normal leading-[1.1] text-cream">
              {t("highlights.title")}
            </h2>
            <p className="m-0 max-w-[640px] text-[16.5px] leading-[1.6] text-[rgba(251,244,232,0.75)]">
              {t("highlights.subtitle")}
            </p>
          </div>
          <a
            {...linkProps(HIGHLIGHTS_PAGE)}
            className="whitespace-nowrap border-b-2 border-transparent pb-1 text-[12.5px] font-bold uppercase tracking-[0.16em] text-gold no-underline transition-colors duration-300 hover:border-gold"
          >
            {t("highlights.viewAll")}
          </a>
        </div>

        {status === "error" ? (
          <p className="text-[15px] text-[rgba(251,244,232,0.7)]">{t("highlights.error")}</p>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {status === "loading"
              ? [0, 1, 2].map((i) => <Skeleton key={i} />)
              : posts.map((post) => <Card key={post.id} post={post} />)}
          </div>
        )}
      </div>
    </section>
  )
}
