"use client"

import { CalendarDays, Mail, MessageCircle, ArrowUpRight, MapPin } from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { useLanguage } from "@/lib/i18n/language-context"

const calendarUrl = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2zSqgVFcuVzptWhs23heY0yUMqGW6kaNdeq4kkdwBveXI5npTpSoHFoMm655n9AESoHodN4UGZ"
const content = {
  es: {
    title: "Cuéntanos qué necesitas",
    intro: "¿Qué te gustaría mejorar en tu empresa? Escríbenos o elige un horario para conversar.",
    email: "Correo electrónico", hours: "Horarios de atención", weekdays: "Lunes a viernes", saturday: "Sábados",
    calendar: "Agenda una reunión",
  },
  en: {
    title: "Tell us what you need",
    intro: "What would you like to improve in your business? Send us a message or choose a time to talk.",
    email: "Email", hours: "Business hours", weekdays: "Monday to Friday", saturday: "Saturdays",
    calendar: "Book a meeting",
  },
} as const

export function BookingSection() {
  const sectionRef = useScrollReveal()
  const { language } = useLanguage()
  const t = content[language]

  return (
    <section ref={sectionRef} id="contacto" lang={language} tabIndex={-1} aria-labelledby="contact-title" className="home-slice home-contact">
      <div className="home-section-inner contact-layout">
        <div>
          <h2 id="contact-title" className="home-section-title">{t.title}</h2>
          <p className="contact-intro">{t.intro}</p>
        </div>
        <div className="contact-card" data-scroll-reveal="">
          <div className="contact-brand" >
            <img src="/Logo_Color_Version_2.svg" width={108} height={38} alt="NOBU" />
          </div>
          <address className="contact-channels">
            <a href="mailto:info@nobu.com.ar">
              <Mail aria-hidden="true" /><span><small>{t.email}</small>info@nobu.com.ar</span>
            </a>
            <a href="https://wa.me/5493844405628">
              <MessageCircle aria-hidden="true" /><span><small>WhatsApp</small>+54 9 3844 40-5628</span>
            </a>
          </address>
          <h3>{t.hours}</h3>
          <dl>
            <div><dt>{t.weekdays}</dt><dd>09:00 – 18:00</dd></div>
            <div><dt>{t.saturday}</dt><dd>09:00 – 13:00</dd></div>
          </dl>
          <a href={calendarUrl} className="contact-calendar">
            <CalendarDays size={18} aria-hidden="true" />{t.calendar}<ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
