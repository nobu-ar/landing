import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { ServicesSection } from "@/components/services-section"
import { Footer } from "@/components/footer"
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site"

const SERVICIOS_URL = `${SITE_URL}/servicios`

const SERVICIOS_TITLE =
  "Servicios tecnológicos para empresas | NOBU"

const SERVICIOS_DESCRIPTION =
  "Conocé los servicios de NOBU en staff augmentation, desarrollo a medida, transición de sistemas legacy, auditorías técnicas y tecnología para la industria y el agro."

export const metadata: Metadata = {
  title: {
    absolute: SERVICIOS_TITLE,
  },

  description: SERVICIOS_DESCRIPTION,

  keywords: [
    "servicios Nobu",
    "software empresarial",
    "soluciones digitales",
    "staff augmentation",
    "desarrollo a medida",
    "sistemas legacy",
    "auditorías técnicas",
    "tecnología para la industria y el agro",
    "Argentina",
  ],

  openGraph: {
    title: SERVICIOS_TITLE,
    description: SERVICIOS_DESCRIPTION,
    url: SERVICIOS_URL,
    siteName: SITE_NAME,
    locale: "es_AR",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },

  twitter: {
    card: "summary_large_image",
    title: SERVICIOS_TITLE,
    description: SERVICIOS_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },

  alternates: {
    canonical: SERVICIOS_URL,
  },
}

const serviciosJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: SERVICIOS_TITLE,
  description: SERVICIOS_DESCRIPTION,
  url: SERVICIOS_URL,
  isPartOf: {
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  },
}

export default function ServiciosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviciosJsonLd),
        }}
      />

      <Navbar />
      <ServicesSection />
      <Footer />
    </>
  )
}
