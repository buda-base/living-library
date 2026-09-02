import { readFileSync } from 'node:fs'
import http from 'node:http'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import sentinelPlugin from '@sentinel-js/vite-plugin'

/*
 * The BUDA library app (public-digital-library, React 17 + CRA) shares this
 * site's root: it keeps its historical URLs — /show/bdr:MW12827, /tradition/…,
 * /search — with no prefix, so permalinks never had to be rewritten. This page
 * owns only what landing-namespace.json lists; everything else is BUDA's.
 *
 * In dev, run BUDA on its own port and this proxies to it:
 *   cd ../public-digital-library && npx serve -s build -l 3000
 * In production, one merged directory is served instead — see
 * scripts/build-serve-root.mjs.
 */
const BUDA_TARGET = process.env.BUDA_DEV_TARGET ?? 'http://localhost:3000'

const ns = JSON.parse(readFileSync(new URL('./landing-namespace.json', import.meta.url), 'utf8')) as {
  routes: string[]
  routePrefixes: string[]
  assetPrefixes: string[]
  assetFiles: string[]
  fontFilePrefixes: string[]
}

// Vite's own dev-only endpoints (HMR client, module graph, overlay).
// /favicon.ico is deliberately absent: this app ships none, so it is BUDA's —
// same as in production.
const VITE_INTERNAL = ['/@', '/__vite', '/src/', '/node_modules/']

function isLandingPath(pathname: string): boolean {
  if (pathname === '/' || ns.routes.includes(pathname)) return true
  if (ns.routePrefixes.some((p) => pathname.startsWith(p))) return true
  if (ns.assetFiles.includes(pathname)) return true
  if (ns.assetPrefixes.some((p) => pathname.startsWith(p))) return true
  if (VITE_INTERNAL.some((p) => pathname.startsWith(p))) return true
  // fonts/ is shared: this page's faces are named by prefix, BUDA has the rest.
  if (pathname.startsWith('/fonts/')) {
    const file = pathname.slice('/fonts/'.length)
    return ns.fontFilePrefixes.some((p) => file.startsWith(p))
  }
  return false
}

/**
 * Forwards everything outside the landing's namespace to the BUDA dev server.
 * A plain `server.proxy` entry cannot express this: the split is "everything
 * except this list", not a path prefix. Registering the middleware in
 * configureServer's body puts it ahead of Vite's own static and SPA-fallback
 * middlewares, which would otherwise answer /show/… with this app's index.html.
 */
function budaDevProxy(): Plugin {
  const target = new URL(BUDA_TARGET)
  return {
    name: 'buda-dev-proxy',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url ?? '/'
        if (isLandingPath(url.split('?')[0])) return next()

        const proxied = http.request(
          {
            protocol: target.protocol,
            hostname: target.hostname,
            port: target.port,
            method: req.method,
            path: url,
            headers: { ...req.headers, host: target.host },
          },
          (upstream) => {
            res.writeHead(upstream.statusCode ?? 502, upstream.headers)
            upstream.pipe(res)
          },
        )
        proxied.on('error', (err) => {
          res.writeHead(502, { 'content-type': 'text/plain' })
          res.end(`buda-dev-proxy: ${BUDA_TARGET} unreachable (${err.message}).\n` + `Start it with: cd ../public-digital-library && npx serve -s build -l 3000\n`)
        })
        req.pipe(proxied)
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), sentinelPlugin(), budaDevProxy()],
  // The dependency scanner crawls every *.html under the project by default,
  // which means serve-root/ (symlinks into BUDA's build) and mockups/ — it then
  // fails on imports that only make sense inside those apps. This app has one
  // entry.
  optimizeDeps: { entries: ['index.html'] },
  server: {
    watch: { ignored: ['**/serve-root/**'] },
  },
})
