import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { TerminosCondicionesSection } from "@/components/terminos-condiciones";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/terminos",
  title: "Términos y condiciones de uso de la plataforma",
  titleEn: "Terms and conditions for using the platform",
  description: "Leé las condiciones de uso de la plataforma de NOBU Fintech S.A.S., los derechos del usuario y las disposiciones sobre datos personales y propiedad intelectual.",
  keywords: ["términos y condiciones", "uso de la plataforma", "derechos del usuario"],
});

export default function TerminosPage() {
  return (
    <main className="relative z-10 min-h-screen bg-background">
      <Navbar />
      <TerminosCondicionesSection />
      <div className="h-1 bg-primary" />
      <Footer />
    </main>
  );
}
