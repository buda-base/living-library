import i18n from "i18next"
import { initReactI18next } from "react-i18next"

import en from "./locales/en.json"
import bo from "./locales/bo.json"
import zh from "./locales/zh.json"

export const LANGUAGES = ["en", "bo", "zh"] as const
export type Language = (typeof LANGUAGES)[number]

/*
 * The language is shared with BUDA, which runs on the same origin: both read and
 * write localStorage "uilang". bdrc.io hands its language over in the URL
 * (?uilang=, or WPML's own ?lang=), and the language menu of either app is seen by
 * the other on the next page. "bdrc-lang" is this app's former key, read once so a
 * choice made before the change is kept.
 *
 * BUDA has languages this page does not (km, fr): a "uilang" set to one of them
 * shows this page in English, and is left as it is for BUDA.
 */
const STORAGE_KEY = "uilang"
const LEGACY_KEY = "bdrc-lang"

/** bdrc.io's WPML codes to ours. */
const ALIASES: Record<string, string> = { "zh-hans": "zh", "zh-cn": "zh" }

function asLanguage(value: string | null | undefined): Language | undefined {
  if (!value) return undefined
  const code = ALIASES[value.toLowerCase()] ?? value.toLowerCase()
  return (LANGUAGES as readonly string[]).includes(code) ? (code as Language) : undefined
}

function storage(): Storage | undefined {
  try {
    return typeof localStorage === "undefined" ? undefined : localStorage
  } catch {
    return undefined
  }
}

/** Where the language comes from, and whether that source should be saved. */
function initialLanguage(): { lng: Language; save: boolean } {
  const params = typeof location === "undefined" ? undefined : new URLSearchParams(location.search)
  const fromUrl = asLanguage(params?.get("uilang")) ?? asLanguage(params?.get("lang"))
  if (fromUrl) return { lng: fromUrl, save: true }

  const shared = storage()?.getItem(STORAGE_KEY)
  if (shared) return { lng: asLanguage(shared) ?? "en", save: false }

  const legacy = asLanguage(storage()?.getItem(LEGACY_KEY))
  if (legacy) return { lng: legacy, save: true }

  return { lng: "en", save: false }
}

const initial = initialLanguage()

/*
 * Namespaces other than the default one (the long-form pages) live in
 * locales/<namespace>/<lang>.json and are fetched on demand, so the landing
 * page does not carry them. A language without its file yet falls back to
 * English, key by key.
 */
const lazyBundles = import.meta.glob<{ default: Record<string, unknown> }>(
  "./locales/*/*.json",
)

i18n
  .use({
    type: "backend",
    read(lng: string, ns: string, callback: (err: unknown, data?: Record<string, unknown>) => void) {
      const load = lazyBundles[`./locales/${ns}/${lng}.json`]
      if (!load) return callback(null, {})
      load().then((m) => callback(null, m.default), (err) => callback(err))
    },
  })
  .use(initReactI18next)
  .init({
    partialBundledLanguages: true,
    resources: {
      en: { translation: en },
      bo: { translation: bo },
      zh: { translation: zh },
    },
    lng: initial.lng,
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  })

// <html lang> follows the active language; the shared key is written when the
// language was chosen here (the menu) or handed over in the URL — not on a plain
// load, which would overwrite a BUDA-only language with this page's English.
function syncDocument(lng: string) {
  if (typeof document !== "undefined") document.documentElement.lang = lng
}
function save(lng: string) {
  try {
    storage()?.setItem(STORAGE_KEY, lng)
  } catch {
    /* private mode, blocked storage: the language just is not remembered */
  }
}
syncDocument(i18n.language)
if (initial.save) save(i18n.language)
// With bundles loaded on demand, init's own languageChanged can fire after this
// listener is attached: that first event for the initial language is the load,
// not a choice, and is not saved.
let settled = false
i18n.on("languageChanged", (lng) => {
  syncDocument(lng)
  if (!settled && lng === initial.lng) {
    settled = true
    return
  }
  settled = true
  save(lng)
})

export default i18n
