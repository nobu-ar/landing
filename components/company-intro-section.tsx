"use client"

import Image from "next/image"
import { usePanelScroll } from "@/hooks/use-panel-scroll"
import { ArrowDown } from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { useLanguage } from "@/lib/i18n/language-context"

const stages = [
  { id: "empresa-visita", image: "/empresa-ilustraciones/visita.svg" },
  { id: "empresa-analisis", image: "/servicios/auditorias-tecnicas.svg" },
  { id: "empresa-decision", image: "/empresa-ilustraciones/decision.svg" },
] as const

const content = {
  es: {
    title: "Empresa",
    step: "Etapa",
    navigation: "Etapas del diagnóstico",
    steps: [
      ["Visitamos tu empresa", "Muéstranos cómo trabaja tu equipo y cuéntanos qué tareas les llevan más tiempo."],
      ["Analizamos tu negocio y procesos", "Te entregamos un informe de situacion y un plan de accion."],
      ["Vos decidis como continuar", <span><strong><em>Sin costo, sin compromiso</em></strong>, te pasamos un presupuesto e implementamos lo que vos decidas.</span>],
    ],
    contact: "Contáctanos",
  },
  en: {
    title: "See what you can improve in your business",
    step: "Step",
    steps: [
      ["Show us around your business.", "Walk us through how your team works and tell us which tasks take the most time."],
      ["Find out where you lose time.", "Review your processes with NOBU and see which tasks you can simplify or automate."],
      ["Get your action plan.", "Use your report to decide which changes to prioritize and which technology suits your business."],
    ],
    navigation: "Assessment steps",
    contact: "Contact us",
  },
} as const

export function CompanyIntroSection() {
  const sectionRef = useScrollReveal()
  const { language } = useLanguage()
  const t = content[language]

  usePanelScroll(sectionRef, { before: "#inicio", after: "#contacto" })

  return (
    <section ref={sectionRef} id="empresa" lang={language} tabIndex={-1}
      aria-labelledby="empresa-title" className="home-company">
      <h2 id="empresa-title" className="sr-only">{t.title}</h2>
      <ol className="assessment-steps" role="list">
        {stages.map(({ id, image }, index) => {
          const [title, detail] = t.steps[index]
          const last = index === stages.length - 1
          return (
            <li key={id} id={id} data-scroll-panel="" tabIndex={-1} className="assessment-stage" aria-labelledby={id + "-title"}>
              {!last && (
                <svg className="assessment-bend" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 0V54Q0 57 3 57H97Q100 57 100 60V100" fill="none" vectorEffect="non-scaling-stroke" />
                </svg>
              )}
              <div className="assessment-card">
                <nav className="assessment-anchors" aria-label={t.navigation}>
                  
                </nav>
                <div data-scroll-reveal="">
                  <h3 id={id + "-title"}>{title}</h3>
                  <p>{detail}</p>
                </div>
              </div>
              <Image className="assessment-art" src={image} width={600} height={400}
                alt="" data-scroll-reveal="" />
              {last && (
                <a className="home-contact-link assessment-contact" href="#contacto">
                  {t.contact}<ArrowDown size={18} aria-hidden="true" />
                </a>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
