import { AgroNavbar, AgroHeroSection, AgroContentSections, AgroAboutSection, AgroBookingSection, agroTheme } from "@/components/agro"
import { Footer } from "@/components/footer"
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/site"

const seo = {
  path: "/agro",
  title: "Agricultura de precisión y monitoreo de cultivos",
  titleEn: "Precision agriculture and crop monitoring",
  description: "Con NOBU Agro podés seguir tus cultivos durante la campaña, detectar problemas con drones y analizar datos de cada lote para decidir dónde intervenir.",
  keywords: ["agricultura de precisión", "monitoreo de cultivos", "drones agrícolas"],
  image: { url: "/agroImage.jpg", width: 5000, height: 2727, alt: "Campo agrícola al atardecer" },
}

export const metadata = pageMetadata(seo)

const agroJsonLd = {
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
  about: {
    "@type": "Thing",
    name: "Soluciones digitales para el sector agropecuario",
  },
}

export default function AgroPage() {
  return (
    <main
      className="relative z-10 min-h-screen"
      style={{ backgroundColor: agroTheme.cream }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(agroJsonLd),
        }}
      />

      <AgroNavbar />
      <AgroHeroSection />
      <AgroContentSections />
      <div className="h-1" style={{ backgroundColor: agroTheme.olive }} />
      <AgroAboutSection />
      <div className="h-1" style={{ backgroundColor: agroTheme.olive }} />
      <AgroBookingSection />
      <Footer />
    </main>
  )
}
