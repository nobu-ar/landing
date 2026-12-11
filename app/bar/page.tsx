import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BarHeroSection, BarContentSection, BarPlansSection, BarBookingSection } from "@/components/bar";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/bar",
  title: "Sistema de punto de venta para bares y restaurantes",
  titleEn: "Point-of-sale software for bars and restaurants",
  description: "Enviá comandas de la mesa a cocina, controlá el inventario y cobrá desde el punto de venta. Tus clientes pueden consultar el menú y reservar desde el celular.",
  keywords: ["sistema POS", "comandas digitales", "software para restaurantes"],
  image: { url: "/barBg.png", width: 1920, height: 1080, alt: "Portada de la solución de NOBU para bares y restaurantes" },
});

export default function BarPage() {
  return (
    <main className="relative z-10 min-h-screen bg-background">
      <Navbar />
      <BarHeroSection />
      <div className="h-1 bg-primary" />
      <BarContentSection />
      <div className="h-1 bg-primary" />
      <BarPlansSection />
      <div className="h-1 bg-primary" />
      <BarBookingSection />
      <div className="h-1 bg-primary" />
      <Footer />
    </main>
  );
}
