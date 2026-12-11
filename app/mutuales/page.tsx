import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  MutualesHeroSection,
  MutualesContentSection,
  MutualesPlansSection,
  MutualesBookingSection,
} from "@/components/mutuales";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/mutuales",
  title: "Software para mutuales y portal de afiliados",
  titleEn: "Management software and member portals for mutual associations",
  description: "Administrá afiliados, grupos familiares, subsidios y servicios de salud. El portal digital permite a los afiliados hacer trámites y consultar su estado.",
  keywords: ["software para mutuales", "portal de afiliados", "gestión de subsidios"],
  image: { url: "/mutualBg.png", width: 1920, height: 1080, alt: "Portada de la plataforma de NOBU para mutuales" },
});

export default function MutualesPage() {
  return (
    <main className="relative z-10 min-h-screen bg-background">
      <Navbar />
      <MutualesHeroSection />
      <div className="h-1 bg-primary" />
      <MutualesContentSection />
      <div className="h-1 bg-primary" />
      <MutualesPlansSection />
      <div className="h-1 bg-primary" />
      <MutualesBookingSection />
      <div className="h-1 bg-primary" />
      <Footer />
    </main>
  );
}
