import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import Header from "../components/Header"
import Footer from "../components/Footer"
import AppLink from "../components/AppLink"
import { linkProps } from "../lib/links"
import { GITHUB_ORG, TOOL_GROUPS, type Tool } from "../tools/tools"
import "../gettingStarted/hub.css"
import "../publications/publications.css"
import "../tools/tools.css"

/*
 * /tools — the open-source software BDRC publishes, each tool linking to its
 * repository. Built like /publications: the hub pages' hero and breadcrumb
 * (hub.css), the same maroon panel (publications.css, .pub-page), then one
 * section per group of tools.
 */

/** BDRC's OCR service (also in the header's resources menu, components/resources.ts). */
const OCR_APP = "https://ocr.bdrc.io/uploads"

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden>
    <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
)

const External = () => (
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
)

function ToolItem({ tool }: { tool: Tool }) {
  return (
    <li className="tool">
      <div className="tool-head">
        <h3 className="tool-name">
          <a {...linkProps(tool.repo)}>{tool.name}</a>
        </h3>
        <p className="tool-tagline">{tool.tagline}</p>
      </div>
      <p className="tool-desc">{tool.description}</p>
      <div className="tool-foot">
        <a className="go" {...linkProps(tool.repo)}>
          View on GitHub
          <Arrow />
        </a>
        {tool.demo && (
          <a className="go demo" {...linkProps(tool.demo.href)}>
            {tool.demo.label}
            <External />
          </a>
        )}
        <span className="pdf-meta">{tool.meta}</span>
      </div>
    </li>
  )
}

export default function Tools() {
  const { t } = useTranslation()

  useEffect(() => {
    const previous = document.title
    document.title = "Tools — Buddhist Digital Resource Center"
    return () => {
      document.title = previous
    }
  }, [])

  return (
    <>
      <Header />
      <div className="hub-page pub-page tools-page">
        <section className="hero">
          <div
            className="hero-img"
            role="img"
            aria-label="A woodblock-printed Tibetan folio, its lines of text framed in a printed border"
            style={{ backgroundImage: "url('/assets/tools-hero.jpg')" }}
          />
          <div className="hero-veil" />
          <div className="hero-in">
            <div className="hero-txt">
              <div className="eyebrow">{t("nav.tools")}</div>
              <h1>Open tools for Tibetan texts</h1>
              <p className="standfirst">
                The software BDRC builds to search, convert, sort, collate and read Tibetan, released
                as open source for libraries, researchers and developers to reuse.
              </p>
            </div>
          </div>
        </section>

        <nav className="hub-crumbs" aria-label={t("nav.breadcrumb")}>
          <div className="wrap">
            <AppLink href="/">{t("nav.home")}</AppLink>
            <span aria-current="page">{t("nav.tools")}</span>
          </div>
        </nav>

        <main>
          {/* Two tiles: the code on GitHub, and BDRC's OCR service */}
          <section className="zenodo" aria-labelledby="github-h">
            <div className="wrap zenodo-tiles">
              <div className="zenodo-card">
                <div>
                  <div className="eyebrow">BDRC on GitHub</div>
                  <h2 id="github-h">All our code is open</h2>
                  <p>
                    Beyond the tools below, the code of BUDA itself, its data models and
                    import pipelines are published under open licences in the buda-base
                    organization. Issues and contributions are welcome.
                  </p>
                </div>
                <a className="zenodo-btn" {...linkProps(GITHUB_ORG)}>
                  Visit buda-base
                  <External />
                </a>
              </div>
              <div className="zenodo-card light">
                <div>
                  <div className="eyebrow">BDRC OCR</div>
                  <h2 id="ocr-h">Turn scans into text</h2>
                  <p>
                    Upload images of Tibetan pages and get their text back, fast and in bulk,
                    with BDRC's OCR service.
                  </p>
                </div>
                <a className="zenodo-btn" {...linkProps(OCR_APP)}>
                  Open the OCR service
                  <External />
                </a>
              </div>
            </div>
          </section>

          {TOOL_GROUPS.map((group) => (
            <section
              key={group.id}
              className="tool-group"
              id={group.id}
              aria-labelledby={`${group.id}-h`}
            >
              <div className="wrap">
                <div className="reports-intro">
                  <div className="eyebrow">{group.eyebrow}</div>
                  <h2 id={`${group.id}-h`}>{group.title}</h2>
                  <p className="intro-txt">{group.intro}</p>
                </div>
                <ul className="tool-list">
                  {group.tools.map((tool) => (
                    <ToolItem key={tool.name} tool={tool} />
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </main>
      </div>
      <Footer />
    </>
  )
}
