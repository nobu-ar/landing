import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CompanyIntroSection } from "@/components/company-intro-section"
import { BookingSection } from "@/components/booking-section"
import { Footer } from "@/components/footer"
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/site"
import "./home.css"

const seo = {
  path: "/",
  title: "Diagnóstico tecnológico para pymes y empresas en crecimiento",
  titleEn: "Technology assessments for small and growing businesses",
  description: "Visitamos tu empresa, analizamos cómo trabaja tu equipo y te entregamos un plan de acción. Con el presupuesto en mano, vos decidís qué mejoras implementar.",
  keywords: ["diagnóstico tecnológico", "tecnología para pymes", "análisis de procesos"],
}

export const metadata = pageMetadata(seo)

const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#sitio-web`,
  name: SITE_NAME,
  url: SITE_URL,
  description: seo.description,
  publisher: { "@id": `${SITE_URL}/#organizacion` },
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
