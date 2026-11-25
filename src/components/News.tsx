import { useRef } from "react"
import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import { useWordPressPosts, type WPPost } from "../hooks/useWordPressPosts"
import { dateLocale } from "../lib/dateLocale"
import { linkProps } from "../lib/links"

const NEWS_PAGE = "https://www.bdrc.io/news/"

// One carousel for news and technology. The technology posts are bdrc.io's
// BUDA category (41); they had a section of their own ("Technology opening the
// archive") and are now cards among the news, tagged "Technology". The archive
// stories (category 12) stay out: they have their section, Highlights.
const BUDA_CAT = 41
const HIGHLIGHTS_CAT = 12
// The latest posts of any kind, plus enough technology ones that the carousel
// always holds some, however long ago the last one was.
const LATEST = 6
const TECH = 3

const ARROW =
  "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[rgba(229,168,50,0.4)] bg-transparent text-gold transition-colors duration-300 hover:bg-gold hover:text-maroon"

function Card({ post }: { post: WPPost }) {
  const { i18n } = useTranslation()
  const date = new Date(post.date).toLocaleDateString(dateLocale(i18n.language), {
    year: "numeric",
    month: "long",
  })
  return (
    <a
      {...linkProps(post.link)}
      className="group flex h-full flex-col overflow-hidden rounded-[3px] border border-[rgba(229,168,50,0.3)] bg-[rgba(251,244,232,0.06)] no-underline backdrop-blur-[6px] transition-all duration-[450ms] ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-1 hover:border-gold hover:bg-[rgba(251,244,232,0.1)]"
    >
      <span className="relative block h-[220px] overflow-hidden">
        {post.image ? (
          <img
            src={post.image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[450ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]"
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center bg-black/20 text-gold/40">
            <Icon name="article" style={{ fontSize: 48 }} />
          </span>
        )}
      </span>
      <span className="flex flex-1 flex-col p-7">
        <span className="mb-[14px] flex items-center gap-3">
          {post.category && (
            <span className="rounded-full bg-[rgba(229,168,50,0.15)] px-[11px] py-[5px] text-[10.5px] font-bold uppercase tracking-[0.16em] text-gold">
              {post.category}
            </span>
          )}
          <span className="text-[12.5px] uppercase tracking-[0.16em] text-[rgba(251,244,232,0.55)]">
            {date}
          </span>
        </span>
        <span className="mb-3 block font-serif text-[24px] leading-[1.25] text-cream">
          {post.title}
        </span>
        <span className="block text-[15px] leading-[1.65] text-[rgba(251,244,232,0.75)]">
          {post.excerpt}
        </span>
      </span>
    </a>
  )
}

function Skeleton() {
  return (
    <div className="flex h-full animate-pulse flex-col overflow-hidden rounded-[3px] border border-[rgba(229,168,50,0.2)] bg-[rgba(251,244,232,0.05)]">
      <div className="h-[220px] w-full bg-[rgba(251,244,232,0.08)]" />
      <div className="flex flex-col gap-3 p-7">
        <div className="h-4 w-1/3 rounded-full bg-[rgba(251,244,232,0.08)]" />
        <div className="h-6 w-4/5 rounded bg-[rgba(251,244,232,0.1)]" />
        <div className="h-4 w-full rounded bg-[rgba(251,244,232,0.06)]" />
        <div className="h-4 w-2/3 rounded bg-[rgba(251,244,232,0.06)]" />
      </div>
    </div>
  )
}

export default function News() {
  const { t } = useTranslation()
  const latest = useWordPressPosts({ count: LATEST, categoriesExclude: [HIGHLIGHTS_CAT] })
  const tech = useWordPressPosts({
    count: TECH,
    categories: [BUDA_CAT],
    categoriesExclude: [HIGHLIGHTS_CAT],
  })

  // Both lists as one, newest first; a post in both is shown once.
  const seen = new Set<number>()
  const posts = [...latest.posts, ...tech.posts]
    .filter((p) => !seen.has(p.id) && seen.add(p.id))
    .sort((a, b) => b.date.localeCompare(a.date))
  const loading = latest.status === "loading" || tech.status === "loading"
  const failed = !loading && posts.length === 0

  const trackRef = useRef<HTMLDivElement>(null)
  // One card per click, to a card's own position rather than "a card's width
  // further": a click made while the track is still gliding lands on a card
  // all the same.
  function scrollBy(dir: 1 | -1) {
    const track = trackRef.current
    if (!track) return
    const cards = Array.from(track.children) as HTMLElement[]
    if (cards.length === 0) return
    const origin = cards[0].offsetLeft
    const at = track.scrollLeft
    // the card nearest the left edge now
    let current = 0
    cards.forEach((c, i) => {
      if (Math.abs(c.offsetLeft - origin - at) < Math.abs(cards[current].offsetLeft - origin - at)) current = i
    })
    const target = cards[Math.max(0, Math.min(cards.length - 1, current + dir))]
    track.scrollTo({ left: target.offsetLeft - origin, behavior: "smooth" })
  }

  return (
    <section id="news" className="bg-maroon px-10 py-24 text-cream">
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="mb-11 flex flex-wrap items-end justify-between gap-6 border-b border-[rgba(229,168,50,0.25)] pb-[22px]">
          <div>
            <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.2em] text-gold">
              {t("news.eyebrow")}
            </span>
            <h2 className="m-0 mb-[14px] font-serif text-[42px] font-normal leading-[1.1] text-cream">
              {t("news.title")}
            </h2>
            <p className="m-0 max-w-[640px] text-[16.5px] leading-[1.6] text-[rgba(251,244,232,0.75)]">
              {t("news.subtitle")}
            </p>
          </div>
          <div className="flex flex-shrink-0 items-center gap-6">
            <a
              {...linkProps(NEWS_PAGE)}
              className="whitespace-nowrap border-b-2 border-transparent pb-1 text-[12.5px] font-bold uppercase tracking-[0.16em] text-gold no-underline transition-colors duration-300 hover:border-gold"
            >
              {t("news.allNews")}
            </a>
            <div className="flex gap-[10px]">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                aria-label={t("carousel.prev")}
                className={ARROW}
              >
                <Icon name="arrow_back" style={{ fontSize: 20 }} />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                aria-label={t("carousel.next")}
                className={ARROW}
              >
                <Icon name="arrow_forward" style={{ fontSize: 20 }} />
              </button>
            </div>
          </div>
        </div>

        {/* Track: three cards on screen from lg, two from md, one and a peek of
            the next on a phone. Swipes, scrolls and follows the arrows. */}
        {failed ? (
          <p className="text-[15px] text-[rgba(251,244,232,0.7)]">
            {t("news.error")}{" "}
            <a {...linkProps(NEWS_PAGE)} className="text-gold underline">
              {t("news.errorLink")}
            </a>
            .
          </p>
        ) : (
          <div
            ref={trackRef}
            role="region"
            aria-label={t("news.title")}
            className="flex snap-x snap-mandatory gap-8 overflow-x-auto px-1 pb-3 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {(loading ? [0, 1, 2] : posts).map((item) => (
              <div
                key={typeof item === "number" ? item : item.id}
                className="flex-[0_0_85%] snap-start md:flex-[0_0_calc((100%-32px)/2)] lg:flex-[0_0_calc((100%-64px)/3)]"
              >
                {typeof item === "number" ? <Skeleton /> : <Card post={item} />}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
