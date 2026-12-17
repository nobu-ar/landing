"use client"

import Link from "next/link"
import { useEffect } from "react"
import { CalendarDays, Mail, MessageCircle, ArrowUpRight, Instagram } from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { useLanguage } from "@/lib/i18n/language-context"

const calendarUrl = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2zSqgVFcuVzptWhs23heY0yUMqGW6kaNdeq4kkdwBveXI5npTpSoHFoMm655n9AESoHodN4UGZ"
const content = {
  es: {
    title: "Contanos qué necesitás",
    homeIntro: [
      "Modernizá tu empresa a tu ritmo, contanos que proceso te está tomando mucho tiempo o que idea tenés para implementar, nosotros te ayudamos a hacer esa idea realidad.",
      "Escribinos por correo o por WhatsApp, o también podes agendar un horario en el calendario para conversar.",
      "Estamos para alcanzar tu meta de mejorar, veamos por donde empezar.",
    ],
    services: "Conoce nuestros servicios",
    intro: "¿Qué te gustaría mejorar de tu empresa? Escribinos o elegi un horario para conversar.",
    email: "Correo electrónico", hours: "Horarios de atención", weekdays: "Lunes a viernes", saturday: "Sábados",
    calendar: "Agendá una reunión",
  },
  en: {
    title: "Tell us what you need",
    homeIntro: [
      "Modernize your business at your own pace. Tell us which process is taking up too much of your time or what idea you'd like to put into practice. We'll help you make that idea a reality.",
      "Email us, send us a message on WhatsApp or book a time on our calendar to talk.",
      "We’re here to help you reach your goal. Let’s see where to start.",
    ],
    services: "Explore our services",
    intro: "What would you like to improve in your business? Send us a message or choose a time to talk.",
    email: "Email", hours: "Business hours", weekdays: "Monday to Friday", saturday: "Saturdays",
    calendar: "Book a meeting",
  },
} as const

export function BookingSection({ asPanel = false, includeVisitDetails = false }: { asPanel?: boolean; includeVisitDetails?: boolean }) {
  const sectionRef = useScrollReveal()
  const { language } = useLanguage()
  const t = content[language]

  useEffect(() => {
    const contact = sectionRef.current
    const footer = document.querySelector("footer")
    if (!contact || !footer) return

    const updateFooterHeight = () => {
      contact.style.setProperty("--contact-footer-height", `${footer.offsetHeight}px`)
    }
    const observer = new ResizeObserver(updateFooterHeight)
    observer.observe(footer, { box: "border-box" })
    return () => observer.disconnect()
  }, [sectionRef])

  return (
    <section ref={sectionRef} id="contacto" lang={language} tabIndex={-1} aria-labelledby="contact-title"
      data-scroll-panel={asPanel ? "" : undefined} className="home-slice home-contact">
      <div className="home-section-inner contact-layout">
        <div>
          <h2 id="contact-title" className="home-section-title">{t.title}</h2>
          {(includeVisitDetails ? t.homeIntro : [t.intro]).map(paragraph => (
            <p key={paragraph} className="contact-intro">{paragraph}</p>
          ))}
          {includeVisitDetails && (
            <Link href="/servicios" className="mt-4 inline-flex min-h-11 items-center font-semibold text-[#204ece] underline underline-offset-4">
              {t.services}
            </Link>
          )}
        </div>
        <div className="contact-card" data-scroll-reveal="">
          <div className="contact-brand">
            <img src="/logo-contacto.webp" width={50} height={51} alt="NOBU" loading="lazy" decoding="async" />
            <img className="contact-illustration" src="/contacto-conversacion.svg" width={240} height={128} alt="" loading="lazy" decoding="async" />
          </div>
          <address className="contact-channels">
            <a href="mailto:info@nobu.com.ar">
              <Mail aria-hidden="true" /><span><small>{t.email}</small>info@nobu.com.ar</span>
            </a>
            <a href="https://wa.me/5493844405628">
              <MessageCircle aria-hidden="true" /><span><small>WhatsApp</small>+54 9 3844 40-5628</span>
            </a>
            <a href="https://www.instagram.com/nobuempresarial/" target="_blank" rel="noopener noreferrer">
              <Instagram aria-hidden="true" /><span><small>Instagram</small>@nobuempresarial</span>
            </a>
          </address>
          <h3>{t.hours}</h3>
          <dl>
            <div><dt>{t.weekdays}</dt><dd>09:00 – 18:00</dd></div>
            <div><dt>{t.saturday}</dt><dd>09:00 – 13:00</dd></div>
          </dl>
          <a href={`${calendarUrl}?hl=${language}`} className="contact-calendar">
            <CalendarDays size={18} aria-hidden="true" />{t.calendar}<ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
