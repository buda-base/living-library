import { useTranslation } from "react-i18next"
import Icon from "./Icon"
import ShareButton from "./ShareButton"
import { linkProps } from "../lib/links"
import { useConsent } from "../consent/ConsentContext"

const COLUMNS = [
  {
    titleKey: "footer.columns.resources",
    links: [
      // Reading room off until it exists — re-enable with the /reading page.
      // { labelKey: "footer.links.readingRoom", href: "/reading" },
      { labelKey: "footer.links.apiDocs", href: "https://github.com/buda-base/" },
      { labelKey: "footer.links.librarian", href: "https://www.bdrc.io/contact/" },
      {
        labelKey: "footer.links.etexts",
        href: "/osearch/search?etext_access%5B0%5D=3",
      },
    ],
  },
  {
    titleKey: "footer.columns.organization",
    links: [
      { labelKey: "footer.links.ourStory", href: "https://www.bdrc.io/about-us/" },
      { labelKey: "footer.links.geneSmith", href: "https://www.bdrc.io/people/e-gene-smith/" },
      { labelKey: "footer.links.whoWeAre", href: "https://www.bdrc.io/people/" },
      { labelKey: "footer.links.contact", href: "https://www.bdrc.io/contact/" },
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

const LINK_CLASS =
  "text-[14.5px] text-[rgba(251,244,232,0.7)] no-underline transition-colors duration-300 hover:text-cream"

const SOCIAL_CLASS =
  "flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(251,244,232,0.25)] text-[rgba(251,244,232,0.8)] no-underline transition-all duration-300 hover:border-gold hover:bg-gold hover:text-maroon"

export default function Footer() {
  const { t } = useTranslation()
  const { openSettings } = useConsent()
  return (
    <footer className="border-t-4 border-brand bg-maroon px-10 text-cream">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 pb-16 pt-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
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
                  <a key={link.labelKey} {...linkProps(link.href)} className={LINK_CLASS}>
                    {t(link.labelKey)}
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
