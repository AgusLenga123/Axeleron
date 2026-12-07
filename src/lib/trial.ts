// Cómo se arranca la prueba gratis de Stocka.
//
// NEXT_PUBLIC_APP_REGISTER_URL vacía (hoy, la app todavía no está online):
//   el CTA dice "Agendar demo gratis" y lleva a la agenda (#agendar).
// NEXT_PUBLIC_APP_REGISTER_URL con la URL de registro de la app:
//   el CTA dice "Probar 14 días gratis" y lleva a esa URL con los parámetros de campaña guardados.
//
// Next.js fija el valor en el build: después de cambiarla hay que volver a compilar.

export const appRegisterUrl = (process.env.NEXT_PUBLIC_APP_REGISTER_URL ?? "").trim();

export type TrialMode = "registro" | "demo";

export const trialMode: TrialMode = appRegisterUrl ? "registro" : "demo";

export const trialLabel = trialMode === "registro" ? "Probar 14 días gratis" : "Agendar demo gratis";

/** Ancla de la sección de agenda con Calendly (está en la home y en las páginas de cada servicio). */
export const demoHref = "#agendar";

/** Las páginas /stocka/* no tienen agenda propia: sus botones llevan a la de la home. */
export function demoHrefFor(pathname: string | null) {
    return pathname?.startsWith("/stocka/") ? `/${demoHref}` : demoHref;
}
