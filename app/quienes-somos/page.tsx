import type { Metadata } from "next"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"
import { LogoCarousel } from "@/components/logo-carousel"
import { Navbar } from "@/components/navbar"
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site"

const title = "Quiénes somos | NOBU"
const description = "Conocé a NOBU y cómo trabajamos con empresas para mejorar sus procesos y desarrollar soluciones tecnológicas a medida."
const url = `${SITE_URL}/quienes-somos`

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: SITE_NAME, images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title, description, images: [DEFAULT_OG_IMAGE] },
}

export default function QuienesSomosPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 sm:pt-[4.5rem] lg:pt-20">
        <AboutSection />
        <LogoCarousel />
      </main>
      <Footer />
    </>
  )
}
