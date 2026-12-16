// Datos estructurados (schema.org / JSON-LD). Se arman desde los mismos datos que muestra la página.
import { site } from "./site";

export type Faq = { q: string; a: string };

const orgId = `${site.url}/#organization`;

export function organizationSchema() {
    return {
        "@type": "Organization",
        "@id": orgId,
        name: site.name,
        url: `${site.url}/`,
        logo: `${site.url}/icon.png`,
        description: site.description,
        knowsAbout: site.keywords,
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `Servicios de ${site.name}`,
            itemListElement: site.services.map((s) => ({
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: s.name,
                    description: s.description,
                    ...(s.path ? { url: new URL(s.path, site.url).toString() } : {}),
                    provider: { "@id": orgId },
                },
            })),
        },
        email: site.email,
        contactPoint: {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: `+${site.whatsappNumber}`,
            email: site.email,
            areaServed: "AR",
            availableLanguage: "es",
        },
    };
}

/** Funcionalidades de Stocka para featureList. Solo lo que ya está disponible. */
function stockaFeatureList() {
    return [
        "Multi-sucursal con stock separado por sucursal y depósito",
        "Facturación electrónica ARCA (ex-AFIP): Facturas A, B y C, Padrón CUIT/DNI, lote de Ticket X y Libro IVA Compras",
        "Cobros con Mercado Pago desde el punto de venta",
        "Transferencias entre sucursales con confirmación de recepción",
        "Pedidos y gestión de depósito",
        "Motor de precios: listas de precios, reglas por día y recargos por medio de pago",
        "Promociones y presupuestos",
        "Turnos de caja con arqueo ciego",
        "Cuenta corriente de clientes con límites de crédito por sucursal",
        "Órdenes de compra y proveedores",
        "Gastos simples y recurrentes",
        "Roles del sistema y permisos a medida",
        "Personalización de comprobantes PDF y emails",
        "Auditoría inmutable con contra-asientos",
        "Stocky, agente con inteligencia artificial (Tokens Stocka)",
        "Soporte por WhatsApp y tickets en todos los planes",
        "Ventas, clientes y cajas registradas ilimitados",
    ];
}

export function stockaSoftwareSchema() {
    return {
        "@type": "SoftwareApplication",
        "@id": `${site.url}/#stocka`,
        name: "Stocka",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: `${site.url}/`,
        description:
            "ERP y punto de venta para ferreterías, distribuidoras y cadenas de locales: stock separado por sucursal, facturación electrónica ARCA, Mercado Pago en el POS, precios flexibles, cajas con arqueo ciego y auditoría inmutable.",
        publisher: { "@id": orgId },
        featureList: stockaFeatureList(),
        offers: site.stocka.plans.map((plan) =>
            plan.monthly !== null
                ? {
                      "@type": "Offer",
                      name: `Stocka ${plan.name}`,
                      description: `${plan.branches}. ${plan.quotasSummary}. Precio de referencia por mes con pago mensual; se cobra en ARS vía Mercado Pago.`,
                      price: plan.monthly,
                      priceCurrency: "USD",
                      priceSpecification: {
                          "@type": "UnitPriceSpecification",
                          price: plan.monthly,
                          priceCurrency: "USD",
                          unitText: "MONTH",
                      },
                  }
                : {
                      "@type": "Offer",
                      name: `Stocka ${plan.name}`,
                      description: "Plan a medida. Precio a convenir.",
                  }
        ),
    };
}

export function faqSchema(faqs: Faq[]) {
    return {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
    };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
    return {
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: new URL(item.path, site.url).toString(),
        })),
    };
}

/** Junta varios nodos en un único documento JSON-LD. */
export function graph(...nodes: object[]) {
    return { "@context": "https://schema.org", "@graph": nodes };
}
