// Textos de la facturación electrónica AFIP/ARCA en sus dos estados.
// El estado sale de FEATURES.facturacionElectronica (src/lib/features.ts): cambiándolo ahí se actualiza todo el sitio.
import { FEATURES } from "@/lib/features";

// TODO: fecha estimada de lanzamiento, tal como se lee en una frase (ej. "en marzo de 2027").
// Mientras sea null, el sitio dice "próximamente".
export const FACTURACION_LANZAMIENTO: string | null = null;

const cuando = FACTURACION_LANZAMIENTO ? `se lanza ${FACTURACION_LANZAMIENTO}` : "se lanza próximamente";

/** Página de la facturación electrónica (se crea en el paso 4). */
export const FACTURACION_HREF = "/stocka/facturacion-electronica/";

const copy = {
    proximamente: {
        faqAnswer: `Estamos terminando la integración con AFIP/ARCA para emitir Facturas A, B y C desde el mismo punto de venta; ${cuando}. Mientras tanto, Stocka emite Ticket X interno y podés seguir usando tu facturador actual. Anotate para enterarte del lanzamiento.`,
        homeBlock: {
            title: "Próximamente: facturación electrónica AFIP/ARCA",
            text: "Estamos terminando la integración para emitir Facturas A, B y C desde el mismo cobro del POS. Hoy Stocka emite Ticket X interno y podés seguir con tu facturador actual.",
            cta: "Avisame cuando esté",
        },
        planRowHelp:
            "En desarrollo: Facturas A, B y C de AFIP/ARCA desde el mismo cobro del POS. Hoy Stocka emite Ticket X interno no fiscal.",
    },
    // TODO: revisar estos textos el día del lanzamiento (qué comprobantes, qué planes, qué condiciones).
    disponible: {
        faqAnswer:
            "Sí. Stocka emite Facturas A, B y C de AFIP/ARCA desde el mismo punto de venta: cobrás y facturás en el mismo paso, sin cargar la venta dos veces.",
        homeBlock: {
            title: "Nuevo: facturación electrónica AFIP/ARCA",
            text: "Emití Facturas A, B y C desde el mismo cobro del POS, sin cargar dos veces la venta.",
            cta: "Ver cómo funciona",
        },
        planRowHelp: "Facturas A, B y C de AFIP/ARCA emitidas desde el mismo cobro del POS.",
    },
} as const;

export const facturacionDisponible = FEATURES.facturacionElectronica === "disponible";

export const facturacionCopy = copy[FEATURES.facturacionElectronica];

export const facturacionFaq = {
    q: "¿Stocka hace factura electrónica de AFIP/ARCA?",
    a: facturacionCopy.faqAnswer,
};
