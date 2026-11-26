import i18n from "../i18n/config"
import { serifFontParam } from "./serifFont"

// bdrc.io accepts a ?lang query param. English is the default (no param).
const LANG_PARAM: Record<string, string> = {
  bo: "bo",
  zh: "zh-hans",
}

// Any bdrc.io host (www, khmer-manuscripts, …).
const BDRC_HOST = /(^|\/\/|\.)bdrc\.io/i
// The WordPress site only: it is the one serving the "living" header skin.
const WORDPRESS_HOST = /^https?:\/\/(www\.)?bdrc\.io(\/|$|\?|#)/i

/** Append query params to a URL, keeping any existing query and #fragment. */
function withParams(href: string, params: Record<string, string>): string {
  const entries = Object.entries(params)
  if (entries.length === 0) return href
  const hashIdx = href.indexOf("#")
  const base = hashIdx >= 0 ? href.slice(0, hashIdx) : href
  const hash = hashIdx >= 0 ? href.slice(hashIdx) : ""
  const query = entries.map(([k, v]) => `${k}=${v}`).join("&")
  return `${base}${base.includes("?") ? "&" : "?"}${query}${hash}`
}

/**
 * Forward this page's ?font= to same-origin links. BUDA shares this origin (see
 * README) and reads the same param, so a link followed with ?font=prata keeps
 * the same heading font on the other side instead of falling back to Literata.
 * No-op when the page was loaded without the param, i.e. in production.
 */
function withFont(href: string): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return href // absolute URL or mailto:
  const font = serifFontParam()
  return font ? withParams(href, { font: encodeURIComponent(font) }) : href
}

/** The active language on bdrc.io links, this page's ?font= on same-origin ones. */
export function withLang(href: string): string {
  if (!BDRC_HOST.test(href)) return withFont(href)
  const param = LANG_PARAM[i18n.language]
  return param ? withParams(href, { lang: param }) : href
}

/**
 * Decorate an outgoing link: the active language on any bdrc.io host, plus
 * living=true on the WordPress site so its header picks up this page's palette
 * (the flag is stored in a session cookie there, so it survives navigation).
 */
export function withSiteParams(href: string, untranslatedIn: string[] = []): string {
  const params: Record<string, string> = {}
  // `untranslatedIn`: the languages bdrc.io has no version of this page in. There
  // the link goes without ?lang, to the English page, instead of to a 404.
  if (BDRC_HOST.test(href) && !untranslatedIn.includes(i18n.language)) {
    const lang = LANG_PARAM[i18n.language]
    if (lang) params.lang = lang
  }
  if (WORDPRESS_HOST.test(href)) params.living = "true"
  return withParams(href, params)
}

/**
 * Anchor props for a destination. External http(s) links open in a new tab with
 * a safe rel, and get the site params appended. Everything else — this page's
 * routes, the library app's paths (/show/…, /osearch/…, /tradition/…, /buda),
 * mailto: — stays in the same tab.
 *
 * The library app used to be linked as https://library.bdrc.io/…; it now shares
 * this site's origin (see README), so those links are plain paths and no longer
 * carry the ?lang param.
 */
export function linkProps(href: string) {
  if (/^https?:/i.test(href)) {
    return { href: withSiteParams(href), target: "_blank", rel: "noopener noreferrer" } as const
  }
  return { href: withFont(href) } as const
}
