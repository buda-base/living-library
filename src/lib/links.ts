import i18n from "../i18n/config"

// bdrc.io accepts a ?lang query param. English is the default (no param).
const LANG_PARAM: Record<string, string> = {
  bo: "bo",
  zh: "zh-hans",
}

/** Append the active language to bdrc.io links (leaves others untouched). */
export function withLang(href: string): string {
  if (!/(^|\/\/|\.)bdrc\.io/i.test(href)) return href
  const param = LANG_PARAM[i18n.language]
  if (!param) return href
  // Insert the query param before any #fragment (e.g. "/#samples").
  const hashIdx = href.indexOf("#")
  const base = hashIdx >= 0 ? href.slice(0, hashIdx) : href
  const hash = hashIdx >= 0 ? href.slice(hashIdx) : ""
  const sep = base.includes("?") ? "&" : "?"
  return `${base}${sep}lang=${param}${hash}`
}

/**
 * Anchor props for a destination. External http(s) links open in a new tab with
 * a safe rel, and get the active language appended. Everything else — this
 * page's routes, the library app's paths (/show/…, /osearch/…, /tradition/…,
 * /buda), mailto: — stays in the same tab.
 *
 * The library app used to be linked as https://library.bdrc.io/…; it now shares
 * this site's origin (see README), so those links are plain paths and no longer
 * carry the ?lang param.
 */
export function linkProps(href: string) {
  if (/^https?:/i.test(href)) {
    return { href: withLang(href), target: "_blank", rel: "noopener noreferrer" } as const
  }
  return { href } as const
}
