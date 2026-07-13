import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import { linkProps } from "../lib/links"

// NeonCRM's own subscribe page (holds the CSRF token); we prefill the email.
const NEWSLETTER_BASE = "https://bdrc.app.neoncrm.com/np/clients/bdrc/subscribe.jsp?subscription=3"

export default function Support() {
  const { t } = useTranslation()

  function onSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim()
    if (!email) return
    const url = `${NEWSLETTER_BASE}&subscriber.email1=${encodeURIComponent(email)}`
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <section
      id="support"
      className="relative overflow-hidden bg-maroon px-10 py-[100px] text-cream"
    >
      <img
        src="/assets/support-bg.jpg"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.1]"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(52,16,16,0.82) 0%, rgba(52,16,16,0.9) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-[72px] lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left — pitch */}
        <div>
          <span className="mb-[18px] block text-[12px] font-bold uppercase tracking-[0.2em] text-gold">
            {t("support.eyebrow")}
          </span>
          <h2 className="m-0 mb-6 text-balance font-serif text-[42px] font-normal leading-[1.08] text-cream">
            {t("support.title")}
          </h2>
          <p className="m-0 mb-10 max-w-[560px] text-pretty text-[18px] leading-[1.75] text-[rgba(251,244,232,0.85)]">
            {t("support.body")}
          </p>
          <div className="flex flex-wrap gap-[18px]">
            <a
              {...linkProps("https://www.bdrc.io/donation/")}
              className="inline-flex items-center gap-3 rounded-[2px] bg-brand px-[42px] py-5 text-[14px] font-bold uppercase tracking-[0.14em] text-cream no-underline shadow-[0_16px_38px_rgba(139,30,43,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-hover"
            >
              {t("support.donate")} <Icon name="favorite" style={{ fontSize: 19 }} />
            </a>
            <a
              {...linkProps("https://www.bdrc.io/dharma-protectors-circle/")}
              className="inline-flex items-center gap-3 rounded-[2px] border-2 border-[rgba(251,244,232,0.4)] px-[38px] py-[18px] text-[14px] font-bold uppercase tracking-[0.14em] text-cream no-underline transition-all duration-300 hover:border-gold hover:text-gold"
            >
              {t("support.otherWays")}
            </a>
          </div>
        </div>

        {/* Right — newsletter */}
        <div className="rounded-[3px] border border-[rgba(229,168,50,0.3)] bg-[rgba(251,244,232,0.06)] p-12 backdrop-blur-[6px]">
          <h3 className="m-0 mb-[14px] font-serif text-[28px] font-normal text-cream">
            {t("support.newsletterTitle")}
          </h3>
          <p className="m-0 mb-8 text-pretty text-[15.5px] leading-[1.7] text-[rgba(251,244,232,0.78)]">
            {t("support.newsletterDesc")}
          </p>
          {/* Opens BDRC's NeonCRM subscribe page (with a valid CSRF token), email prefilled. */}
          <form onSubmit={onSubscribe} className="flex flex-col gap-3">
            <input
              type="email"
              name="email"
              required
              aria-label={t("support.emailPlaceholder")}
              placeholder={t("support.emailPlaceholder")}
              className="w-full rounded-[2px] border border-[rgba(229,168,50,0.4)] bg-[rgba(251,244,232,0.95)] px-5 py-4 text-[15.5px] text-ink-soft outline-none focus:border-gold focus:shadow-[0_0_0_1px_#E5A832]"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-[2px] border-none bg-brand px-8 py-4 text-[13px] font-bold uppercase tracking-[0.16em] text-cream transition-colors duration-300 hover:bg-brand-hover active:scale-[0.98]"
            >
              {t("support.subscribe")}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
