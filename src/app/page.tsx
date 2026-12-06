import { site } from "@/lib/site";
import { Serif } from "@/components/landing/ui";
import { Marquee } from "@/components/landing/Marquee";
import { Booking } from "@/components/landing/Booking";
import { FAQ } from "@/components/landing/FAQ";
import { StickyCTA } from "@/components/landing/FinalCTA";
import { StockaHero } from "@/components/stocka/StockaHero";
import { Features } from "@/components/stocka/Features";
import { Plans } from "@/components/stocka/Plans";
import { Suite } from "@/components/stocka/Suite";
import { StockaFinalCTA } from "@/components/stocka/StockaFinalCTA";

const marqueeItems = [
  "Comercios",
  "Distribuidoras",
  "Ferreterías",
  "Almacenes",
  "Indumentaria",
  "Farmacias",
  "Gastronomía",
  "Mayoristas",
  "Pymes de servicios",
];

const faqs = [
  {
    q: "¿Qué hace la IA de Stocka?",
    a: "Mira tus ventas y tu stock todo el tiempo: te avisa qué reponer, detecta productos que no se venden y responde preguntas sobre tu negocio en lenguaje simple.",
  },
  {
    q: "¿Puedo pasar mis datos actuales?",
    a: "Sí. Te ayudamos a cargar tus productos, clientes y proveedores desde tus planillas o tu sistema actual, para que arranques sin empezar de cero.",
  },
  {
    q: "¿Cuánto tarda en estar funcionando?",
    a: "Depende del tamaño de tu operación. En la demo vemos tu caso y te damos una fecha concreta de puesta en marcha.",
  },
  {
    q: "¿Puedo sumar una landing o un bot después?",
    a: "Sí, cuando quieras. Los armamos nosotros, así toda la tecnología de tu empresa queda en manos de un solo equipo.",
  },
];

const agenda = [
  "Entendemos cómo funciona hoy tu negocio",
  "Te mostramos Stocka con un ejemplo de tu rubro",
  "Te recomendamos el plan que mejor te queda",
  "Sin compromiso: si no es para vos, no pasa nada",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-background text-foreground">
      <StockaHero />
      <Marquee items={marqueeItems} label="Rubros para los que sirve Stocka" />
      <Features />
      <Plans />
      <Suite />
      <Booking
        title={
          <>
            Agendá una demo. <Serif className="text-brand">Mirá Stocka en acción.</Serif>
          </>
        }
        subtitle="Una llamada corta y gratuita. Salís sabiendo cómo quedaría tu negocio en Stocka y qué plan te conviene."
        agenda={agenda}
      />
      <FAQ faqs={faqs} />
      <StockaFinalCTA />
      <StickyCTA
        summary={
          <>
            <span className="font-semibold">Stocka ERP</span>
            <span className="text-muted-foreground"> · Demo gratis</span>
          </>
        }
        whatsappMessage={site.stocka.whatsappMessage}
        cta="Agendar demo"
      />
    </main>
  );
}
