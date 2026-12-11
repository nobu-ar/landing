"use client"

import Image from "next/image"
import { useRef } from "react"
import { ArrowDown } from "lucide-react"
import { BookingSection } from "@/components/booking-section"
// import Link from "next/link"
// import { ArrowUpRight } from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { usePanelScroll } from "@/hooks/use-panel-scroll"
import { useLanguage } from "@/lib/i18n/language-context"
import styles from "./services-section.module.css"

const services = [
  {
    id: "desarrollo-a-medida",
    es: {
      title: "Desarrollo a medida",
      lead: "Convertí un proceso propio de tu negocio en una herramienta que lo acompañe.",
      detail: "Diseñamos y desarrollamos software a partir de cómo trabaja tu equipo. Por ejemplo, podemos conectar pedidos, stock y facturación para que dejes de cargar el mismo dato en tres lugares.",
      alt: "Módulos de una aplicación conectados a una misma interfaz.",
    },
    en: {
      title: "Custom software development",
      lead: "Turn a business process into a tool built around the way you work.",
      detail: "We design and build software around your team’s workflow. For example, connecting orders, inventory and billing can spare your team from entering the same information three times.",
      alt: "Application modules connected to a shared interface.",
    },
  },
  {
    id: "auditorias-tecnicas",
    es: {
      title: "Auditoría técnica",
      lead: "Conocé el estado de tu software antes de decidir dónde invertir.",
      detail: "Revisamos el código, la arquitectura y la infraestructura. Recibís un informe que explica los hallazgos, su impacto en el negocio y las mejoras que conviene priorizar.",
      alt: "Una lupa sobre un informe técnico junto a una lista de revisión.",
    },
    en: {
      title: "Technical audit",
      lead: "Understand the condition of your software before deciding where to invest.",
      detail: "We review the code, architecture and infrastructure. You receive a report explaining the findings, their business impact and which improvements to prioritize.",
      alt: "A magnifying glass over a technical report beside a review checklist.",
    },
  },
  {
    id: "staff-augmentation",
    es: {
      title: "Staff augmentation",
      lead: "Sumá especialistas a tu equipo para avanzar con un proyecto.",
      detail: "Identificamos con vos qué perfiles necesitás. Se integran a tus herramientas, tus reuniones y tu forma de trabajar. Tu equipo sigue definiendo las prioridades.",
      alt: "Dos especialistas colaboran en un mismo tablero de trabajo.",
    },
    en: {
      title: "Staff augmentation",
      lead: "Bring specialists into your team to move a project forward.",
      detail: "Together we identify the skills you need. They use your tools, join your meetings and work the way your team does. Your team continues to set priorities.",
      alt: "Two specialists collaborate on a shared project board.",
    },
  },
  {
    id: "sistemas-legacy",
    es: {
      title: "Legacy y migraciones",
      lead: "Seguí operando mientras modernizás el software del que depende tu empresa.",
      detail: "Relevamos las dependencias de tus sistemas actuales, atendemos su mantenimiento y planificamos la migración por etapas. Así podés probar cada cambio antes de pasar al siguiente.",
      alt: "Un puente conecta un servidor existente con una plataforma nueva.",
    },
    en: {
      title: "Legacy systems and migrations",
      lead: "Keep your business running as you modernize the software it relies on.",
      detail: "We map your systems’ dependencies, support ongoing maintenance and plan the migration in stages. You can test each change before moving on to the next.",
      alt: "A bridge connects an existing server to a new platform.",
    },
  },
  {
    id: "industria-y-agro",
    es: {
      title: "Agro e industria",
      lead: "Conectá lo que pasa en planta o en el campo con las decisiones de tu equipo.",
      detail: "Desarrollamos herramientas para registrar la producción, seguir las tareas y consultar datos por turno o por lote. Partimos de los equipos y registros que ya usás.",
      alt: "Una planta industrial y un lote cultivado comparten un registro de producción.",
    },
    en: {
      title: "Agriculture and industry",
      lead: "Connect what happens on the factory floor or in the field to your team’s decisions.",
      detail: "We build tools to record production, track tasks and review data by shift or field. We start with the equipment and records you already use.",
      alt: "A factory and a cultivated field share a production record.",
    },
  },
] as const

/*
const solutions = [
  { href: "/agro", es: "Agro", en: "Agriculture" },
  { href: "/financieras", es: "Financieras", en: "Financial services" },
  { href: "/clubes", es: "Clubes", en: "Clubs" },
  { href: "/bar", es: "Bares", en: "Bars" },
  { href: "/market", es: "E-commerce", en: "E-commerce" },
  { href: "/mutuales", es: "Mutuales", en: "Mutual associations" },
  { href: "/redes", es: "Análisis de redes sociales", en: "Social media analytics" },
  { href: "/gimnasios", es: "Gimnasios", en: "Gyms" },
  { href: "/chatbot", es: "Chatbots", en: "Chatbots" },
  { href: "/agencias-marketing", es: "Agencias de marketing", en: "Marketing agencies" },
] as const
*/

const content = {
  es: {
    title: "Servicios tecnológicos",
    intro: "Te ayudamos a reforzar tu equipo, desarrollar software y modernizar los sistemas que sostienen tu negocio.",
    cta: "Hablemos de tu proyecto",
    // solutions: "Productos y soluciones",
  },
  en: {
    title: "Technology services",
    intro: "We help you strengthen your team, build software and modernize the systems that keep your business running.",
    cta: "Let’s talk about your project",
    // solutions: "Products and solutions",
  },
}

export function ServicesSection() {
  const pageRef = useRef<HTMLElement>(null)
  const catalogRef = useScrollReveal<HTMLDivElement>()
  const { language } = useLanguage()
  const t = content[language]
  usePanelScroll(pageRef, { after: "footer", snapOnSwipe: true })

  return (
    <main ref={pageRef} id="servicios" lang={language} className={styles.page}>
      <header className={styles.intro} data-scroll-panel="">
        <h1>{t.title}</h1>
        <div>
          <p>{t.intro}</p>
          <a href="#contacto" className={styles.cta}>{t.cta}<ArrowDown size={18} aria-hidden="true" /></a>
        </div>
      </header>
      <div ref={catalogRef}>
        {services.map((service, index) => {
          const { title, lead, detail, alt } = service[language]
          return (
            <section key={service.id} id={service.id} data-scroll-panel="" aria-labelledby={service.id + "-title"} className={styles.service}>
              <div className={styles.copy} data-scroll-reveal="">
                <h2 id={service.id + "-title"}>{title}</h2>
                <p className={styles.lead}>{lead}</p>
                <p>{detail}</p>
              </div>
              <Image src={`/servicios/${service.id}.svg`} alt={alt} width={600} height={400}
                loading={index === 0 ? "eager" : "lazy"} className={styles.art} data-scroll-reveal="" />
            </section>
          )
        })}
      </div>
      {/*
      <nav aria-labelledby="solutions-title" className={styles.solutions}>
        <h2 id="solutions-title">{t.solutions}</h2>
        <ul>
          {solutions.map((solution) => (
            <li key={solution.href}>
              <Link href={solution.href}>{solution[language]}<ArrowUpRight size={16} aria-hidden="true" /></Link>
            </li>
          ))}
        </ul>
      </nav>
      */}
      <BookingSection asPanel />
    </main>
  )
}
