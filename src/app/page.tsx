import { site } from "@/lib/site";
import { Serif } from "@/components/landing/ui";
import { Marquee } from "@/components/landing/Marquee";
import { Booking } from "@/components/landing/Booking";
import { FAQ } from "@/components/landing/FAQ";
import { StickyCTA } from "@/components/landing/FinalCTA";
import { StockaHero } from "@/components/stocka/StockaHero";
import { Demos } from "@/components/stocka/Demos";
import { Features } from "@/components/stocka/Features";
import { Audit, NoLimits } from "@/components/stocka/Trust";
import { Plans } from "@/components/stocka/Plans";
import { StockaFinalCTA } from "@/components/stocka/StockaFinalCTA";

const marqueeItems = [
  "Ferreterías",
  "Distribuidoras",
  "Cadenas de locales",
  "Negocios de barrio",
  "Franquicias",
  "Mayoristas",
  "Corralones",
  "Comercios con depósito",
];

const [starter, pro, ultra] = site.stocka.plans;

const faqs = [
  {
    q: "¿Qué planes y precios tienen?",
    a: `Se paga por cantidad de sucursales, no por volumen: ${starter.name} (${starter.branches.toLowerCase()}) US$ ${starter.monthly}/mes, ${pro.name} (${pro.branches.toLowerCase()}) US$ ${pro.monthly}/mes y ${ultra.name} (${ultra.branches.toLowerCase()}) US$ ${ultra.monthly}/mes. Pagando por año sale US$ ${starter.annual}, ${pro.annual} y ${ultra.annual} por mes. Para más de 10 sucursales, Enterprise se arma a medida.`,
  },
  {
    q: "¿Cómo funciona el arqueo ciego?",
    a: "Al cerrar el turno, el cajero declara el efectivo que contó en el cajón sin ver cuánto esperaba el sistema. Cualquier faltante o sobrante queda registrado y le llega como alerta al dueño.",
  },
  {
    q: "¿Qué incluye la prueba gratis de 14 días?",
    a: "Todas las funcionalidades y hasta 3 sucursales, sin cargar tarjeta. Si te sirve, elegís el plan que corresponde a tu cantidad de sucursales.",
  },
  {
    q: "¿Qué es Stocky?",
    a: "Es el agente de IA de Stocka, incluido en todos los planes con créditos mensuales. Responde dudas sobre el sistema y propone operaciones del ERP según tus permisos y sucursales, siempre con tu confirmación en un clic. Las recargas de créditos nunca vencen.",
  },
  {
    q: "¿Se puede borrar una venta mal cobrada?",
    a: "No: nadie puede borrar información crítica, ni siquiera el Admin. Se anula con un contra-asiento automático que reintegra el stock y el efectivo, y queda registrado quién lo hizo, cuándo y por qué.",
  },
  {
    q: "¿Puedo pasar mis datos actuales?",
    a: "Sí. Te ayudamos a cargar tus productos, clientes y proveedores desde tus planillas o tu sistema actual, para que arranques sin empezar de cero.",
  },
];

const agenda = [
  "Entendemos cómo funciona hoy tu negocio y tus sucursales",
  "Te mostramos Stocka con un ejemplo de tu rubro",
  "Te recomendamos el plan según tu cantidad de sucursales",
  "Sin compromiso: si no es para vos, no pasa nada",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-background text-foreground">
      <StockaHero />
      <Marquee items={marqueeItems} label="Rubros para los que sirve Stocka" />
      <Demos />
      <Features />
      <Audit />
      <NoLimits />
      <Plans />
      <Booking
        title={
          <>
            Agendá una demo. <Serif className="text-brand">Mirá Stocka en acción.</Serif>
          </>
        }
        subtitle="Una llamada corta y gratuita. Salís sabiendo cómo quedaría tu comercio en Stocka, qué plan te conviene y cómo arrancar tu prueba de 14 días."
        agenda={agenda}
      />
      <FAQ faqs={faqs} />
      <StockaFinalCTA />
      <StickyCTA
        summary={
          <>
            <span className="font-semibold">Stocka ERP</span>
            <span className="text-muted-foreground"> · 14 días gratis</span>
          </>
        }
        whatsappMessage={site.stocka.whatsappMessage}
        cta="Agendar demo"
      />
    </main>
  );
}
