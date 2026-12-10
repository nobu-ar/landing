import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CompanyIntroSection } from "@/components/company-intro-section"
import { BookingSection } from "@/components/booking-section"
import { Footer } from "@/components/footer"
import type { Metadata } from "next"
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site"
import "./home.css"

const HOME_TITLE =
  "Nobu | Soluciones Digitales, IA y Data para Empresas"

const HOME_DESCRIPTION =
  "Conecta tus procesos, automatiza tareas repetitivas y usa tus datos para tomar decisiones. Descubre qué tecnología necesitas para modernizar tu empresa."

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },

  description: HOME_DESCRIPTION,

  keywords: [
    "Nobu",
    "soluciones digitales",
    "inteligencia artificial",
    "data analytics",
    "automatización empresarial",
    "desarrollo software a medida",
    "software empresarial Argentina",
    "transformación digital",
    "Tucumán",
  ],

  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "es_AR",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },

  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },

  alternates: {
    canonical: SITE_URL,
  },
}

const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description: HOME_DESCRIPTION,
  publisher: {
    "@type": "Organization",
    name: SITE_NAME,
    logo: `${SITE_URL}/nobuBlue.png`,
  },
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webSiteJsonLd),
        }}
      />

      <Navbar />
      <main className="relative z-10 min-h-screen bg-background">
        <HeroSection />
        <div aria-hidden="true" className="home-divider" />
        <CompanyIntroSection />
        <div aria-hidden="true" className="home-divider" />
        <BookingSection />
      </main>
      <Footer />
    </>
  )
}
