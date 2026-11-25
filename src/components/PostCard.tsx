import Icon from "./Icon"
import { type WPPost } from "../hooks/useWordPressPosts"
import { linkProps } from "../lib/links"

// The light card of the archive stories (Highlights). It was the Technology
// section's card until that section joined News, which draws its own.
export function Card({ post, cta }: { post: WPPost; cta: string }) {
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
          {cta} <Icon name="arrow_forward" style={{ fontSize: 16 }} />
        </span>
      </div>
    </a>
  )
}

export function Skeleton() {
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
