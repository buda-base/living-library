/*
 * Where the exhibition points, kept out of content.tsx so that file exports data
 * only (a file mixing JSX with exported functions loses fast refresh).
 */

/** A record in BUDA. `/show/bdr:MW…` resolves on the shared origin (see README). */
export const record = (mw: string) => `/show/bdr:${mw}`

/** The Fragile Palm Leaves Project Collection. */
export const COLLECTION = record("PR1FPL01")

/** An image harvested by scripts/fpl-assets.mjs. */
export const img = (file: string) => `/assets/fpl/${file}`
