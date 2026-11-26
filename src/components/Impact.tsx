import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import DonateIcon from "./DonateIcon"
import ShareButton from "./ShareButton"
import { linkProps } from "../lib/links"

export default function Impact() {
  const { t } = useTranslation()
  return (
    <section
      id="impact"
      className="relative overflow-hidden border-b border-[rgba(251,244,232,0.15)] bg-brand px-10 py-24 text-center text-cream"
    >
      <img
        src="/assets/impact-bg.jpg"
        alt=""
        loading="lazy"
        className="pointer-events-none absolute left-0 top-[-80px] h-[calc(100%+160px)] w-full object-cover opacity-[0.08] grayscale"
      />

      <div className="relative z-10 mx-auto flex max-w-[900px] flex-col items-center gap-7">
        {/* Eyebrow flanked by gold rules */}
        <div className="flex w-full items-center justify-center gap-4">
          <span className="h-px max-w-[60px] flex-1 bg-[rgba(229,168,50,0.8)]" />
          <span className="whitespace-nowrap text-[13px] font-bold uppercase tracking-[0.25em] text-gold">
            {t("impact.eyebrow")}
          </span>
          <span className="h-px max-w-[60px] flex-1 bg-[rgba(229,168,50,0.8)]" />
        </div>

        <h2 className="m-0 font-serif text-[64px] font-normal leading-[1.05] tracking-[0.005em]">
          {t("impact.title")}
        </h2>

        <p className="m-0 max-w-[760px] text-[18.5px] leading-[1.7] text-[rgba(251,244,232,0.9)]">
          {t("impact.subtitle")}
        </p>

        {/* Donation & partnership box */}
        <div className="mt-4 flex max-w-[720px] flex-col items-center gap-5 rounded-[4px] border border-[rgba(229,168,50,0.25)] bg-[rgba(52,16,16,0.4)] px-10 py-8 text-center shadow-[0_12px_32px_rgba(0,0,0,0.15)]">
          <p className="m-0 whitespace-pre-line text-[17.5px] font-semibold leading-[1.5] text-cream">
            {t("impact.pitch")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <a
              {...linkProps("https://www.bdrc.io/donation/")}
              className="inline-flex items-center gap-[10px] rounded-[4px] bg-gold px-7 py-[14px] text-[13.5px] font-bold uppercase tracking-[0.12em] text-maroon no-underline shadow-[0_6px_16px_rgba(229,168,50,0.2)] transition-all duration-300 hover:-translate-y-px hover:bg-cream hover:text-brand"
            >
              {t("impact.donate")} <DonateIcon />
            </a>
            <ShareButton
              aria-label={t("share.aria")}
              className="inline-flex cursor-pointer items-center gap-[10px] rounded-[4px] border-[1.5px] border-gold bg-transparent px-7 py-[12.5px] text-[13.5px] font-bold uppercase tracking-[0.12em] text-gold no-underline transition-all duration-300 hover:-translate-y-px hover:border-cream hover:bg-[rgba(229,168,50,0.14)] hover:text-cream"
            >
              {t("impact.share")} <Icon name="share" style={{ fontSize: 18 }} />
            </ShareButton>
          </div>
          <p className="m-0 flex items-center justify-center gap-1.5 text-[13.5px] leading-[1.5] text-[rgba(251,244,232,0.65)]">
            <Icon name="info" className="opacity-85" style={{ fontSize: 16 }} />
            <span>{t("impact.partner")}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
