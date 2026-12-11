import { Navbar } from "@/components/navbar"
import { ServicesSection } from "@/components/services-section"
import { Footer } from "@/components/footer"
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/site"

const seo = {
  path: "/servicios",
  title: "Servicios tecnológicos y desarrollo de software a medida",
  titleEn: "Technology services and custom software development",
  description: "Sumá especialistas a tu equipo, desarrollá software a medida o modernizá sistemas legacy. Conocé nuestras auditorías técnicas y soluciones para la industria y el agro.",
  keywords: ["staff augmentation", "desarrollo a medida", "sistemas legacy", "auditorías técnicas", "tecnología para la industria y el agro"],
}

export const metadata = pageMetadata(seo)

const serviciosJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: seo.title,
  description: seo.description,
  url: new URL(seo.path, SITE_URL).href,
  isPartOf: {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#sitio-web`,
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
