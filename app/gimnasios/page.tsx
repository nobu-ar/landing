import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  GimnasiosHeroSection,
  GimnasiosContentSection,
  GimnasiosPlansSection,
  GimnasiosBookingSection,
} from "@/components/gimnasios";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/gimnasios",
  title: "Software para gimnasios, membresías y reservas",
  titleEn: "Gym management software for memberships and bookings",
  description: "Organizá las clases, los cupos y el cobro de cuotas de tu gimnasio. Tus socios pueden ver horarios, reservar clases y gestionar su membresía desde el celular.",
  keywords: ["software para gimnasios", "gestión de membresías", "reservas de clases"],
  image: { url: "/gymBg.png", width: 1920, height: 1080, alt: "Portada del sistema de NOBU para gimnasios" },
});

export default function GimnasiosPage() {
  return (
    <main className="relative z-10 min-h-screen bg-background">
      <Navbar />
      <GimnasiosHeroSection />
      <div className="h-1 bg-primary" />
      <GimnasiosContentSection />
      <div className="h-1 bg-primary" />
      <GimnasiosPlansSection />
      <div className="h-1 bg-primary" />
      <GimnasiosBookingSection />
      <div className="h-1 bg-primary" />
      <Footer />
    </main>
  );
}
