"use client"

import { useEffect, type RefObject } from "react"

function getPanelSnapBounds(panel: HTMLElement) {
  const { top, bottom } = panel.getBoundingClientRect()
  return { top, bottom: bottom + parseFloat(getComputedStyle(panel).scrollMarginBottom) }
}

export function usePanelScroll(
  sectionRef: RefObject<HTMLElement | null>,
  { before, after, snapOnSwipe = false }: { before?: string; after: string; snapOnSwipe?: boolean },
) {
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const panels = Array.from(section.querySelectorAll<HTMLElement>("[data-scroll-panel]"))
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let ignoreUntil = 0
    let swipe: { x: number; y: number; previous: HTMLElement | null; next: HTMLElement | null } | null = null
    let swipeHandled = false

    const previousBoundary = before ? document.querySelector<HTMLElement>(before) : null
    const nextBoundary = document.querySelector<HTMLElement>(after)

    function advanceOnWheel(event: WheelEvent) {
      if (reducedMotion.matches || !event.cancelable || event.ctrlKey || event.shiftKey ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return

      // Keep the remaining wheel ticks of one gesture from skipping a stage.
      const now = performance.now()
      if (now < ignoreUntil) {
        ignoreUntil = Math.max(ignoreUntil, now + 160)
        event.preventDefault()
        return
      }
      if (event.deltaMode === WheelEvent.DOM_DELTA_PIXEL && Math.abs(event.deltaY) < 8) return
      const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
      const current = panels.findIndex(panel => {
        const bounds = getPanelSnapBounds(panel)
        return Math.abs(bounds.top - top) < 2 && bounds.bottom <= window.innerHeight + 2
      })
      if (current < 0) return
      const target = panels[current + Math.sign(event.deltaY)] ?? (event.deltaY < 0 ? previousBoundary : nextBoundary)
      if (!target) return
      event.preventDefault()
      ignoreUntil = now + 500
      target.scrollIntoView({ behavior: "smooth", block: "start" })
    }

    function cancelSwipe() {
      swipe = null
      swipeHandled = false
    }

    function startSwipe(event: TouchEvent) {
      cancelSwipe()
      if (reducedMotion.matches || event.touches.length !== 1 || (window.visualViewport?.scale ?? 1) > 1) return
      const panel = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-scroll-panel]") : null
      const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
      // A gesture can interrupt a snap halfway between two cards.
      let previous = previousBoundary
      let next = nextBoundary
      for (const stop of panels) {
        const offset = stop.getBoundingClientRect().top - top
        if (offset < -2) previous = stop
        if (offset > 2) {
          next = stop
          break
        }
      }
      const bounds = panel && getPanelSnapBounds(panel)
      if (bounds && bounds.bottom - bounds.top > window.innerHeight - top + 2) {
        if (bounds.top < top - 2) previous = null
        if (bounds.bottom > window.innerHeight + 2) next = null
      }
      const point = event.touches[0]
      swipe = { x: point.clientX, y: point.clientY, previous, next }
    }

    function moveSwipe(event: TouchEvent) {
      if (!swipe || !event.cancelable || event.touches.length !== 1 || reducedMotion.matches) return
      if (swipeHandled) {
        event.preventDefault()
        return
      }
      const point = event.touches[0]
      const distance = swipe.y - point.clientY
      const target = distance < 0 ? swipe.previous : swipe.next
      if (!target || Math.abs(distance) <= Math.abs(swipe.x - point.clientX)) {
        cancelSwipe()
        return
      }
      // Claim this vertical pan before momentum can start a second, competing snap.
      event.preventDefault()
      if (Math.abs(distance) >= 48) {
        swipeHandled = true
        target.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }

    section.addEventListener("wheel", advanceOnWheel, { passive: false })
    if (snapOnSwipe) {
      section.addEventListener("touchstart", startSwipe, { passive: true })
      section.addEventListener("touchmove", moveSwipe, { passive: false })
      section.addEventListener("touchend", cancelSwipe, { passive: true })
      section.addEventListener("touchcancel", cancelSwipe, { passive: true })
    }
    return () => {
      section.removeEventListener("wheel", advanceOnWheel)
      section.removeEventListener("touchstart", startSwipe)
      section.removeEventListener("touchmove", moveSwipe)
      section.removeEventListener("touchend", cancelSwipe)
      section.removeEventListener("touchcancel", cancelSwipe)
      cancelSwipe()
    }
  }, [sectionRef, before, after, snapOnSwipe])
}
