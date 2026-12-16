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
  title: "Sistema de stock y punto de venta para comercios | Stocka",
  description:
    "ERP y POS para ferreterías, distribuidoras y cadenas: stock por sucursal, factura ARCA, arqueo ciego y auditoría inmutable. Probalo 30 días gratis, sin tarjeta.",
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
const { trialDays, trial, annualDiscountPercent } = site.stocka;

// Fuente única: la FAQ visible y el JSON-LD FAQPage salen de este array.
// Las preguntas con `a: null` esperan respuesta (TODO) y no se publican ni en la página ni en el JSON-LD.
const faqDrafts: { q: string; a: string | null }[] = [
  {
    q: "¿Qué planes y precios tienen?",
    a: `Se paga por cantidad de sucursales, no por volumen de ventas: ${starter.name} (${starter.branches.toLowerCase()}) US$ ${starter.monthly}/mes, ${pro.name} (${pro.branches.toLowerCase()}) US$ ${pro.monthly}/mes y ${ultra.name} (${ultra.branches.toLowerCase()}) US$ ${ultra.monthly}/mes. Pagando por año tenés ${annualDiscountPercent} % OFF: US$ ${starter.annual}, ${pro.annual} y ${ultra.annual} por mes. Si necesitás más, Enterprise se arma 100 % a medida.`,
  },
  {
    q: "¿En qué moneda se cobra?",
    a: "Los precios están en dólares como referencia, pero se cobran en pesos argentinos (ARS) vía Mercado Pago, a la cotización vigente de DólarHoy (el valor más alto entre compra y venta).",
  },
  {
    q: "¿Sirve para mi rubro?",
    a: "Sí, si vendés en mostrador y manejás stock: Stocka está pensado para ferreterías, distribuidoras, corralones, mayoristas, cadenas de locales y comercios con depósito. Vende por fracción con cantidades decimales (cable por metro, clavos por kilo), maneja listas de precios distintas para gremio y consumidor final y separa el stock de cada sucursal y depósito.",
  },
  {
    q: `¿Qué incluye la prueba gratis de ${trialDays} días?`,
    a:
      `Todas las funciones, sin cargar tarjeta: hasta ${trial.branches} sucursales, ${trial.registers} cajas abiertas a la vez, ${trial.users} usuarios, ${trial.skus} productos, ${trial.priceLists} listas de precios y ${trial.tokens} Tokens Stocka para Stocky. ` +
      (trialMode === "registro"
        ? "Entrás desde el botón «Iniciar prueba GRATIS» y arrancás la prueba. Si te sirve, elegís el plan que corresponde a tu cantidad de sucursales."
        : "Para arrancarla, agendá una demo gratuita: vemos cómo funciona tu negocio y coordinamos el inicio de tu prueba. Si te sirve, elegís el plan que corresponde a tu cantidad de sucursales."),
  },
  {
    q: "¿Cómo funciona el arqueo ciego?",
    a: "Al cerrar el turno, el cajero declara el efectivo que contó en el cajón sin ver cuánto esperaba el sistema. Cualquier faltante o sobrante queda registrado y le llega como alerta al dueño.",
  },
  facturacionFaq,
  {
    q: "¿Qué es Stocky?",
    a: `Es el agente de IA de Stocka, con la misma potencia en todos los planes. Responde dudas sobre el sistema y propone operaciones del ERP según tus permisos y sucursales, siempre con tu confirmación en un clic. Cada plan trae Tokens Stocka mensuales (${starter.tokensLabel} en ${starter.name}, ${pro.tokensLabel} en ${pro.name} y ${ultra.tokensLabel} en ${ultra.name}) y podés recargar desde US$ ${site.stocka.tokenTopUpFrom}, sin vencimiento.`,
  },
  {
    q: "¿Qué soporte tengo?",
    a: "En todos los planes tenés soporte por WhatsApp dedicado y tickets desde el mismo sistema.",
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
      <Testimonials />
      <Plans />
      <Booking
        title={
          <>
            Agendá una demo. <Serif className="text-brand">Mirá Stocka en acción.</Serif>
          </>
        }
        subtitle={`Una llamada corta y gratuita. Salís sabiendo cómo quedaría tu comercio en Stocka, qué plan te conviene y cómo arrancar tu prueba de ${trialDays} días.`}
        agenda={agenda}
      />
      <FAQ faqs={faqs} />
      <StockaFinalCTA />
      <StickyCTA
        summary={
          <>
            <span className="font-semibold">Stocka ERP</span>
            <span className="text-muted-foreground"> · {trialDays} días gratis</span>
          </>
        }
        whatsappMessage={site.stocka.whatsappMessage}
        ctaElement={<TrialLink ubicacion="sticky" className="whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-sm font-medium text-black" />}
      />
    </main>
  );
}
