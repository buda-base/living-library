// Maps our language codes to BCP-47 locales for Intl date formatting.
const MAP: Record<string, string> = {
  en: "en-US",
  zh: "zh-CN",
  bo: "bo",
}

export function dateLocale(lang: string): string {
  return MAP[lang] ?? "en-US"
}
