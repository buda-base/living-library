import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import Icon from "./Icon";
import { linkProps } from "../lib/links";
import { LISTED_EXHIBITIONS, exhImg } from "../exhibition/collections";

const SUBLINKS = [
  {
    href: "/exhibition/fpl/pali",
    titleKey: "exhibition.paliTitle",
    descKey: "exhibition.paliDesc",
  },
  {
    href: "/exhibition/fpl/skilling",
    titleKey: "exhibition.skillingTitle",
    descKey: "exhibition.skillingDesc",
  },
];

/** Links to an exhibition's chapters, under its slide. */
function Sublinks({
  links,
}: {
  links: { href: string; title: string; desc: string }[];
}) {
  return (
    <div className="grid grid-cols-1 gap-8 border-t border-[rgba(42,18,8,0.14)] pt-9 sm:grid-cols-2">
      {links.map((link) => (
        <a
          key={link.href}
          {...linkProps(link.href)}
          className="group block no-underline"
        >
          <span className="mb-2 block font-serif text-[24px] text-ink-soft transition-colors duration-300 group-hover:text-brand">
            {link.title}
          </span>
          <span className="block text-[15.5px] leading-[1.6] text-[#7D6350]">
            {link.desc}
          </span>
        </a>
      ))}
    </div>
  );
}

/** Time each slide stays up while the band plays on its own. */
const INTERVAL = 8000;

type Slide = {
  key: string;
  href: string;
  image: string;
  position?: string;
  alt: string;
  credit: string;
  eyebrow: string;
  title: string;
  lead: string;
  body?: string;
  cta: string;
  extra?: ReactNode;
};

/*
 * The landing's exhibition band: Fragile Palm Leaves first, then every
 * collection exhibition in exhibition/collections.ts, one at a time. It moves on
 * by itself every INTERVAL, except while the pointer or focus is inside, while
 * the tab is hidden, or when the reader asked for reduced motion; the arrows
 * step by hand and restart the timer.
 */
export default function Exhibition() {
  const { t } = useTranslation();

  const slides: Slide[] = [
    {
      key: "fpl",
      href: "/exhibition/fpl",
      image: "/assets/exhibition.jpg",
      alt: "Conservator cleaning palm-leaf manuscripts by lamplight at the FPL office",
      credit: t("exhibition.credit"),
      eyebrow: t("exhibitions.common.bandEyebrow", {
        tag: t("exhibitions.fpl.eyebrow"),
      }),
      title: t("exhibition.title"),
      lead: t("exhibition.lead"),
      body: t("exhibition.body"),
      cta: t("exhibitions.common.enter"),
      extra: (
        <Sublinks
          links={SUBLINKS.map((l) => ({
            href: l.href,
            title: t(l.titleKey),
            desc: t(l.descKey),
          }))}
        />
      ),
    },
    ...LISTED_EXHIBITIONS.map((exh) => ({
      key: exh.slug,
      href: `/exhibition/${exh.slug}`,
      image: exhImg(exh.slug, exh.slide.file),
      position: exh.slide.position,
      alt: t(`exhibitions.${exh.slug}.alt`),
      credit: t(`exhibitions.${exh.slug}.credit`),
      eyebrow: t("exhibitions.common.bandEyebrow", {
        tag: t(`exhibitions.${exh.slug}.eyebrow`),
      }),
      title: t(`exhibitions.${exh.slug}.title`),
      lead: t(`exhibitions.${exh.slug}.lead`),
      body: t(`exhibitions.${exh.slug}.body`),
      cta: t("exhibitions.common.enter"),
      extra: exh.chapters?.length ? (
        <Sublinks
          links={exh.chapters.map((c) => ({
            href: `/exhibition/${exh.slug}/${c.slug}`,
            title: t(`exhibitions.${exh.slug}.chapters.${c.slug}.title`),
            desc: t(`exhibitions.${exh.slug}.chapters.${c.slug}.desc`),
          }))}
        />
      ) : undefined,
    })),
  ];
  const count = slides.length;

  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false); // pointer or focus inside
  const [hidden, setHidden] = useState(
    () => typeof document !== "undefined" && document.hidden,
  );
  const [reduced, setReduced] = useState(
    () =>
      typeof matchMedia !== "undefined" &&
      matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  // bumped by the arrows, so the timer starts over from a manual step
  const [manual, setManual] = useState(0);
  // the live region speaks only once the reader has stepped by hand
  const [announce, setAnnounce] = useState(false);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setReduced(mq.matches);
    mq.addEventListener("change", onMotion);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      mq.removeEventListener("change", onMotion);
    };
  }, []);

  const playing = count > 1 && !held && !hidden && !reduced;
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => clearInterval(id);
  }, [playing, count, manual]);

  const step = useCallback(
    (dir: 1 | -1) => {
      setAnnounce(true);
      setIndex((i) => (i + dir + count) % count);
      setManual((m) => m + 1);
    },
    [count],
  );

  // Big chevrons on the band's two edges, over every slide: the left one on the
  // picture, the right one in the content column's wide right margin.
  const chevron =
    "absolute top-[180px] z-20 flex h-24 w-12 -translate-y-1/2 cursor-pointer items-center justify-center bg-[rgba(255,253,248,0.72)] text-brand shadow-[0_4px_18px_rgba(42,18,8,0.14)] backdrop-blur-[2px] transition-colors duration-300 hover:bg-brand hover:text-cream lg:top-1/2 lg:h-28 lg:w-14";

  return (
    <>
      <section
        id="exhibition"
        aria-roledescription="carousel"
        aria-label={t("exhibitions.common.bandLabel")}
        className="relative overflow-hidden border-y border-[rgba(42,18,8,0.1)] bg-[#F4EBDC]"
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null))
            setHeld(false);
        }}
      >
        {/* Slides stack in one grid cell and crossfade; the tallest sets the height. */}
        <div className="grid" aria-live={announce ? "polite" : "off"}>
          {slides.map((slide, i) => {
            const active = i === index;
            return (
              <div
                key={slide.key}
                role="group"
                aria-roledescription="slide"
                aria-label={t("exhibitions.common.slideOf", {
                  num: i + 1,
                  count,
                })}
                aria-hidden={!active}
                inert={!active}
                className={`col-start-1 row-start-1 grid min-h-[640px] grid-cols-1 transition-opacity duration-700 ease-in-out lg:grid-cols-2 ${
                  active ? "z-10 opacity-100" : "z-0 opacity-0"
                }`}
              >
                {/* Image */}
                <div className="group relative min-h-[360px] overflow-hidden lg:border-r lg:border-[rgba(42,18,8,0.1)]">
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    loading={i === 0 ? undefined : "lazy"}
                    style={{ objectPosition: slide.position }}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[2000ms] group-hover:scale-[1.06]"
                  />
                  <span className="absolute bottom-4 left-5 text-[10.5px] uppercase tracking-[0.08em] text-[rgba(255,253,248,0.75)] [text-shadow:0_1px_3px_rgba(0,0,0,0.5)]">
                    {slide.credit}
                  </span>
                </div>

                {/* Content */}
                <div className="relative flex flex-col justify-center bg-[#F4EBDC] px-8 py-20 md:py-[88px] md:pl-24 md:pr-[max(6rem,calc((100vw-1440px)/2))]">
                  <span className="pointer-events-none absolute left-8 top-8 h-[88px] w-[88px] border-l border-t border-[rgba(139,30,43,0.35)]" />

                  <span className="mb-6 flex items-center gap-4 text-[12px] font-bold uppercase tracking-[0.2em] text-brand xl:whitespace-nowrap">
                    <span className="h-px w-11 bg-brand" /> {slide.eyebrow}
                  </span>

                  <h2 className="m-0 mb-[18px] font-serif text-[52px] font-normal leading-[1.05] text-ink-soft">
                    {slide.title}
                  </h2>

                  <p className="m-0 mb-7 max-w-[540px] text-[16.5px] leading-[1.6] text-[#7D6350]">
                    {slide.lead}
                  </p>
                  {slide.body && (
                    <p className="m-0 mb-10 max-w-[540px] text-pretty text-[17.5px] leading-[1.7] text-[#5C4A42]">
                      {slide.body}
                    </p>
                  )}

                  <div
                    className={`flex flex-wrap gap-5 ${slide.extra ? "mb-[52px]" : ""}`}
                  >
                    <a
                      {...linkProps(slide.href)}
                      className="inline-flex items-center gap-3 rounded-[2px] bg-brand px-9 py-[18px] text-[13px] font-bold uppercase tracking-[0.14em] text-cream no-underline shadow-[0_14px_34px_rgba(139,30,43,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-hover"
                    >
                      {slide.cta}{" "}
                      <Icon name="arrow_forward" style={{ fontSize: 18 }} />
                    </a>
                  </div>

                  {slide.extra}
                </div>
              </div>
            );
          })}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={t("exhibitions.common.prev")}
              className={`${chevron} left-0 rounded-r-[3px]`}
            >
              <Icon name="chevron_left" style={{ fontSize: 48 }} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={t("exhibitions.common.next")}
              className={`${chevron} right-0 rounded-l-[3px]`}
            >
              <Icon name="chevron_right" style={{ fontSize: 48 }} />
            </button>
          </>
        )}
      </section>
      <div className="px-10 pt-7">
        <div className="mx-auto flex max-w-[1440px] justify-end">
          <a
            {...linkProps("/exhibitions")}
            className="border-b-2 border-transparent pb-1 text-[12.5px] font-bold uppercase tracking-[0.16em] text-brand no-underline transition-colors duration-300 hover:border-brand"
          >
            {t("exhibitions.common.viewAll")} →
          </a>
        </div>
      </div>
    </>
  );
}
