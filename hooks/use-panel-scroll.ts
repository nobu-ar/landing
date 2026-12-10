"use client"

import { useEffect, type RefObject } from "react"

export function usePanelScroll(
  sectionRef: RefObject<HTMLElement | null>,
  { before, after }: { before?: string; after: string },
) {
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const panels = Array.from(section.querySelectorAll<HTMLElement>("[data-scroll-panel]"))
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let ignoreUntil = 0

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
        const bounds = panel.getBoundingClientRect()
        return Math.abs(bounds.top - top) < 2 && bounds.bottom <= window.innerHeight + 2
      })
      if (current < 0) return
      const next = current + Math.sign(event.deltaY)
      const boundary = next < 0 ? before : after
      const target = panels[next] ?? (boundary && document.querySelector<HTMLElement>(boundary))
      if (!target) return
      event.preventDefault()
      ignoreUntil = now + 500
      target.scrollIntoView({ behavior: "smooth", block: "start" })
    }

    section.addEventListener("wheel", advanceOnWheel, { passive: false })
    return () => section.removeEventListener("wheel", advanceOnWheel)
  }, [sectionRef, before, after])
}
