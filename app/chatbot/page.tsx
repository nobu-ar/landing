import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  ChatbotHeroSection,
  ChatbotContentSection,
  ChatbotPlansSection,
  ChatbotBookingSection,
} from "@/components/chatbot";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/chatbot",
  title: "Chatbot con IA para ventas y atención al cliente",
  titleEn: "AI chatbot for sales and customer service",
  description: "Respondé consultas las 24 horas y acompañá a tus clientes durante la compra con un chatbot que integra WhatsApp, tu sitio web y las redes sociales.",
  keywords: ["chatbot con IA", "atención al cliente", "ventas por WhatsApp"],
  image: { url: "/chatbotBg.png", width: 1920, height: 1080, alt: "Portada del chatbot de NOBU" },
});

export default function ChatbotPage() {
  return (
    <main className="relative z-10 min-h-screen bg-background">
      <Navbar />
      <ChatbotHeroSection />
      <div className="h-1 bg-primary" />
      <ChatbotContentSection />
      <div className="h-1 bg-primary" />
      <ChatbotPlansSection />
      <div className="h-1 bg-primary" />
      <ChatbotBookingSection />
      <div className="h-1 bg-primary" />
      <Footer />
    </main>
  );
}
