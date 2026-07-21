import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Icon from "../components/Icon"

/** `titleKey` is an i18n key for the page name shown as an eyebrow. */
export default function UnderConstruction({ titleKey }: { titleKey?: string }) {
  const { t } = useTranslation()
  return (
    <>
      <Header />
      <main className="flex min-h-[60vh] flex-col items-center justify-center bg-cream-bg px-10 py-32 text-center">
        <Icon name="construction" className="mb-6 text-brand" style={{ fontSize: 56 }} />
        {titleKey && (
          <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.2em] text-brand">
            {t(titleKey)}
            youpi
          </span>
        )}
        <h1 className="m-0 mb-4 font-serif text-[44px] font-normal leading-[1.1] text-ink-soft">
          {t("construction.title")}
        </h1>
        <p className="m-0 mb-9 max-w-[520px] text-[16.5px] leading-[1.6] text-[#7D6350]">
          {t("construction.body")}
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-[2px] bg-brand px-8 py-4 text-[13px] font-bold uppercase tracking-[0.14em] text-cream no-underline transition-colors duration-300 hover:bg-brand-hover"
        >
          <Icon name="arrow_back" style={{ fontSize: 16 }} /> {t("construction.back")}
        </Link>
      </main>
      <Footer />
    </>
  )
}
