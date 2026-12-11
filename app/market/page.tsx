import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  MarketHeroSection,
  MarketContentSection,
  MarketPlansSection,
  MarketBookingSection,
} from "@/components/market";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/market",
  title: "Tienda online con gestión de pedidos y pagos",
  titleEn: "Online store with order and payment management",
  description: "Vendé con catálogo, carrito y pagos integrados. Desde el panel de tu tienda podés gestionar pedidos, seguir envíos y notificar a tus clientes.",
  keywords: ["tienda online", "gestión de pedidos", "pagos integrados"],
  image: { url: "/ecommerceBg.png", width: 1920, height: 1080, alt: "Portada de la tienda online de NOBU" },
});

export default function MarketPage() {
  return (
    <main className="relative z-10 min-h-screen bg-background">
      <Navbar />
      <MarketHeroSection />
      <div className="h-1 bg-primary" />
      <MarketContentSection />
      <div className="h-1 bg-primary" />
      <MarketPlansSection />
      <div className="h-1 bg-primary" />
      <MarketBookingSection />
      <div className="h-1 bg-primary" />
      <Footer />
    </main>
  );
}
