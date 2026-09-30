import { useCallback, useEffect, useRef, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import { withLang } from "../lib/links"

const AUTOSUGGEST_URL = "https://autocomplete.bdrc.io/autosuggest"
const SEARCH_BASE = "/osearch/search"
const MAX_ITEMS = 8
const DEBOUNCE_MS = 300

type Suggestion = { lang: string; res: string }

/** The header's Search button focuses this input (see Header). */
export const SEARCH_INPUT_ID = "hero-search"

/** Strip the <suggested> markup to get the plain query string. */
function cleanRes(res: string): string {
  return res.replace(/<\/?suggested>/g, "")
}

/** Split res into the typed prefix and the suggested completion for display. */
function splitRes(res: string): { before: string; suggested: string; after: string } {
  const m = res.match(/^([\s\S]*?)<suggested>([\s\S]*?)<\/suggested>([\s\S]*)$/)
  if (!m) return { before: cleanRes(res), suggested: "", after: "" }
  return { before: m[1], suggested: m[2], after: m[3] }
}

export default function SearchBox() {
  const { t } = useTranslation()
  const [value, setValue] = useState("")
  const [items, setItems] = useState<Suggestion[]>([])
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(-1)
  const ref = useRef<HTMLDivElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const location = useLocation()
  const navigate = useNavigate()

  // Arriving from the header's Search button on another page: focus the box,
  // then drop the flag so a reload or a Back does not focus it again.
  const focusSearch = (location.state as { focusSearch?: boolean } | null)?.focusSearch
  useEffect(() => {
    if (!focusSearch) return
    inputRef.current?.scrollIntoView({ block: "center" })
    inputRef.current?.focus({ preventScroll: true })
    navigate(location.pathname + location.search + location.hash, { replace: true, state: null })
  }, [focusSearch, navigate, location.pathname, location.search, location.hash])

  // Close on outside click.
  useEffect(() => {
    if (!open) return
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onDown)
    return () => document.removeEventListener("mousedown", onDown)
  }, [open])

  const fetchSuggestions = useCallback((query: string) => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    fetch(AUTOSUGGEST_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
      signal: controller.signal,
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`autosuggest ${r.status}`))))
      .then((data: Suggestion[]) => {
        setItems(Array.isArray(data) ? data.slice(0, MAX_ITEMS) : [])
        setSelected(-1)
      })
      .catch((err) => {
        if (err.name !== "AbortError") setItems([])
      })
  }, [])

  function onChange(next: string) {
    setValue(next)
    setOpen(true)
    setSelected(-1)
    if (timerRef.current) clearTimeout(timerRef.current)
    if (!next.trim()) {
      setItems([])
      return
    }
    timerRef.current = setTimeout(() => fetchSuggestions(next.trim()), DEBOUNCE_MS)
  }

  function goSearch(query: string) {
    const q = query.trim()
    if (!q) return
    const url = withLang(`${SEARCH_BASE}?q=${encodeURIComponent(q)}`)
    window.location.href = url
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown" && items.length) {
      e.preventDefault()
      setSelected((s) => (s + 1) % items.length)
    } else if (e.key === "ArrowUp" && items.length) {
      e.preventDefault()
      setSelected((s) => (s <= 0 ? items.length - 1 : s - 1))
    } else if (e.key === "Enter") {
      e.preventDefault()
      goSearch(selected >= 0 && items[selected] ? cleanRes(items[selected].res) : value)
    } else if (e.key === "Escape") {
      setOpen(false)
    }
  }

  return (
    <div
      ref={ref}
      className="relative flex w-full max-w-[720px] gap-[10px] rounded-[4px] border border-[rgba(42,18,8,0.2)] bg-[rgba(255,253,248,0.66)] p-3 shadow-[0_30px_70px_rgba(42,18,8,0.22)] backdrop-blur-[14px]"
    >
      <div className="relative flex flex-1 items-center rounded-[2px] bg-cream-bg">
        <Icon name="search" className="absolute left-[18px] text-[#9C8475]" style={{ fontSize: 24 }} />
        <input
          ref={inputRef}
          id={SEARCH_INPUT_ID}
          type="text"
          role="combobox"
          aria-expanded={open && items.length > 0}
          aria-autocomplete="list"
          aria-label={t("hero.searchPlaceholder")}
          placeholder={t("hero.searchPlaceholder")}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => value.trim() && setOpen(true)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          spellCheck={false}
          className="w-full rounded-[2px] border-none bg-transparent py-5 pl-14 pr-[18px] text-[17.5px] text-ink-soft outline-none focus:shadow-[inset_0_0_0_2px_#E5A832]"
        />
      </div>
      <button
        type="button"
        onClick={() => goSearch(value)}
        className="cursor-pointer whitespace-nowrap rounded-[2px] border-none bg-brand px-10 py-5 text-[14px] font-bold uppercase tracking-[0.14em] text-cream shadow-[0_8px_22px_rgba(139,30,43,0.35)] transition-colors duration-300 hover:bg-brand-hover"
      >
        {t("header.search")}
      </button>

      {open && items.length > 0 && (
        <ul className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[420px] overflow-auto rounded-[3px] border border-[rgba(42,18,8,0.12)] bg-[#FFFEFA] py-1 text-left shadow-[0_18px_44px_rgba(42,18,8,0.22)]">
          {items.map((item, i) => {
            const { before, suggested, after } = splitRes(item.res)
            return (
              <li key={i}>
                <button
                  type="button"
                  onMouseEnter={() => setSelected(i)}
                  onClick={() => goSearch(cleanRes(item.res))}
                  className={`flex w-full cursor-pointer items-center gap-3 border-none px-4 py-2.5 text-left text-[15px] transition-colors ${
                    i === selected ? "bg-[rgba(139,30,43,0.08)]" : "bg-transparent"
                  }`}
                >
                  <Icon name="search" className="shrink-0 text-[#9C8475]" style={{ fontSize: 18 }} />
                  <span className="min-w-0 flex-1 truncate text-ink-soft">
                    {before}
                    <span className="text-[#9C8475]">{suggested}</span>
                    {after}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
