"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NobuLogo } from "@/components/nobu-logo"
import { useLanguage } from "@/lib/i18n/language-context"

const content = {
  es: {
    headline: "Moderniza tu empresa.",
    intro: "Lleva la tecnología a tu negocio,",
    emphasis: "sin vueltas y sin gastar de más.",
    cta: "Descubre cómo",
  },
  en: {
    headline: "Modernize your business.",
    intro: "Bring technology to your business,",
    emphasis: "without the hassle or unnecessary costs.",
    cta: "See how",
  },
} as const

export function HeroSection() {
  const { language } = useLanguage()
  const t = content[language]
  const stageRef = useRef<HTMLDivElement>(null)
  const brandRef = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<"waiting" | "playing" | "done">("waiting")

  useLayoutEffect(() => {
    const stage = stageRef.current
    const brand = brandRef.current
    if (!stage || !brand) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done")
      return
    }

    const area = stage.getBoundingClientRect()
    const mark = brand.getBoundingClientRect()
    const navbarHeight = area.top + window.scrollY
    const visibleHeight = Math.min(area.height, window.innerHeight - navbarHeight)
    stage.style.setProperty("--intro-x", `${area.left + area.width / 2 - mark.left - mark.width / 2}px`)
    stage.style.setProperty("--intro-y", `${area.top + visibleHeight / 2 - mark.top - mark.height / 2}px`)
    setPhase("playing")
  }, [])

  return (
    <section id="inicio" lang={language} tabIndex={-1} aria-labelledby="home-title" className="home-slice home-hero">
      <div ref={stageRef} className="hero-stage" data-phase={phase}>
        <div className="hero-composition">
          <div className="hero-brand" ref={brandRef}>
            <NobuLogo className="hero-mark" />
          </div>
          <div className="hero-copy">
            <h1 id="home-title">{t.headline}</h1>
            <p>{t.intro} <strong><em>{t.emphasis}</em></strong></p>
          </div>
          <div className="hero-action" onAnimationEnd={() => setPhase("done")} onFocus={() => setPhase("done")}>
            <Button asChild size="lg" className="hero-link">
              <a href="#empresa">{t.cta}<ArrowDown aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
