import { createContext, useCallback, useContext, useState, type ReactNode } from "react"

export type Consent = {
  necessary: true
  analytics: boolean
}

type ConsentContextValue = {
  consent: Consent | null
  bannerVisible: boolean
  settingsOpen: boolean
  save: (analytics: boolean) => void
  openSettings: () => void
  closeSettings: () => void
}

const STORAGE_KEY = "bdrc-consent"

const ConsentContext = createContext<ConsentContextValue | null>(null)

function read(): Consent | null {
  if (typeof localStorage === "undefined") return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return { necessary: true, analytics: !!parsed.analytics }
  } catch {
    return null
  }
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<Consent | null>(() => read())
  const [settingsOpen, setSettingsOpen] = useState(false)

  const save = useCallback((analytics: boolean) => {
    const next: Consent = { necessary: true, analytics }
    setConsent(next)
    setSettingsOpen(false)
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    }
  }, [])

  const openSettings = useCallback(() => setSettingsOpen(true), [])
  const closeSettings = useCallback(() => setSettingsOpen(false), [])

  const value: ConsentContextValue = {
    consent,
    bannerVisible: consent === null && !settingsOpen,
    settingsOpen,
    save,
    openSettings,
    closeSettings,
  }

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
}

export function useConsent() {
  const ctx = useContext(ConsentContext)
  if (!ctx) throw new Error("useConsent must be used within a ConsentProvider")
  return ctx
}
