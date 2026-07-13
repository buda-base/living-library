import { useEffect, useRef, useState, type ReactNode } from "react"
import { useTranslation } from "react-i18next"
import Icon from "./Icon"

type ShareTarget = {
  key: string
  icon: string
  build: (url: string, title: string) => string
}

const TARGETS: ShareTarget[] = [
  {
    key: "x",
    icon: "open_in_new",
    build: (u, t) => `https://twitter.com/intent/tweet?url=${u}&text=${t}`,
  },
  {
    key: "facebook",
    icon: "open_in_new",
    build: (u) => `https://www.facebook.com/sharer/sharer.php?u=${u}`,
  },
  {
    key: "linkedin",
    icon: "open_in_new",
    build: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
  },
  {
    key: "email",
    icon: "mail",
    build: (u, t) => `mailto:?subject=${t}&body=${u}`,
  },
]

type ShareButtonProps = {
  className?: string
  children: ReactNode
  /** Optional share title; defaults to the document title. */
  title?: string
  "aria-label"?: string
}

/**
 * Minimal social sharing. Uses the native Web Share API when available
 * (mostly mobile), otherwise opens a small popover of share targets.
 */
export default function ShareButton({
  className,
  children,
  title,
  "aria-label": ariaLabel,
}: ShareButtonProps) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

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

  function currentUrl() {
    return typeof window !== "undefined" ? window.location.href : ""
  }
  function shareTitle() {
    return title ?? (typeof document !== "undefined" ? document.title : "")
  }

  async function onClick() {
    const url = currentUrl()
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: shareTitle(), url })
        return
      } catch {
        // user cancelled or share failed — fall back to the popover
      }
    }
    setOpen((v) => !v)
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(currentUrl())
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div ref={ref} className="relative inline-flex">
      <button type="button" onClick={onClick} aria-label={ariaLabel} className={className}>
        {children}
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 min-w-[200px] overflow-hidden rounded-[3px] border border-[rgba(42,18,8,0.12)] bg-[#FFFEFA] py-1 text-left shadow-[0_16px_36px_rgba(42,18,8,0.2)]">
          {TARGETS.map((tg) => (
            <a
              key={tg.key}
              href={tg.build(encodeURIComponent(currentUrl()), encodeURIComponent(shareTitle()))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between gap-3 px-4 py-2.5 text-[14px] font-medium text-[#3B2414] no-underline transition-colors hover:bg-[rgba(139,30,43,0.08)]"
            >
              {t(`share.${tg.key}`)}
              <Icon name={tg.icon} className="text-brand" style={{ fontSize: 16 }} />
            </a>
          ))}
          <button
            type="button"
            onClick={copyLink}
            className="flex w-full cursor-pointer items-center justify-between gap-3 border-none border-t border-[rgba(42,18,8,0.1)] bg-transparent px-4 py-2.5 text-left text-[14px] font-medium text-[#3B2414] transition-colors hover:bg-[rgba(139,30,43,0.08)]"
          >
            {copied ? t("share.copied") : t("share.copy")}
            <Icon name={copied ? "check" : "link"} className="text-brand" style={{ fontSize: 16 }} />
          </button>
        </div>
      )}
    </div>
  )
}
