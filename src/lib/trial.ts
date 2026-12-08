// Cómo se arranca la prueba gratis de Stocka.
//
// Por defecto el CTA dice "Iniciar prueba GRATIS" y lleva directo al ERP (site.stocka.erpUrl),
// con los parámetros de campaña guardados (gclid / utm_*).
// NEXT_PUBLIC_APP_REGISTER_URL permite apuntarlo a otra URL (ej. una página de registro específica).
//
// Next.js fija el valor en el build: después de cambiarla hay que volver a compilar.

import { site } from "@/lib/site";

// `||` y no `??`: en GitHub Actions una variable sin cargar llega como string vacío.
export const appRegisterUrl = (process.env.NEXT_PUBLIC_APP_REGISTER_URL || "").trim() || site.stocka.erpUrl;

export type TrialMode = "registro" | "demo";

export const trialMode: TrialMode = appRegisterUrl ? "registro" : "demo";

export const trialLabel = trialMode === "registro" ? "Iniciar prueba GRATIS" : "Agendar demo gratis";

/** Ancla de la sección de agenda con Calendly (está en la home y en las páginas de cada servicio). */
export const demoHref = "#agendar";

/** Las páginas /stocka/* no tienen agenda propia: sus botones llevan a la de la home. */
export function demoHrefFor(pathname: string | null) {
    return pathname?.startsWith("/stocka/") ? `/${demoHref}` : demoHref;
}
