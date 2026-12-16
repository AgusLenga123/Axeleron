// Textos de la facturación electrónica ARCA (ex-AFIP) de Stocka.
// Disponible en todos los planes: ARCA básico en Starter y ARCA avanzado desde Pro.

/** Página de la facturación electrónica. */
export const FACTURACION_HREF = "/stocka/facturacion-electronica/";

export const facturacionCopy = {
    homeBlock: {
        title: "Facturación electrónica ARCA (ex-AFIP), incluida en todos los planes",
        text: "Emití Facturas A, B y C desde el mismo cobro del POS, sin cargar dos veces la venta. Desde Pro sumás Padrón CUIT/DNI, facturación en lote de Ticket X y Libro IVA Compras.",
        cta: "Ver cómo funciona",
    },
    planRowHelp:
        "Facturas A, B y C de ARCA (ex-AFIP) desde el mismo cobro del POS. Desde Pro: ARCA avanzado con consulta al Padrón por CUIT/DNI, facturación en lote de Ticket X y Libro IVA Compras.",
} as const;

export const facturacionFaq = {
    q: "¿Stocka hace factura electrónica de ARCA (ex-AFIP)?",
    a: "Sí, en todos los planes. Emitís Facturas A, B y C de ARCA desde el mismo cobro del punto de venta, sin cargar la venta dos veces. Starter incluye ARCA básico; desde Pro sumás ARCA avanzado: consulta al Padrón por CUIT/DNI, facturación en lote de Ticket X y Libro IVA Compras.",
};
