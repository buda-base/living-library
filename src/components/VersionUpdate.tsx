import { useTranslation } from "react-i18next"
import { useSentinel } from "@sentinel-js/react"
import Icon from "./Icon"

/**
 * Polls /version.json (written by @sentinel-js/vite-plugin at build time).
 * When a new deploy is detected, shows a banner so the user can hard-refresh
 * and clear caches / service workers.
 */
export default function VersionUpdate() {
  if (!import.meta.env.PROD) return null
  return <VersionUpdateInner />
}

function VersionUpdateInner() {
  const { t } = useTranslation()
  const { hasUpdate, reload } = useSentinel({
    pollingInterval: 10 * 60 * 1000,
    checkOnFocus: true,
  })

  if (!hasUpdate) return null

  return (
    <div
      className="relative w-full border-b border-[rgba(42,18,8,0.12)] bg-gold px-10 py-3 text-maroon"
      role="status"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
        <p className="m-0 flex items-center gap-2 text-[14px] leading-snug text-maroon">
          <Icon name="info" className="text-[18px] text-maroon" />
          <span>{t("versionUpdate.message")}</span>
        </p>
        <button
          type="button"
          onClick={() => {
            void reload()
          }}
          className="cursor-pointer rounded-[2px] border-none bg-maroon px-5 py-2 text-[12.5px] font-bold uppercase tracking-[0.12em] text-cream transition-colors hover:bg-brand"
        >
          {t("versionUpdate.action")}
        </button>
      </div>
    </div>
  )
}
