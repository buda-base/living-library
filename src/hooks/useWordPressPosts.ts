import { useEffect, useState } from "react"

const WP_BASE = "https://www.bdrc.io/wp-json/wp/v2"

/** WordPress category names we relabel for display. */
const CATEGORY_LABELS: Record<string, string> = {
  Uncategorized: "News",
  // bdrc.io files its technology posts under "BUDA"
  BUDA: "Technology",
}

export type WPPost = {
  id: number
  link: string
  date: string
  title: string
  excerpt: string
  image: string | null
  category: string | null
}

type RawPost = {
  id: number
  link: string
  date: string
  title: { rendered: string }
  excerpt: { rendered: string }
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url?: string; alt_text?: string }>
    "wp:term"?: Array<Array<{ taxonomy: string; name: string }>>
  }
}

export type WPQuery = {
  /** Number of posts to fetch. */
  count?: number
  /** Only posts in these category IDs. */
  categories?: number[]
  /** Exclude posts in these category IDs. */
  categoriesExclude?: number[]
}

/** Decode HTML entities and strip tags from a WP `rendered` string. */
function clean(html: string): string {
  const el = document.createElement("div")
  el.innerHTML = html
  return (el.textContent ?? "").trim()
}

function labelFor(name: string | null): string | null {
  if (!name) return null
  return CATEGORY_LABELS[name] ?? name
}

function normalize(p: RawPost): WPPost {
  const media = p._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? null
  const terms = p._embedded?.["wp:term"]?.flat() ?? []
  const category = terms.find((t) => t.taxonomy === "category")?.name ?? null
  return {
    id: p.id,
    link: p.link,
    date: p.date,
    title: clean(p.title.rendered),
    excerpt: clean(p.excerpt.rendered),
    image: media,
    category: labelFor(category),
  }
}

export function useWordPressPosts(query: WPQuery = {}) {
  const { count = 3, categories, categoriesExclude } = query
  const [posts, setPosts] = useState<WPPost[]>([])
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")

  // Serialize array deps so the effect re-runs only on real changes.
  const catKey = categories?.join(",") ?? ""
  const exclKey = categoriesExclude?.join(",") ?? ""

  useEffect(() => {
    const controller = new AbortController()
    setStatus("loading")

    const params = new URLSearchParams({ per_page: String(count), _embed: "1" })
    if (catKey) params.set("categories", catKey)
    if (exclKey) params.set("categories_exclude", exclKey)

    fetch(`${WP_BASE}/posts?${params.toString()}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`WP ${res.status}`)
        return res.json() as Promise<RawPost[]>
      })
      .then((data) => {
        setPosts(data.map(normalize))
        setStatus("ready")
      })
      .catch((err) => {
        if (err.name === "AbortError") return
        setStatus("error")
      })

    return () => controller.abort()
  }, [count, catKey, exclKey])

  return { posts, status }
}
