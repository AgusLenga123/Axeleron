import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Serif } from "@/components/landing/ui";
import { Marquee } from "@/components/landing/Marquee";
import { Booking } from "@/components/landing/Booking";
import { FAQ } from "@/components/landing/FAQ";
import { StickyCTA } from "@/components/landing/FinalCTA";
import { CallHero } from "@/components/callbots/CallHero";
import { UseCases } from "@/components/callbots/UseCases";
import { VsHuman } from "@/components/callbots/VsHuman";
import { CallProcess } from "@/components/callbots/CallProcess";
import { CallPricing } from "@/components/callbots/CallPricing";
import { CallFinalCTA } from "@/components/callbots/CallFinalCTA";

export const metadata: Metadata = {
  title: "Callbots con IA — Agentes de voz que atienden, confirman y cobran 24/7 | Axeliron",
  description:
    "Callbots con inteligencia artificial para tu negocio: confirmación de turnos, cobranzas, calificación de leads y atención 24/7. Voz natural, integrados a tu agenda, CRM y WhatsApp.",
  keywords: "callbot, agente de voz, IA, inteligencia artificial, cobranzas, confirmación de turnos, call center, atención telefónica, Argentina",
  openGraph: {
    title: "Callbots con IA — Axeliron",
    description: "Agentes de voz con IA que atienden, confirman y cobran 24/7. Integrados a tu agenda, CRM y WhatsApp.",
    type: "website",
    locale: "es_AR",
  },
};

const marqueeItems = [
  "Cobranzas",
  "Confirmación de turnos",
  "Calificación de leads",
  "Atención 24/7",
  "Reservas",
  "Recordatorios",
  "Encuestas",
  "Soporte",
  "Seguimiento post venta",
];

const faqs = [
  {
    q: "¿Se nota que es un bot?",
    a: "Suena natural y entiende interrupciones, pero igual recomendamos que se presente como asistente virtual: genera más confianza. Si la persona pide hablar con alguien del equipo, transfiere la llamada.",
  },
  {
    q: "¿Puede llamar a mis clientes o solo atender?",
    a: "Las dos cosas: atiende llamadas entrantes y hace llamadas salientes (recordatorios, cobranzas, seguimiento de leads). En las salientes respetamos el Registro Nacional No Llame y la normativa de datos personales.",
  },
  {
    q: "¿Se conecta con lo que ya uso?",
    a: "Sí. Lo integramos con tu agenda, tu CRM, planillas, WhatsApp o tu sistema propio vía API, para que consulte y actualice datos durante la llamada.",
  },
  {
    q: "¿Qué número de teléfono usa?",
    a: "Te damos un número nuevo o, según tu proveedor de telefonía, lo conectamos a tu central actual. Lo vemos en la primera reunión.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "Hay una implementación (pago único) y un uso mensual según los minutos de llamadas. Como cada negocio tiene un volumen distinto, te pasamos una cotización clara después de la primera reunión.",
  },
  {
    q: "¿Cuánto tarda en estar funcionando?",
    a: `En general, en ${site.callbots.pilotWeeks} semanas está en producción con un piloto acotado. Depende de las integraciones y de lo rápido que aprobemos juntos el guion y la voz.`,
  },
];

const agenda = [
  "Entendemos qué llamadas te sacan más tiempo",
  "Te mostramos cómo sonaría un callbot para tu caso",
  "Te pasamos una estimación de costos y de ahorro",
  "Sin compromiso: si no es para vos, no pasa nada",
];

export default function CallbotsPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-background text-foreground">
      <CallHero />
      <Marquee items={marqueeItems} label="Llamadas que resuelve un callbot" />
      <UseCases />
      <VsHuman />
      <CallProcess />
      <CallPricing />
      <Booking
        title={
          <>
            Agendá una demo. <Serif className="text-brand">Escuchalo en acción.</Serif>
          </>
        }
        subtitle="Una llamada corta y gratuita para entender tu operación. Salís sabiendo qué llamadas puede resolver un callbot y cuánto te costaría."
        agenda={agenda}
      />
      <FAQ faqs={faqs} />
      <CallFinalCTA />
      <StickyCTA
        summary={
          <>
            <span className="font-semibold">Callbots con IA</span>
            <span className="text-muted-foreground"> · Demo gratis</span>
          </>
        }
        whatsappMessage={site.callbots.whatsappMessage}
        cta="Agendar demo"
      />
    </main>
  );
}
