// Datos estructurados (schema.org / JSON-LD). Se arman desde los mismos datos que muestra la página.
import { FEATURES } from "./features";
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
        "Multi-sucursal con stock separado por sucursal",
        "Transferencias entre sucursales con confirmación de recepción",
        "Motor de precios: listas de precios, reglas por día y recargos por medio de pago",
        "Turnos de caja con arqueo ciego",
        "Cuenta corriente de clientes con límites de crédito",
        "Auditoría inmutable con contra-asientos",
        "Stocky, asistente con inteligencia artificial",
        "Cajas, productos, clientes, proveedores y ventas ilimitados",
        ...(FEATURES.facturacionElectronica === "disponible" ? ["Facturación electrónica AFIP/ARCA (Facturas A, B y C)"] : []),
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
            "ERP y punto de venta para ferreterías, distribuidoras y cadenas de locales: stock separado por sucursal, precios flexibles, cajas con arqueo ciego y auditoría inmutable.",
        publisher: { "@id": orgId },
        featureList: stockaFeatureList(),
        offers: site.stocka.plans.map((plan) =>
            plan.monthly !== null
                ? {
                      "@type": "Offer",
                      name: `Stocka ${plan.name}`,
                      description: `${plan.branches}. Precio por mes, con pago mensual.`,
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
                      description: `${plan.branches}. Precio a convenir.`,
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
