/*
 * The Resources group: the header's ☰ menu and the footer's Resources column
 * list the same links, from here. BUDA is the library under its own name; Tools
 * is this landing's /tools page; the OCR service and Substack are other sites
 * (`external`: a new tab, even from the header, whose links otherwise stay in
 * this one).
 *
 * `label` is an i18n key; `text` a name that is not translated.
 */
export type Resource = { key: string; label?: string; text?: string; href: string; external?: boolean }

export const BUDA: Resource = { key: "buda", text: "BUDA", href: "/buda" }

export const RESOURCES: Resource[] = [
  BUDA,
  { key: "ocr", label: "carousel.cards.ocr.title", href: "https://ocr.bdrc.io/uploads", external: true },
  { key: "tools", label: "nav.tools", href: "/tools" },
  // BDRC's Substack, under its own name (a title, so not translated).
  { key: "substack", text: "Digital Dharma", href: "https://bdrc.substack.com/", external: true },
]
