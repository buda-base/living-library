import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import Header from "../components/Header"
import Footer from "../components/Footer"
import AppLink from "../components/AppLink"
import { linkProps } from "../lib/links"
import {
  coverSrc,
  DF_ASSETS,
  pdfHref,
  REPORTS,
  ZENODO_COMMUNITY,
  type FieldReport,
} from "../publications/reports"
import "../gettingStarted/hub.css"
import "../publications/publications.css"

/*
 * /publications — BDRC's research output, starting with the Deep Fields field
 * reports. Built from mockups/deep-fields-reports/index-publications-header.html:
 * the hub pages' hero and breadcrumb (hub.css), a Zenodo panel, then the report
 * list. Every report opens its PDF in a new tab.
 */

const PDF_LINK = { target: "_blank", rel: "noopener", type: "application/pdf" } as const

function ReportItem({ report }: { report: FieldReport }) {
  const href = pdfHref(report)
  const label = `Field Report no. ${report.number}`

  return (
    <li className="report" id={`fr${String(report.number).padStart(2, "0")}`}>
      <a className="cover" href={href} {...PDF_LINK} aria-label={`${label}, PDF`}>
        <img src={coverSrc(report)} alt={`Cover of ${label}`} width={520} loading="lazy" />
      </a>
      <div className="report-head">
        <div className="report-meta">
          <span className="eyebrow">{label}</span>
          <span className="ver">
            {report.version} · {report.date}
          </span>
        </div>
        <h3 className="report-title">
          <a href={href} {...PDF_LINK}>
            {report.title}
          </a>
        </h3>
        {report.subtitle && <p className="report-sub">{report.subtitle}</p>}
        <p className="byline">
          {report.byline.map((c, i) => (
            <span key={c.name}>
              {i > 0 && <span className="sep">·</span>}
              <span className="who">
                {c.name} <span className="role">({c.role})</span>
              </span>
            </span>
          ))}
        </p>
      </div>
      <p className="report-desc">{report.description}</p>
      <div className="report-foot">
        <span className={report.followedUp > 0 ? "status has-followup" : "status"}>
          Provisional · {report.signals.toLocaleString("en-US")} signals · {report.followedUp}{" "}
          followed up
        </span>
        <a className="go" href={href} {...PDF_LINK}>
          Read the report
          <svg viewBox="0 0 16 16" aria-hidden>
            <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </a>
        <span className="pdf-meta">PDF · {report.pages} pages</span>
      </div>
    </li>
  )
}

export default function Publications() {
  const { t } = useTranslation()

  useEffect(() => {
    const previous = document.title
    document.title = "Publications — Buddhist Digital Resource Center"
    return () => {
      document.title = previous
    }
  }, [])

  return (
    <>
      <Header />
      <div className="hub-page pub-page">
        <section className="hero">
          <div
            className="hero-img"
            role="img"
            aria-label="Detail of the cover of Field Report no. 2: the report's signals drawn as a field of rings"
            style={{ backgroundImage: `url('${DF_ASSETS}/covers/hero-fr02-field.jpg')` }}
          />
          <div className="hero-veil" />
          <div className="hero-in">
            <div className="hero-txt">
              <div className="eyebrow">{t("nav.publications")}</div>
              <h1>Research from the archive</h1>
              <p className="standfirst">
                Datasets, papers and research documentation produced by BDRC and drawn from the
                BUDA database, openly licensed and free to download.
              </p>
            </div>
          </div>
        </section>

        <nav className="hub-crumbs" aria-label={t("nav.breadcrumb")}>
          <div className="wrap">
            <AppLink href="/">{t("nav.home")}</AppLink>
            <span aria-current="page">{t("nav.publications")}</span>
          </div>
        </nav>

        <main>
          <section className="zenodo" aria-labelledby="zenodo-h">
            <div className="wrap">
              <div className="zenodo-card">
                <div>
                  <div className="eyebrow">BDRC on Zenodo</div>
                  <h2 id="zenodo-h">Our open research community</h2>
                  <p>
                    All BDRC datasets, papers and reports are deposited on Zenodo with a permanent
                    DOI, so they can be cited and archived long-term.
                  </p>
                </div>
                <a className="zenodo-btn" {...linkProps(ZENODO_COMMUNITY)}>
                  Visit the community
                  <svg viewBox="0 0 16 16" aria-hidden>
                    <path
                      d="M9 3h4v4M13 3 7 9M11 9.5V13H3V5h3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </section>

          <section className="reports" id="field-reports" aria-labelledby="field-reports-h">
            <div className="wrap">
              <div className="reports-intro">
                <div className="eyebrow">BDRC Deep Fields</div>
                <h2 id="field-reports-h">Field Reports</h2>
                <p className="intro-txt">
                  A research paper asks to be trusted with findings its author has established,
                  while a Deep Fields field report asks to be checked. It draws a picture from
                  signals, the candidates that Prasenā, BDRC's corpus probe, returns from the
                  texts, each anchored to the passage or file it came from. Each signal keeps its
                  status until a person has followed it up.
                </p>
              </div>
              <ol className="report-list">
                {REPORTS.map((r) => (
                  <ReportItem key={r.number} report={r} />
                ))}
              </ol>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </>
  )
}
