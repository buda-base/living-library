import { Trans, useTranslation } from "react-i18next"

export default function Mission() {
  const { t } = useTranslation()
  return (
    <section className="relative overflow-hidden bg-maroon px-10 py-[120px] text-cream">
      <img
        src="/assets/mission-bg.jpg"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.16]"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(52,16,16,0.7) 0%, rgba(52,16,16,0.55) 50%, rgba(52,16,16,0.85) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-[1100px] flex-col items-center text-center">
        {/* The Ratnasāgara lockup, moved here from the header when this landing
            became the BDRC home: the band's text explains the name. Wordmark
            and caption only, no knot: the header above already shows it. */}
        <div className="mb-10 flex flex-col items-center gap-[6px]">
          <span className="font-serif text-[44px] leading-none tracking-[0.04em] text-[#FBF4E8] sm:text-[56px]">
            Ratnasāgara
          </span>
          <span className="flex items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-10 bg-gold" /> The ocean of jewels{" "}
            <span className="h-px w-10 bg-gold" />
          </span>
        </div>

        <h2 className="m-0 mb-11 text-balance font-serif text-[52px] font-normal leading-[1.08] tracking-[-0.005em]">
          {t("mission.title")}
        </h2>

        <div className="max-w-[760px] border-t border-[rgba(229,168,50,0.3)] pt-10">
          <p className="m-0 text-pretty text-[18.5px] leading-[1.8] text-[rgba(251,244,232,0.88)]">
            <Trans
              i18nKey="mission.body"
              components={{ 1: <em className="font-serif not-italic text-gold-soft" /> }}
            />
          </p>
        </div>
      </div>
    </section>
  )
}
