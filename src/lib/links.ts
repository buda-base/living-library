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

// library.bdrc.io is the main archive app — treated as part of the site (same tab).
function isLibrary(href: string): boolean {
  return /(^|\/\/|\.)library\.bdrc\.io/i.test(href)
}

/**
 * Anchor props for a destination. External http(s) links open in a new tab
 * with a safe rel — except library.bdrc.io, which opens in the same tab.
 * Internal routes and mailto: stay in the same tab. bdrc.io links get the
 * active language appended.
 */
export function linkProps(href: string) {
  if (/^https?:/i.test(href)) {
    const url = withLang(href)
    if (isLibrary(href)) return { href: url } as const
    return { href: url, target: "_blank", rel: "noopener noreferrer" } as const
  }
  return { href } as const
}
