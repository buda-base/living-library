import i18n from "i18next"
import { initReactI18next } from "react-i18next"

import en from "./locales/en.json"
import bo from "./locales/bo.json"
import zh from "./locales/zh.json"

export const LANGUAGES = ["en", "bo", "zh"] as const
export type Language = (typeof LANGUAGES)[number]

const STORAGE_KEY = "bdrc-lang"

function initialLanguage(): Language {
  if (typeof localStorage !== "undefined") {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && (LANGUAGES as readonly string[]).includes(saved)) return saved as Language
  }
  return "en"
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    bo: { translation: bo },
    zh: { translation: zh },
  },
  lng: initialLanguage(),
  fallbackLng: "en",
  interpolation: { escapeValue: false },
})

// Keep <html lang> and localStorage in sync with the active language.
function syncLang(lng: string) {
  if (typeof document !== "undefined") document.documentElement.lang = lng
  if (typeof localStorage !== "undefined") localStorage.setItem(STORAGE_KEY, lng)
}
syncLang(i18n.language)
i18n.on("languageChanged", syncLang)

export default i18n
