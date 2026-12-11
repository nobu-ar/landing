"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"

const content = {
  es: {
    title: "Quiénes somos",
    lead: "Somos un equipo comprometido a mejorar y optimizar los negocios de nuestros clientes. Desarrollamos soluciones personalizadas con las personas que lo usan todos los días.",
    story: "Cuando visitamos una empresa, nos gusta empezar por una tarea concreta. Cómo entra un pedido, quién revisa el stock y qué pasa si falta algo. En esos detalles encontramos dónde la tecnología puede dar una mano.",
    art: "Dos personas dibujan en una mesa el recorrido de un pedido y lo comparan con una herramienta digital.",
    services: "Conocé nuestros servicios",
    purpose: [
      { title: "Nuestra misión", text: "Acercar la tecnología a las pymes y a las empresas en crecimiento. Ayudamos a cada equipo a incorporar herramientas digitales a su trabajo diario, cualquiera sea su punto de partida." },
      { title: "Nuestra visión", text: "Ser la primera opción de las pymes de Argentina y del resto del mundo cuando busquen un socio tecnológico para digitalizar su negocio." },
    ],
    approach: "Cómo trabajamos",
    principles: [
      { title: "Escuchamos a quienes hacen el trabajo", text: "Una planilla suele contar solo una parte de la historia. Nos sentamos con tu equipo para entender también las llamadas, las notas y los acuerdos que hacen que todo funcione." },
      { title: "Aprovechamos lo que ya tenés", text: "Si dos áreas cargan el mismo dato, revisamos cómo conectar sus herramientas. Si hace falta desarrollar algo nuevo, lo diseñamos a partir de ese proceso." },
      { title: "Probamos en el día a día", text: "Ponemos una primera versión en manos de quienes la van a usar. Lo que pasa en un turno real nos ayuda a decidir juntos qué ajustar antes de dar el siguiente paso." },
    ],
  },
  en: {
    title: "About us",
    lead: "We help our clients improve how their businesses run. We build software around their needs, working with the people who use it every day.",
    story: "When we visit a business, we like to start with one task. How an order comes in, who checks stock and what happens when something is missing. Those details show us where technology can help.",
    art: "Two people map an order’s journey on paper and compare it with a digital tool.",
    services: "Explore our services",
    purpose: [
      { title: "Our mission", text: "To make technology accessible to small and medium-sized businesses and growing companies. We help each team bring digital tools into its day-to-day work, wherever it’s starting from." },
      { title: "Our vision", text: "To be the first choice for small and medium-sized businesses in Argentina and around the world when they need a technology partner to bring digital tools into their operations." },
    ],
    approach: "How we work",
    principles: [
      { title: "We listen to the people doing the work", text: "A spreadsheet rarely tells the whole story. We sit down with your team to understand the calls, notes and agreements that keep things running." },
      { title: "We build on what you have", text: "When two departments enter the same information, we look at how to connect their tools. If a new application is needed, we design it around that workflow." },
      { title: "We test in everyday use", text: "The people who will use the software try an early version. What happens during a real shift helps us decide together what to change before the next step." },
    ],
  },
} as const

export function AboutSection() {
  const { language } = useLanguage()
  const t = content[language]

  return (
    <section lang={language} aria-labelledby="about-title" className="bg-white text-[#172b50] [overflow-wrap:anywhere]">
      <div className="mx-auto max-w-[76rem] px-[clamp(1.25rem,5vw,4rem)]">
        <div className="grid items-center gap-8 py-[clamp(3rem,6vw,5.5rem)] md:grid-cols-2 lg:gap-16">
          <div>
            <h1 id="about-title" className="text-[length:var(--landing-title-size)] leading-[1.08] font-bold tracking-tight text-[#183578]">{t.title}</h1>
            <p className="mt-5 max-w-[42ch] text-lg leading-relaxed font-medium">{t.lead}</p>
            <p className="mt-3 max-w-[52ch] leading-relaxed text-[#42536b]">{t.story}</p>
            <Link href="/servicios" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold text-[#204ece] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
              {t.services}<ArrowRight size={18} aria-hidden="true" className="shrink-0" />
            </Link>
          </div>
          <Image src="/equipo-nobu.svg" width={600} height={400} alt={t.art} loading="eager" className="mx-auto h-auto w-full max-w-xl rounded-2xl" />
        </div>
        <div className="grid gap-8 border-t-[3px] border-[var(--terciary)] py-[clamp(2.5rem,5vw,4.5rem)] md:grid-cols-2 lg:gap-16">
          {t.purpose.map(({ title, text }) => (
            <div key={title}>
              <h2 className="text-[length:var(--landing-section-title-size)] leading-tight font-bold tracking-tight text-[#183578]">{title}</h2>
              <p className="mt-3 max-w-[52ch] leading-relaxed text-[#42536b]">{text}</p>
            </div>
          ))}
        </div>
        <section aria-labelledby="about-approach" className="border-t-[3px] border-[var(--terciary)] py-[clamp(2.5rem,5vw,4.5rem)]">
          <h2 id="about-approach" className="text-[length:var(--landing-section-title-size)] leading-tight font-bold tracking-tight text-[#183578]">{t.approach}</h2>
          <div className="mt-7 grid gap-6 md:grid-cols-3 md:gap-8">
            {t.principles.map(({ title, text }) => (
              <div key={title} className="border-s-2 border-[#b9d6ef] ps-4">
                <h3 className="text-lg leading-snug font-semibold text-[#183578]">{title}</h3>
                <p className="mt-2 leading-relaxed text-[#42536b]">{text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}
