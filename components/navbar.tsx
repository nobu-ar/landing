"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { LanguageSwitcher } from "@/components/language-switcher"
import { NobuLogo } from "@/components/nobu-logo"
import { useLanguage } from "@/lib/i18n/language-context"

const links = [
  { href: "/#inicio", es: "Home", en: "Home" },
  { href: "/quienes-somos", es: "Quiénes somos", en: "About us" },
  { href: "/#contacto", es: "Contacto", en: "Contact" },
  { href: "/servicios", es: "Servicios", en: "Services" },
] as const

export function Navbar({ agro = false }: { agro?: boolean }) {
  const { language } = useLanguage()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [atContact, setAtContact] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const contact = pathname === "/" && document.getElementById("contacto")
    if (!contact) return
    const observer = new IntersectionObserver(([entry]) => setAtContact(entry.isIntersecting), {
      rootMargin: "-18% 0px -35% 0px",
    })
    observer.observe(contact)
    return () => observer.disconnect()
  }, [pathname])

  const current = pathname === "/" ? (atContact ? "/#contacto" : "/#inicio") : pathname
  const surface = agro ? "bg-[#1e4d2f] text-white" : "bg-white text-[#183578]"
  const switcher = <LanguageSwitcher textColor={agro ? "white" : "#183578"} hoverBackgroundColor={agro ? "#ffffff18" : "#edf3ff"} />

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-current/10 ${surface}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false)
          trigger.current?.focus()
        }
      }}
    >
      <nav aria-label={language === "es" ? "Navegación principal" : "Main navigation"} className="site-navigation mx-auto flex h-16 max-w-7xl items-center gap-1.5 px-3 sm:h-[4.5rem] sm:gap-3 sm:px-8 lg:h-20">
        <Link href="/#inicio" onClick={() => setOpen(false)} className="site-brand me-auto flex min-h-11 min-w-11 items-center justify-center rounded-sm focus-visible:outline-2">
          {agro ? (
            <Image src="/svg/nobuAgro.svg" alt="NOBU Agro" width={48} height={48} className="block h-8 w-auto sm:h-9 lg:h-11" />
          ) : (
            <NobuLogo className="block h-8 w-auto sm:h-9 lg:h-11" />
          )}
        </Link>
        <div className="nav-language md:hidden">{switcher}</div>
        <button type="button" ref={trigger} aria-expanded={open} aria-controls="site-links"
          aria-label={language === "es" ? "Menú principal" : "Main menu"}
          className="grid size-11 shrink-0 place-items-center rounded-md focus-visible:outline-2 md:hidden"
          onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <ul id="site-links" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[75dvh] flex-col overflow-y-auto border-b border-current/10 px-4 py-2 shadow-md md:static md:flex md:max-h-none md:flex-row md:gap-1 md:overflow-visible md:border-0 md:p-0 md:shadow-none ${surface}`}>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={() => setOpen(false)}
                aria-current={current === link.href ? (link.href === "/#contacto" ? "location" : "page") : undefined}
                className={`block rounded-md px-4 py-3 text-sm font-semibold focus-visible:outline-2 ${agro ? "hover:bg-white/10 aria-[current]:bg-white/15" : "hover:bg-slate-50 aria-[current]:bg-blue-50 aria-[current]:text-blue-800"}`}>
                {link[language]}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden border-s border-current/15 ps-3 md:block">{switcher}</div>
      </nav>
    </header>
  )
}
