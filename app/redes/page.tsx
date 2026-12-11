import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  RedesHeroSection,
  RedesContentSection,
  RedesPlansSection,
  RedesBookingSection,
} from "@/components/redes";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/redes",
  title: "Análisis de redes sociales y reportes de actividad",
  titleEn: "Social media analytics and activity reports",
  description: "Compará el alcance, las interacciones y el crecimiento de tus perfiles en redes sociales. Recibí informes diarios, semanales o mensuales sobre su actividad.",
  keywords: ["análisis de redes sociales", "métricas de interacción", "reportes de redes"],
  image: { url: "/bigdataBg.png", width: 1920, height: 1080, alt: "Portada de la plataforma de NOBU para análisis de redes" },
});

export default function RedesPage() {
  return (
    <main className="relative z-10 min-h-screen bg-background">
      <Navbar />
      <RedesHeroSection />
      <div className="h-1 bg-primary" />
      <RedesContentSection />
      <div className="h-1 bg-primary" />
      <RedesPlansSection />
      <div className="h-1 bg-primary" />
      <RedesBookingSection />
      <div className="h-1 bg-primary" />
      <Footer />
    </main>
  );
}
