import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  FinancierasHeroSection,
  FinancierasContentSection,
  FinancierasPlansSection,
  FinancierasBookingSection,
} from "@/components/financieras";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/financieras",
  title: "Software para financieras y gestión de préstamos",
  titleEn: "Loan management software for financial institutions",
  description: "Simulá créditos, evaluá el riesgo y seguí las cuotas de cada préstamo. Consultá reportes de cartera y morosidad para organizar las cobranzas de tu financiera.",
  keywords: ["software para financieras", "simulador de créditos", "gestión de cobranzas"],
  image: { url: "/financieraBg.png", width: 1920, height: 1080, alt: "Portada del software de NOBU para financieras" },
});

export default function FinancierasPage() {
  return (
    <main className="relative z-10 min-h-screen bg-background">
      <Navbar />
      <FinancierasHeroSection />
      <div className="h-1 bg-primary" />
      <FinancierasContentSection />
      <div className="h-1 bg-primary" />
      <FinancierasPlansSection />
      <div className="h-1 bg-primary" />
      <FinancierasBookingSection />
      <div className="h-1 bg-primary" />
      <Footer />
    </main>
  );
}
