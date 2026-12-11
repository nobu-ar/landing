import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  AgenciasMarketingHeroSection,
  AgenciasMarketingContentSection,
  AgenciasMarketingPlansSection,
  AgenciasMarketingBookingSection,
} from "@/components/agencias-marketing";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/agencias-marketing",
  title: "Software de gestión para agencias de marketing",
  titleEn: "Management software for marketing agencies",
  description: "Organizá campañas y aprobaciones por cliente. Seguí los indicadores de cada canal y entregá reportes personalizados con la marca de tu agencia.",
  keywords: ["software para agencias", "gestión de campañas", "reportes de marketing"],
  image: { url: "/marketinBg.png", width: 1920, height: 1080, alt: "Portada de la solución de NOBU para agencias de marketing" },
});

export default function AgenciasMarketingPage() {
  return (
    <main className="relative z-10 min-h-screen bg-background">
      <Navbar />
      <AgenciasMarketingHeroSection />
      <div className="h-1 bg-primary" />
      <AgenciasMarketingContentSection />
      <div className="h-1 bg-primary" />
      <AgenciasMarketingPlansSection />
      <div className="h-1 bg-primary" />
      <AgenciasMarketingBookingSection />
      <div className="h-1 bg-primary" />
      <Footer />
    </main>
  );
}
