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
  const sep = href.includes("?") ? "&" : "?"
  return `${href}${sep}lang=${param}`
}

/**
 * Anchor props for a destination. External http(s) links open in a new tab
 * with a safe rel; internal routes and mailto: stay in the same tab.
 * bdrc.io links get the active language appended.
 */
export function linkProps(href: string) {
  if (/^https?:/i.test(href)) {
    return { href: withLang(href), target: "_blank", rel: "noopener noreferrer" } as const
  }
  return { href } as const
}
