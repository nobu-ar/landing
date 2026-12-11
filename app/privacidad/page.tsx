import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PoliticaPrivacidadSection } from "@/components/politica-privacidad";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/privacidad",
  title: "Política de privacidad y tratamiento de datos personales",
  titleEn: "Privacy policy and personal data processing",
  description: "Consultá qué datos personales trata NOBU Fintech S.A.S., para qué los utiliza, cómo gestiona las cookies y cómo podés ejercer tus derechos.",
  keywords: ["política de privacidad", "datos personales", "cookies"],
});

export default function PrivacidadPage() {
  return (
    <main className="relative z-10 min-h-screen bg-background">
      <Navbar />
      <PoliticaPrivacidadSection />
      <div className="h-1 bg-primary" />
      <Footer />
    </main>
  );
}
