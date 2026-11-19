import { EXHIBITIONS } from "../exhibition/collections"

/*
 * Where a link to a collection should go, so that every collection on the site
 * leads to the same kind of page (feedback: the home page sent some to a bare
 * BUDA list, others to an exhibition):
 *
 *   1. its exhibition, when there is one (and it is not hidden);
 *   2. otherwise its orientation page under /getting-started;
 *   3. otherwise the collection's own record in BUDA.
 *
 * The exhibition and orientation pages each carry a "browse the collection"
 * link to the full list, so nothing is lost by stopping there first.
 */

/** Collections with an exhibition outside exhibition/collections.ts. */
const EXHIBITION_PAGES: Record<string, string> = {
  PR1FPL01: "/exhibition/fpl",
}

/** Collections with an orientation page and no exhibition. */
const ORIENTATION_PAGES: Record<string, string> = {
  PR1PL480: "/getting-started/pl480",
}

const BY_COLLECTION = new Map(
  EXHIBITIONS.filter((e) => !e.hidden && e.collection.startsWith("/show/bdr:PR")).map((e) => [
    e.collection.slice("/show/bdr:".length),
    `/exhibition/${e.slug}`,
  ]),
)

/** The page a collection link should open, e.g. collectionPage("PR1KDPP00"). */
export function collectionPage(id: string): string {
  const pr = id.replace(/^bdr:/, "")
  return EXHIBITION_PAGES[pr] ?? BY_COLLECTION.get(pr) ?? ORIENTATION_PAGES[pr] ?? `/show/bdr:${pr}`
}
