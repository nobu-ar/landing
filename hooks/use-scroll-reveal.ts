"use client"

import { useEffect, useRef } from "react"

const staggerMs = 300

export function useScrollReveal<T extends HTMLElement = HTMLElement>() {
  const sectionRef = useRef<T>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const items = section.querySelectorAll<HTMLElement>("[data-scroll-reveal]")
    let nextStart = 0
    const observer = new IntersectionObserver((entries) => {
      // Nearby items can cross the viewport edge in consecutive observer callbacks.
      const now = performance.now()
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const item = entry.target as HTMLElement
        observer.unobserve(item)
        const start = Math.max(now, nextStart)
        item.style.setProperty("--reveal-delay", `${Math.round(start - now)}ms`)
        item.dataset.scrollReveal = "visible"
        nextStart = start + staggerMs
      }
    }, { rootMargin: "0px 0px -16px 0px" })

    for (const item of items) {
      item.dataset.scrollReveal = "pending"
      observer.observe(item)
    }
    return () => {
      observer.disconnect()
      for (const item of items) {
        item.dataset.scrollReveal = ""
        item.style.removeProperty("--reveal-delay")
      }
    }
  }, [])

  return sectionRef
}
