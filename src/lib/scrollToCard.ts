/**
 * Arrow scrolling for a carousel track (its children are the cards): each click
 * brings the card that the edge cuts, on the side of `dir`, fully into view and
 * flush with that edge. Next lines the cut card up on the right, Previous on the
 * left, so after a click no card is left halved on that side. A card the edge
 * barely clips (a quarter of it or less hidden) counts as seen: the click goes on
 * to the following one rather than nudging the track by a few pixels.
 *
 * Positions are measured against where the track is heading, not where it is:
 * a second click made while it is still gliding moves on to the following card.
 */
export function scrollToCard(track: HTMLElement | null, dir: 1 | -1) {
  if (!track) return
  const style = getComputedStyle(track)
  const padL = parseFloat(style.paddingLeft) || 0
  const padR = parseFloat(style.paddingRight) || 0
  const view = track.clientWidth
  const max = track.scrollWidth - view

  const pending = Number(track.dataset.scrollTarget)
  const at = Number.isFinite(pending) && Math.abs(pending - track.scrollLeft) > 1 ? pending : track.scrollLeft

  const box = track.getBoundingClientRect()
  const cards = Array.from(track.children, (c) => {
    const r = c.getBoundingClientRect()
    const left = r.left - box.left + track.scrollLeft
    return { left, right: left + r.width }
  })

  let target: number
  if (dir > 0) {
    const edge = at + view - padR
    const cut = cards.find((c) => c.right - edge > (c.right - c.left) / 4)
    if (!cut) return
    target = cut.right - view + padR
  } else {
    const edge = at + padL
    const cut = [...cards].reverse().find((c) => edge - c.left > (c.right - c.left) / 4)
    if (!cut) return
    target = cut.left - padL
  }
  target = Math.max(0, Math.min(max, target))
  track.dataset.scrollTarget = String(target)
  track.scrollTo({ left: target, behavior: "smooth" })
}
