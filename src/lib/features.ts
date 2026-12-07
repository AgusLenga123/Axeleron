// Estado de las funcionalidades de Stocka que todavía no están disponibles.
// El día del lanzamiento se cambia acá y se actualiza todo el sitio (textos, badges, FAQ, JSON-LD, CTAs).

export type FeatureStatus = "proximamente" | "disponible";

export const FEATURES = {
    /** Facturación electrónica AFIP/ARCA (Facturas A, B y C). Hoy Stocka emite Ticket X interno no fiscal. */
    facturacionElectronica: "proximamente" as FeatureStatus,
};
