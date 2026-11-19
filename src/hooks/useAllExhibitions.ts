import { useTranslation } from "react-i18next"
import { LISTED_EXHIBITIONS, exhImg } from "../exhibition/collections"

export type ExhibitionSummary = {
  slug: string
  kind: "collection" | "work"
  href: string
  /** The landing slide's picture, also used on /exhibitions and in the doors. */
  image: string
  position?: string
  eyebrow: string
  title: string
  lead: string
  body: string
  chapters: { href: string; title: string }[]
}

/**
 * Every online exhibition in the landing band's order: Fragile Palm Leaves
 * first, then exhibition/collections.ts. Text from the default bundle only, so
 * the list renders without loading any exhibition's own namespace.
 */
export default function useAllExhibitions(): ExhibitionSummary[] {
  const { t } = useTranslation()
  return [
    {
      slug: "fpl",
      kind: "collection",
      href: "/exhibition/fpl",
      image: "/assets/exhibition.jpg",
      eyebrow: t("exhibitions.fpl.eyebrow"),
      title: t("exhibition.title"),
      lead: t("exhibitions.fpl.lead"),
      body: t("exhibition.body"),
      chapters: [
        { href: "/exhibition/fpl/pali", title: t("exhibition.paliTitle") },
        { href: "/exhibition/fpl/skilling", title: t("exhibition.skillingTitle") },
      ],
    },
    ...LISTED_EXHIBITIONS.map((e) => ({
      slug: e.slug,
      kind: e.kind ?? "collection",
      href: `/exhibition/${e.slug}`,
      image: exhImg(e.slug, e.slide.file),
      position: e.slide.position,
      eyebrow: t(`exhibitions.${e.slug}.eyebrow`),
      title: t(`exhibitions.${e.slug}.title`),
      lead: t(`exhibitions.${e.slug}.lead`),
      body: t(`exhibitions.${e.slug}.body`),
      chapters: (e.chapters ?? []).map((c) => ({
        href: `/exhibition/${e.slug}/${c.slug}`,
        title: t(`exhibitions.${e.slug}.chapters.${c.slug}.title`),
      })),
    })),
  ]
}
