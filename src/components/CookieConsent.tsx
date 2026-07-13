import { useState } from "react"
import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import { useConsent } from "../consent/ConsentContext"

export default function CookieConsent() {
  const { t } = useTranslation()
  const { bannerVisible, settingsOpen, save, openSettings, closeSettings, consent } = useConsent()

  if (!bannerVisible && !settingsOpen) return null

  return (
    <>
      {bannerVisible && (
        <div className="fixed inset-x-0 bottom-0 z-[100] border-t border-[rgba(229,168,50,0.3)] bg-maroon/95 px-6 py-5 text-cream backdrop-blur-sm">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <p className="m-0 max-w-[720px] text-[14.5px] leading-[1.6] text-[rgba(251,244,232,0.85)]">
              {t("consent.banner")}
            </p>
            <div className="flex flex-shrink-0 flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openSettings}
                className="cursor-pointer rounded-[2px] border border-[rgba(251,244,232,0.4)] bg-transparent px-5 py-2.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-cream transition-colors hover:border-gold hover:text-gold"
              >
                {t("consent.manage")}
              </button>
              <button
                type="button"
                onClick={() => save(false)}
                className="cursor-pointer rounded-[2px] border border-[rgba(251,244,232,0.4)] bg-transparent px-5 py-2.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-cream transition-colors hover:border-gold hover:text-gold"
              >
                {t("consent.reject")}
              </button>
              <button
                type="button"
                onClick={() => save(true)}
                className="cursor-pointer rounded-[2px] border-none bg-gold px-5 py-2.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-maroon transition-colors hover:bg-cream"
              >
                {t("consent.acceptAll")}
              </button>
            </div>
          </div>
        </div>
      )}

      {settingsOpen && (
        <SettingsModal onClose={closeSettings} onSave={save} initial={consent?.analytics ?? false} />
      )}
    </>
  )
}

function SettingsModal({
  onClose,
  onSave,
  initial,
}: {
  onClose: () => void
  onSave: (analytics: boolean) => void
  initial: boolean
}) {
  const { t } = useTranslation()
  const [analytics, setAnalytics] = useState(initial)

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 px-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Cookie settings"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[520px] rounded-[4px] bg-[#FFFEFA] p-8 shadow-[0_24px_60px_rgba(42,18,8,0.35)]"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <h3 className="m-0 font-serif text-[26px] text-ink-soft">{t("consent.title")}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("consent.close")}
            className="cursor-pointer border-none bg-transparent p-1 text-[#7D6350] transition-colors hover:text-brand"
          >
            <Icon name="close" style={{ fontSize: 22 }} />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <label className="flex cursor-not-allowed items-start justify-between gap-4 rounded-[3px] border border-[rgba(42,18,8,0.1)] bg-[#F4EBDC] px-4 py-3.5">
            <span>
              <span className="block text-[15px] font-bold text-ink-soft">
                {t("consent.necessary")}
              </span>
              <span className="block text-[13.5px] leading-[1.5] text-[#7D6350]">
                {t("consent.necessaryDesc")}
              </span>
            </span>
            <input type="checkbox" checked disabled className="mt-1 h-4 w-4 accent-[#8B1E2B]" />
          </label>

          <label className="flex cursor-pointer items-start justify-between gap-4 rounded-[3px] border border-[rgba(42,18,8,0.1)] px-4 py-3.5">
            <span>
              <span className="block text-[15px] font-bold text-ink-soft">
                {t("consent.analytics")}
              </span>
              <span className="block text-[13.5px] leading-[1.5] text-[#7D6350]">
                {t("consent.analyticsDesc")}
              </span>
            </span>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="mt-1 h-4 w-4 cursor-pointer accent-[#8B1E2B]"
            />
          </label>
        </div>

        <div className="mt-7 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => onSave(false)}
            className="cursor-pointer rounded-[2px] border border-[rgba(42,18,8,0.2)] bg-transparent px-5 py-2.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-ink-soft transition-colors hover:border-brand hover:text-brand"
          >
            {t("consent.rejectAll")}
          </button>
          <button
            type="button"
            onClick={() => onSave(analytics)}
            className="cursor-pointer rounded-[2px] border-none bg-brand px-5 py-2.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-cream transition-colors hover:bg-brand-hover"
          >
            {t("consent.save")}
          </button>
        </div>
      </div>
    </div>
  )
}
