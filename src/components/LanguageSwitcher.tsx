import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import { LANGUAGES, type Language } from "../i18n/config"

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const current = (LANGUAGES as readonly string[]).includes(i18n.language)
    ? (i18n.language as Language)
    : "en"

  // Close on outside click / Escape.
  useEffect(() => {
    if (!open) return
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  function select(lng: Language) {
    i18n.changeLanguage(lng)
    setOpen(false)
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("language.label")}
        className="inline-flex cursor-pointer items-center gap-1 border-none bg-transparent px-0 py-[3px] font-semibold uppercase tracking-[0.12em] text-[rgba(255,250,245,0.92)] transition-colors hover:text-gold"
      >
        {t(`language.${current}`)}
        <Icon
          name="expand_more"
          style={{ fontSize: 16, transform: open ? "rotate(180deg)" : undefined }}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full z-50 mt-2 min-w-[140px] overflow-hidden rounded-[2px] border border-[rgba(42,18,8,0.12)] bg-[#FFFEFA] py-1 text-left shadow-[0_16px_36px_rgba(42,18,8,0.18)]"
        >
          {LANGUAGES.map((lng) => (
            <li key={lng} role="option" aria-selected={lng === current}>
              <button
                type="button"
                onClick={() => select(lng)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 border-none bg-transparent px-4 py-2.5 text-left text-[14px] normal-case tracking-normal transition-colors hover:bg-[rgba(139,30,43,0.08)] ${
                  lng === current ? "font-bold text-brand" : "font-medium text-[#3B2414]"
                }`}
              >
                {t(`language.${lng}`)}
                {lng === current && <Icon name="check" style={{ fontSize: 16 }} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
