import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import ShareButton from "./ShareButton"
import { linkProps } from "../lib/links"
import { RESOURCES } from "./resources"
import { useConsent } from "../consent/ConsentContext"

const COLUMNS = [
  // Resources: the same links as the header's ☰ menu (./resources)
  {
    titleKey: "footer.columns.resources",
    links: RESOURCES.map((r) => ({ key: r.key, labelKey: r.label, text: r.text, href: r.href })),
  },
  {
    titleKey: "footer.columns.organization",
    links: [
      { labelKey: "footer.links.ourStory", href: "https://www.bdrc.io/about-us/" },
      { labelKey: "footer.links.geneSmith", href: "https://www.bdrc.io/people/e-gene-smith/" },
      { labelKey: "footer.links.whoWeAre", href: "https://www.bdrc.io/people/" },
      // Programs, News & blog and Partners: from bdrc.io's footer
      { labelKey: "footer.links.programs", href: "https://www.bdrc.io/programs/" },
      { labelKey: "footer.links.news", href: "https://www.bdrc.io/news/" },
      { labelKey: "footer.links.partners", href: "https://www.bdrc.io/partners/" },
      { labelKey: "footer.links.contact", href: "https://www.bdrc.io/contact/" },
    ],
  },
  // bdrc.io's "Support" column
  {
    titleKey: "footer.columns.support",
    links: [
      { labelKey: "footer.links.donate", href: "https://www.bdrc.io/donation/" },
      {
        labelKey: "footer.links.dharmaProtectors",
        href: "https://www.bdrc.io/dharma-protectors-circle/",
      },
      { labelKey: "footer.links.print", href: "https://www.bdrc.io/print/" },
      {
        labelKey: "footer.links.newsletter",
        href: "https://bdrc.app.neoncrm.com/np/clients/bdrc/subscribe.jsp?subscription=3",
      },
    ],
  },
  {
    titleKey: "footer.columns.legal",
    links: [
      { labelKey: "footer.links.privacy", href: "https://www.bdrc.io/privacy-policy/" },
      // Terms of Access hidden until bdrc.io has a page for it (it pointed at "#").
      // { labelKey: "footer.links.terms", href: "" },
      { labelKey: "footer.links.cookies", action: "cookie-settings" as const },
    ],
  },
]

// Simple glyphs (24×24 paths), not the brands' full marks. `nudge`: [x, y] units
// to move a glyph that measures centred in its ring but does not look it: the f
// and "in" carry their weight low (the f's stem, the bars under a small dot),
// and "in" is drawn 0.75 unit left of the middle.
const SOCIAL = [
  {
    key: "facebook",
    href: "https://www.facebook.com/BDRC.io",
    // drawn 3–22 high (it sat at 4–24, low in its ring)
    nudge: [0, -1],
    path: "M14 7h3V3h-3c-2.8 0-4.5 1.8-4.5 4.6V10H7v4h2.5v8h4v-8h3l.5-4h-3.5V7.8c0-.5.3-.8.5-.8z",
  },
  {
    key: "linkedin",
    href: "https://www.linkedin.com/company/buddhist-digital-resource-center/",
    nudge: [1, -2],
    path: "M4 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM2.3 9h3.5v12H2.3zM8.8 9h3.3v1.7c.5-.9 1.7-2 3.6-2 3.8 0 4.5 2.5 4.5 5.7V21h-3.5v-5.9c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v6H8.8z",
  },
  {
    key: "instagram",
    href: "https://www.instagram.com/buddhist_archive/",
    path: "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-3.3a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z",
  },
]

const LINK_CLASS =
  "text-[14.5px] text-[rgba(251,244,232,0.7)] no-underline transition-colors duration-300 hover:text-cream"

const SOCIAL_CLASS =
  "flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(251,244,232,0.25)] text-[rgba(251,244,232,0.8)] no-underline transition-all duration-300 hover:border-gold hover:bg-gold hover:text-maroon"

export default function Footer() {
  const { t } = useTranslation()
  const { openSettings } = useConsent()
  return (
    <footer className="border-t-4 border-brand bg-maroon px-10 text-cream">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 pb-16 pt-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
        {/* Brand column */}
        <div>
          {/* The organisation, not the site: this column is the 501(c)(3) blurb and
              the Organization links, all of which live on bdrc.io. The header's
              brand is the one that goes to this page's own home. */}
          <a
            {...linkProps("https://www.bdrc.io/")}
            className="mb-7 flex items-center gap-[14px] no-underline"
          >
            <img
              src="/assets/logo.svg"
              alt="BDRC endless knot"
              className="h-11 w-auto opacity-95 brightness-0 invert"
            />
            <span className="font-serif text-[19px] leading-[1.2] text-cream">
              Buddhist Digital
              <br />
              Resource Center
            </span>
          </a>
          <p className="m-0 mb-7 max-w-[300px] text-[14px] leading-[1.7] text-[rgba(251,244,232,0.6)]">
            {t("footer.description")}
          </p>
          <div className="flex gap-3">
            <ShareButton aria-label={t("footer.shareAria")} className={`${SOCIAL_CLASS} cursor-pointer`}>
              <Icon name="share" style={{ fontSize: 19 }} />
            </ShareButton>
            <a
              {...linkProps("mailto:help@bdrc.io")}
              aria-label={t("footer.emailAria")}
              className={SOCIAL_CLASS}
            >
              <Icon name="mail" style={{ fontSize: 19 }} />
            </a>
            {/* bdrc.io's social accounts */}
            {SOCIAL.map((s) => (
              <a key={s.key} {...linkProps(s.href)} aria-label={t(`footer.${s.key}Aria`)} className={SOCIAL_CLASS}>
                <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                  <path d={s.path} transform={s.nudge ? `translate(${s.nudge[0]} ${s.nudge[1]})` : undefined} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {COLUMNS.map((col) => (
          <div key={col.titleKey}>
            <h4 className="m-0 mb-6 text-[12px] font-bold uppercase tracking-[0.2em] text-gold">
              {t(col.titleKey)}
            </h4>
            <div className="flex flex-col items-start gap-4">
              {col.links.map((link) =>
                "action" in link ? (
                  <button
                    key={link.labelKey}
                    type="button"
                    onClick={openSettings}
                    className={`cursor-pointer border-none bg-transparent p-0 text-left ${LINK_CLASS}`}
                  >
                    {t(link.labelKey)}
                  </button>
                ) : (
                  <a key={link.href} {...linkProps(link.href)} className={LINK_CLASS}>
                    {"text" in link && link.text ? link.text : t(link.labelKey ?? "")}
                  </a>
                ),
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-[1440px] border-t border-[rgba(251,244,232,0.1)] py-8 text-center">
        <p className="m-0 text-[13px] text-[rgba(251,244,232,0.58)]">{t("footer.copyright")}</p>
      </div>
    </footer>
  )
}
