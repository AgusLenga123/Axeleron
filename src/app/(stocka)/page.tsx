import type { Metadata } from "next";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { faqSchema, graph, organizationSchema, stockaSoftwareSchema, type Faq } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { trialMode } from "@/lib/trial";
import { facturacionFaq } from "@/content/facturacion";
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
import { Testimonials } from "@/components/stocka/Testimonials";
import { StockaFinalCTA } from "@/components/stocka/StockaFinalCTA";
import { TrialLink } from "@/components/stocka/TrialCta";

export const metadata: Metadata = pageMetadata({
  path: "/",
  // Facturación electrónica: no va en title ni description mientras FEATURES.facturacionElectronica sea "proximamente".
  title: "Sistema de stock y punto de venta para comercios | Stocka",
  description:
    "ERP y POS para ferreterías, distribuidoras y cadenas: stock por sucursal, arqueo ciego y auditoría inmutable. Probalo 14 días gratis, sin tarjeta.",
  ogTitle: "Stocka — Sistema de stock y punto de venta para comercios",
  ogDescription: "Cajas a prueba de fraude, stock por sucursal y auditoría que nadie puede borrar. Por Axeliron.",
});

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

// Fuente única: la FAQ visible y el JSON-LD FAQPage salen de este array.
// Las preguntas con `a: null` esperan respuesta (TODO) y no se publican ni en la página ni en el JSON-LD.
const faqDrafts: { q: string; a: string | null }[] = [
  {
    q: "¿Qué planes y precios tienen?",
    a: `Se paga por cantidad de sucursales, no por volumen: ${starter.name} (${starter.branches.toLowerCase()}) US$ ${starter.monthly}/mes, ${pro.name} (${pro.branches.toLowerCase()}) US$ ${pro.monthly}/mes y ${ultra.name} (${ultra.branches.toLowerCase()}) US$ ${ultra.monthly}/mes. Pagando por año sale US$ ${starter.annual}, ${pro.annual} y ${ultra.annual} por mes. Para más de 10 sucursales, Enterprise se arma a medida.`,
  },
  {
    // TODO: completar la moneda de cobro (USD, pesos al tipo de cambio X, etc.)
    q: "¿En qué moneda se cobra?",
    a: null,
  },
  {
    q: "¿Sirve para mi rubro?",
    a: "Sí, si vendés en mostrador y manejás stock: Stocka está pensado para ferreterías, distribuidoras, corralones, mayoristas, cadenas de locales y comercios con depósito. Vende por fracción con cantidades decimales (cable por metro, clavos por kilo), maneja listas de precios distintas para gremio y consumidor final y separa el stock de cada sucursal y depósito.",
  },
  {
    q: "¿Qué incluye la prueba gratis de 14 días?",
    a:
      trialMode === "registro"
        ? "Todas las funcionalidades y hasta 3 sucursales, sin cargar tarjeta. Entrás desde el botón «Iniciar prueba GRATIS» y arrancás la prueba. Si te sirve, elegís el plan que corresponde a tu cantidad de sucursales."
        : "Todas las funcionalidades y hasta 3 sucursales, sin cargar tarjeta. Para arrancarla, agendá una demo gratuita: vemos cómo funciona tu negocio y coordinamos el inicio de tu prueba. Si te sirve, elegís el plan que corresponde a tu cantidad de sucursales.",
  },
  {
    q: "¿Cómo funciona el arqueo ciego?",
    a: "Al cerrar el turno, el cajero declara el efectivo que contó en el cajón sin ver cuánto esperaba el sistema. Cualquier faltante o sobrante queda registrado y le llega como alerta al dueño.",
  },
  // Texto según FEATURES.facturacionElectronica (src/content/facturacion.ts)
  facturacionFaq,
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
  {
    // TODO: completar con lo que realmente se puede importar desde Excel (formato, columnas, quién lo hace).
    q: "¿Puedo importar mis productos desde Excel?",
    a: null,
  },
];

const faqs: Faq[] = faqDrafts.filter((f): f is Faq => f.a !== null);

const agenda = [
  "Entendemos cómo funciona hoy tu negocio y tus sucursales",
  "Te mostramos Stocka con un ejemplo de tu rubro",
  "Te recomendamos el plan según tu cantidad de sucursales",
  "Sin compromiso: si no es para vos, no pasa nada",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-background text-foreground">
      <JsonLd data={graph(organizationSchema(), stockaSoftwareSchema(), faqSchema(faqs))} />
      <StockaHero />
      <Marquee items={marqueeItems} label="Rubros para los que sirve Stocka" />
      <Demos />
      <Features />
      <Audit />
      <NoLimits />
      {/* Se muestra solo cuando haya testimonios reales cargados (ver TODO en Testimonials.tsx) */}
      <Testimonials />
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
            <span className="text-muted-foreground"> · 14 días</span>
          </>
        }
        whatsappMessage={site.stocka.whatsappMessage}
        ctaElement={<TrialLink ubicacion="sticky" className="whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-sm font-medium text-black" />}
      />
    </main>
  );
}
