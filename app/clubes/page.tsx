import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  ClubesHeroSection,
  ClubesContentSection,
  ClubesPlansSection,
  ClubesBookingSection,
} from "@/components/clubes";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/clubes",
  title: "Software para clubes y gestión de socios",
  titleEn: "Club and membership management software",
  description: "Administrá socios, cuotas, eventos y beneficios de tu club. Desde la app, los socios pueden pagar sus cuotas y comprar productos en el marketplace.",
  keywords: ["software para clubes", "gestión de socios", "cobro de cuotas"],
  image: { url: "/clubBg.png", width: 1920, height: 1080, alt: "Portada de la solución de NOBU para clubes" },
});

export default function ClubesPage() {
  return (
    <main className="relative z-10 min-h-screen bg-background">
      <Navbar />
      <ClubesHeroSection />
      <div className="h-1 bg-primary" />
      <ClubesContentSection />
      <div className="h-1 bg-primary" />
      <ClubesPlansSection />
      <div className="h-1 bg-primary" />
      <ClubesBookingSection />
      <div className="h-1 bg-primary" />
      <Footer />
    </main>
  );
}
