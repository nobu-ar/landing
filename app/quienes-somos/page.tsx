import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"
import { LogoCarousel } from "@/components/logo-carousel"
import { Navbar } from "@/components/navbar"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  path: "/quienes-somos",
  title: "Quiénes somos y cómo trabajamos con las pymes",
  titleEn: "Who we are and how we work with small and medium-sized businesses",
  description: "Conocé al equipo de NOBU, su misión y su visión. Diseñamos soluciones con quienes las usan y las probamos en el trabajo diario de cada empresa.",
  keywords: ["equipo NOBU", "misión y visión", "tecnología para pymes"],
})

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
