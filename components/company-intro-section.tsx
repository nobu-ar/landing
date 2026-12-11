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
    title: "Diagnóstico tecnológico para tu empresa",
    nextStep: "Ir a la etapa",
    steps: [
      ["Visitamos tu empresa", "Nos mostrás cómo trabaja tu equipo y qué tareas son un problema.", "Una persona toma notas durante la visita a un comercio."],
      ["Analizamos tu negocio y procesos", "Te damos un diagnóstico de tu situación y un plan de acción para mejorar.", "Una lupa destaca los hallazgos de un informe técnico."],
      ["Vos decidís cómo continuar", <span>Elegís por dónde empezar y qué puede esperar. <strong><em>Sin costo, sin compromiso</em></strong>, te pasamos un presupuesto e implementamos lo que vos decidas.</span>, "Una mano selecciona una de dos propuestas en una pantalla."],
    ],
    contact: "Contactános",
  },
  en: {
    title: "A technology assessment for your business",
    nextStep: "Go to step",
    steps: [
      ["We visit your business", "Show us how your team works and which tasks cause problems.", "A visitor takes notes outside a shop."],
      ["We review your business processes", "We assess where you stand and give you a plan for improvement.", "A magnifying glass highlights findings in a technical report."],
      ["You decide how to move forward", <span>You decide where to start and what can wait. We give you a quote <strong><em>free of charge and with no obligation</em></strong>. You choose which changes we implement.</span>, "A hand selects one of two proposals on a screen."],
    ],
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
          const [title, detail, imageAlt] = t.steps[index]
          const last = index === stages.length - 1
          return (
            <li key={id} id={id} data-scroll-panel="" tabIndex={-1} className="assessment-stage" aria-labelledby={id + "-title"}>
              {!last && (
                <svg className="assessment-bend" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 0V54Q0 57 3 57H97Q100 57 100 60V100" fill="none" vectorEffect="non-scaling-stroke" />
                </svg>
              )}
              <div className="assessment-card">
                <div data-scroll-reveal="">
                  <h3 id={id + "-title"}>{title}</h3>
                  <p>{detail}</p>
                </div>
              </div>
              <Image className="assessment-art" src={image} width={600} height={400}
                alt={imageAlt} data-scroll-reveal="" />
              {last ? (
                <a className="home-contact-link assessment-contact" href="#contacto">
                  {t.contact}<ArrowDown size={18} aria-hidden="true" />
                </a>
              ) : (
                <a className="assessment-next-step" href={`#${stages[index + 1].id}`}
                  aria-label={`${t.nextStep} ${index + 2}: ${t.steps[index + 1][0]}`}>
                  <ArrowDown size={24} strokeWidth={2.5} aria-hidden="true" />
                </a>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
