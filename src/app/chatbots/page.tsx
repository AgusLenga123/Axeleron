import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Serif } from "@/components/landing/ui";
import { Marquee } from "@/components/landing/Marquee";
import { Booking } from "@/components/landing/Booking";
import { FAQ } from "@/components/landing/FAQ";
import { StickyCTA } from "@/components/landing/FinalCTA";
import { ChatHero } from "@/components/chatbots/ChatHero";
import { ChatUseCases, ChatProcess, ChatPricing } from "@/components/chatbots/ChatSections";
import { CallFinalCTA } from "@/components/callbots/CallFinalCTA";

export const metadata: Metadata = {
  title: "Chatbots con IA — Asistentes que responden, agendan y venden 24/7 | Axeliron",
  description:
    "Chatbots con inteligencia artificial para WhatsApp, Instagram y tu web: atención 24/7, ventas, turnos y soporte. Integrados a tu agenda, stock y CRM.",
  keywords: "chatbot, chatbot con IA, chatbot WhatsApp, asistente virtual, inteligencia artificial, atención al cliente, Instagram, Argentina",
  openGraph: {
    title: "Chatbots con IA — Axeliron",
    description: "Asistentes con IA que responden, agendan y venden 24/7 en WhatsApp, Instagram y tu web.",
    type: "website",
    locale: "es_AR",
  },
};

const marqueeItems = [
  "Ventas por WhatsApp",
  "Turnos",
  "Preguntas frecuentes",
  "Atención 24/7",
  "Instagram",
  "Seguimiento de pedidos",
  "Soporte",
  "Calificación de leads",
  "Reservas",
];

const faqs = [
  {
    q: "¿Responde como una persona?",
    a: "Responde natural y con el tono de tu marca, pero recomendamos que se presente como asistente virtual: genera más confianza. Si el cliente pide hablar con alguien, deriva la conversación.",
  },
  {
    q: "¿En qué canales funciona?",
    a: "WhatsApp, Instagram y el chat de tu web. Puede atender uno o todos a la vez, con la misma información.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "Hay una implementación (pago único) y un uso mensual según el volumen de conversaciones. Te pasamos una cotización clara después de la primera reunión.",
  },
  {
    q: "¿Cuánto tarda en estar funcionando?",
    a: `En general, en ${site.chatbots.pilotWeeks} semanas está en línea con un piloto acotado. Depende de los canales y de las integraciones que necesites.`,
  },
];

const agenda = [
  "Entendemos qué consultas te sacan más tiempo",
  "Te mostramos cómo respondería un chatbot en tu caso",
  "Te pasamos una estimación de costos y de ahorro",
  "Sin compromiso: si no es para vos, no pasa nada",
];

export default function ChatbotsPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-background text-foreground">
      <ChatHero />
      <Marquee items={marqueeItems} label="Conversaciones que resuelve un chatbot" />
      <ChatUseCases />
      <ChatProcess />
      <ChatPricing />
      <Booking
        title={
          <>
            Agendá una demo. <Serif className="text-brand">Probalo en acción.</Serif>
          </>
        }
        subtitle="Una llamada corta y gratuita para entender tus consultas. Salís sabiendo qué puede resolver un chatbot y cuánto te costaría."
        agenda={agenda}
      />
      <FAQ faqs={faqs} />
      <CallFinalCTA
        title="Cada mensaje sin responder es"
        accent="una venta que se enfría."
        body="Mirá en una demo corta y gratuita cómo respondería un chatbot en tu negocio."
      />
      <StickyCTA
        summary={
          <>
            <span className="font-semibold">Chatbots con IA</span>
            <span className="text-muted-foreground"> · Demo gratis</span>
          </>
        }
        whatsappMessage={site.chatbots.whatsappMessage}
        cta="Agendar demo"
      />
    </main>
  );
}
