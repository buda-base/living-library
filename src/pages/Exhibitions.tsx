import { useTranslation } from "react-i18next"
import Header from "../components/Header"
import Footer from "../components/Footer"
import AppLink from "../components/AppLink"
import useDocumentTitle from "../hooks/useDocumentTitle"
import useAllExhibitions from "../hooks/useAllExhibitions"
import "../gettingStarted/hub.css"
import "../exhibition/list.css"

/*
 * /exhibitions — every online exhibition, one full-width entry each, the whole
 * entry a link. Same frame as /publications: the hub pages' hero and
 * breadcrumb (hub.css), then the list (exhibition/list.css).
 */
export default function Exhibitions() {
  const { t } = useTranslation()
  const all = useAllExhibitions()
  useDocumentTitle(`${t("exhibitions.common.allTitle")} — Buddhist Digital Resource Center`)

  return (
    <>
      <Header />
      <div className="hub-page exh-list-page">
        <section className="hero">
          <div
            className="hero-img"
            role="img"
            aria-label={t("exhibitions.common.allHeroAlt")}
            // Tibetan Buddhist Shrine Room, Rubin Museum of Art, New York. Photo Scry Photo,
            // CC BY-SA 4.0 (commons.wikimedia.org/wiki/File:Rubin_Museum_of_Art_-_2.jpg).
            // The credit line is required by the licence.
            style={{ backgroundImage: "url('/assets/exhibitions/rubin-shrine.jpg')", backgroundPosition: "center 40%" }}
          />
          <div className="hero-veil" />
          <span className="hero-credit">{t("exhibitions.common.allHeroCredit")}</span>
          <div className="hero-in">
            <div className="hero-txt">
              <div className="eyebrow">{t("exhibitions.common.allEyebrow")}</div>
              <h1>{t("exhibitions.common.allTitle")}</h1>
              <p className="standfirst">{t("exhibitions.common.allStandfirst")}</p>
            </div>
          </div>
        </section>

        <nav className="hub-crumbs" aria-label={t("nav.breadcrumb")}>
          <div className="wrap">
            <AppLink href="/">{t("nav.home")}</AppLink>
            <span aria-current="page">{t("exhibitions.common.allTitle")}</span>
          </div>
        </nav>

        <main>
          {(["collection", "work"] as const).map((kind) => (
            <section key={kind} className="exh-group" aria-labelledby={`exh-${kind}`}>
              <div className="wrap">
                <div className="group-intro">
                  <div className="eyebrow">{t(`exhibitions.common.${kind}Eyebrow`)}</div>
                  <h2 id={`exh-${kind}`}>{t(`exhibitions.common.${kind}Title`)}</h2>
                  <p>{t(`exhibitions.common.${kind}Intro`)}</p>
                </div>
                <ol className="exh-list">
                  {all
                    .filter((e) => e.kind === kind)
                    .map((e) => (
                      <li key={e.slug}>
                        <AppLink href={e.href} className="exh-entry">
                          <span className="pic">
                            <img
                              src={e.image}
                              alt=""
                              loading="lazy"
                              style={{ objectPosition: e.position }}
                            />
                          </span>
                          <span className="txt">
                            <span className="eyebrow">{e.eyebrow}</span>
                            <span className="title">{e.title}</span>
                            <span className="lead">{e.lead}</span>
                            <span className="body">{e.body}</span>
                            {e.chapters.length > 0 && (
                              <span className="chapters">
                                <span className="label">{t("exhibitions.common.chaptersLabel")}</span>
                                {e.chapters.map((c) => c.title).join(" · ")}
                              </span>
                            )}
                            <span className="go">{t("exhibitions.common.enter")} →</span>
                          </span>
                        </AppLink>
                      </li>
                    ))}
                </ol>
              </div>
            </section>
          ))}
        </main>
      </div>
      <Footer />
    </>
  )
}
