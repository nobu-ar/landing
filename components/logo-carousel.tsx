"use client"

import { useLanguage } from "@/lib/i18n/language-context"
import Image from "next/image"

const logos = [
  { name: "Quilmes", src: "/svg/quilmes.svg", width: 300, height: 300 },
  { name: "Total", src: "/svg/total.svg", width: 300, height: 128 },
  { name: "GPX", src: "/svg/gpx.svg", width: 300, height: 235 },
  { name: "ICK", src: "/svg/ick.svg", width: 300, height: 219 },
  { name: "Garantizar", src: "/svg/garantizar.svg", width: 300, height: 300 },
  { name: "Pulfinance", src: "/svg/pulfinance.svg", width: 300, height: 300 },
  { name: "Mudop", src: "/svg/mudop.svg", width: 300, height: 300 },
  { name: "Lanus", src: "/svg/lanus.svg", width: 2083, height: 463 },
  { name: "GymNas", src: "/svg/gymnas.png", width: 225, height: 225 },
  { name: "Santiago Urtubey Catering", src: "/svg/urtubey.png", width: 225, height: 225 },
]

export function LogoCarousel() {
  const { language } = useLanguage()
  const label = language === "es" ? "Empresas" : "Companies"

  return (
    <section aria-label={label} tabIndex={0}
      className="group overflow-x-clip bg-slate-50 py-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-700">
      <div className="logo-marquee-track flex w-max group-hover:[animation-play-state:paused] group-focus-visible:[animation-play-state:paused] motion-reduce:w-full">
        {[false, true].map((duplicate) => (
          <ul key={String(duplicate)} aria-hidden={duplicate || undefined}
            className={`flex min-w-screen shrink-0 items-center justify-around gap-8 pe-8 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:px-6 ${duplicate ? "motion-reduce:hidden" : ""}`}>
            {logos.map((logo) => (
              <li key={logo.name} className="w-28 shrink-0 sm:w-40">
                <Image src={logo.src} alt={duplicate ? "" : logo.name} width={logo.width} height={logo.height}
                  className="block h-auto w-full" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
