/*
 * Retires the service worker the BUDA library app used to install.
 *
 * BUDA's CRA build ships a worker whose navigation route answers *every*
 * navigation with its cached index.html. On a shared server root that hijacks
 * this landing page too, and /show/… never reaches BUDA. BUDA no longer
 * registers it, but visitors who already have it are served the old app from
 * cache and may never run that code — the browser's update check for
 * /service-worker.js is the only reliable hook, and it requires valid JS.
 *
 * Served from this app's build so it wins over BUDA's own file (the landing's
 * root is matched first — see README). Keep it for as long as old clients may
 * still show up.
 */
self.addEventListener("install", () => self.skipWaiting())

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await self.registration.unregister()
      const keys = await caches.keys()
      await Promise.all(keys.map((key) => caches.delete(key)))
      const clients = await self.clients.matchAll({ type: "window" })
      for (const client of clients) client.navigate(client.url)
    })(),
  )
})
