import { useEffect } from "react"

/**
 * Scroll to the element named by the URL hash.
 *
 * The browser does this on its own for a served document, but not for a client
 * -rendered one: on a cold load of "/#browse" it looks for the target before
 * React has mounted, finds nothing, and gives up silently — so a link arriving
 * from outside lands at the top of the page while an in-page click works.
 *
 * Two corrections beyond "scroll once":
 *
 * - the header is sticky and 200px tall, so the target must stop below it. Its
 *   height is measured rather than hardcoded, and published as --anchor-offset
 *   so the browser's own anchor handling (in-page clicks) lands in the same
 *   place via scroll-margin-top.
 * - lazy images above the target load as we arrive and shift it. A ResizeObserver
 *   re-aligns while the layout is still moving, for a couple of seconds, and
 *   stops the moment the visitor scrolls themselves.
 */
const MAX_FRAMES = 90 // ~1.5 s at 60 fps, then we assume the id does not exist
const SETTLE_MS = 2500 // lazy images keep moving the page well after "load"

function headerOffset(): number {
  const header = document.querySelector("header")
  const height = header ? Math.round(header.getBoundingClientRect().height) : 0
  document.documentElement.style.setProperty("--anchor-offset", `${height}px`)
  return height
}

export function useHashScroll() {
  useEffect(() => {
    let frame = 0
    let pending: number | undefined
    let timer: number | undefined
    let observer: ResizeObserver | undefined
    let taken = false // the visitor scrolled: stop moving the page under them

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    const target = () => {
      const id = decodeURIComponent(window.location.hash.replace(/^#/, ""))
      return id ? document.getElementById(id) : null
    }

    const align = (behavior: ScrollBehavior) => {
      const el = target()
      if (!el || taken) return false
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset()
      if (Math.abs(top - window.scrollY) > 2) window.scrollTo({ top, behavior })
      return true
    }

    // The element only exists once React has painted it, so retry per frame.
    const waitAndAlign = () => {
      if (taken) return
      if (align(reduced ? "auto" : "smooth")) {
        // Lazy images above the target load as we arrive and shift it. Follow
        // the layout for a moment instead of correcting at one fixed instant.
        window.addEventListener("load", settle, { once: true })
        observer = new ResizeObserver(settle)
        observer.observe(document.documentElement)
        timer = window.setTimeout(stopFollowing, SETTLE_MS)
        return
      }
      if (frame++ < MAX_FRAMES) pending = requestAnimationFrame(waitAndAlign)
    }

    const settle = () => { align("auto") }
    const stopFollowing = () => {
      observer?.disconnect()
      observer = undefined
    }

    const restart = () => {
      taken = false
      if (pending !== undefined) cancelAnimationFrame(pending)
      if (timer !== undefined) clearTimeout(timer)
      stopFollowing()
      frame = 0
      waitAndAlign()
    }

    const giveUp = () => { taken = true; stopFollowing() }

    headerOffset()
    restart()
    window.addEventListener("hashchange", restart)
    window.addEventListener("resize", headerOffset)
    // Only deliberate gestures count as taking over — not our own scrollTo
    for (const ev of ["wheel", "touchstart", "keydown"] as const) {
      window.addEventListener(ev, giveUp, { passive: true })
    }

    return () => {
      if (pending !== undefined) cancelAnimationFrame(pending)
      if (timer !== undefined) clearTimeout(timer)
      stopFollowing()
      window.removeEventListener("hashchange", restart)
      window.removeEventListener("resize", headerOffset)
      window.removeEventListener("load", settle)
      for (const ev of ["wheel", "touchstart", "keydown"] as const) {
        window.removeEventListener(ev, giveUp)
      }
    }
  }, [])
}

export default useHashScroll
