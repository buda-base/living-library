import { Link } from "react-router-dom"

import { linkProps } from "../lib/links"

/*
 * An anchor that routes this page's own paths client-side and leaves everything
 * else to linkProps.
 *
 * Anything not this page's own belongs to the BUDA library app or is off site: a
 * react-router push there would render this app's shell over BUDA's URL, which is
 * the trap the breadcrumb's "Home" crumb fell into.
 *
 * linkProps still decorates the href either way — the ?font= this page was loaded
 * with on same-origin links, the language and living flags on bdrc.io ones.
 *
 * The list below mirrors "routes" and "routePrefixes" in landing-namespace.json
 * and has to be kept in step with them, as src/App.tsx does. Importing that file
 * here does not work, and the reason is worth recording: it is not declared in its
 * own assetFiles, so the dev proxy hands /landing-namespace.json to BUDA, which
 * answers with its index.html — the module graph then fails and nothing mounts.
 * Single-sourcing it would mean moving the file under src/, which both
 * vite.config.ts and scripts/build-serve-root.mjs also read.
 */
const OWN_ROUTES = ["/reading", "/exhibition"]
const OWN_PREFIXES = ["/getting-started", "/exhibition/"]

function isOwnRoute(href: string): boolean {
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("//")) return false // absolute, mailto:
  const path = href.split(/[?#]/)[0]
  if (path === "/" || OWN_ROUTES.includes(path)) return true
  return OWN_PREFIXES.some((p) => path.startsWith(p))
}

type AppLinkProps = { href: string } & Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
>

export default function AppLink({ href, children, ...rest }: AppLinkProps) {
  const props = linkProps(href)
  if (isOwnRoute(href)) {
    return (
      <Link to={props.href} {...rest}>
        {children}
      </Link>
    )
  }
  return (
    <a {...props} {...rest}>
      {children}
    </a>
  )
}
