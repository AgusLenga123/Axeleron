// Eventos a dataLayer (Google Tag Manager) y parámetros de atribución de campañas.
// Todo funciona aunque GTM no esté cargado: los eventos quedan en window.dataLayer y nadie los lee.

declare global {
    interface Window {
        dataLayer?: Record<string, unknown>[];
    }
}

export type AnalyticsEvent =
    | "cta_trial_click"
    | "cta_demo_click"
    | "whatsapp_click"
    | "email_click"
    | "plan_toggle"
    | "video_play"
    | "faq_open"
    | "calendly_booked"
    | "facturacion_waitlist_submit";

export function track(event: AnalyticsEvent, params: Record<string, string | number | boolean | undefined> = {}) {
    if (typeof window === "undefined") return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...params });
}

/* ------------------------------------------------------------------ */
/* Atribución: gclid / gbraid / wbraid / utm_* en una cookie de 90 días */
/* ------------------------------------------------------------------ */

const ATTRIBUTION_COOKIE = "axl_attribution";
const ATTRIBUTION_MAX_AGE = 60 * 60 * 24 * 90; // 90 días, en segundos
const CLICK_IDS = ["gclid", "gbraid", "wbraid"];

type Attribution = Record<string, string>;

function isAttributionParam(key: string) {
    return CLICK_IDS.includes(key) || key.startsWith("utm_");
}

/**
 * Si la URL actual trae parámetros de campaña, los guarda en la cookie (reemplaza los anteriores:
 * gana el último clic de campaña). Si no trae ninguno, la cookie queda como estaba.
 */
export function captureAttribution() {
    if (typeof window === "undefined") return;
    const found: Attribution = {};
    new URLSearchParams(window.location.search).forEach((value, key) => {
        const k = key.toLowerCase();
        if (isAttributionParam(k) && value) found[k] = value.slice(0, 500);
    });
    if (Object.keys(found).length === 0) return;

    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${ATTRIBUTION_COOKIE}=${encodeURIComponent(JSON.stringify(found))}; Max-Age=${ATTRIBUTION_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
}

export function readAttribution(): Attribution {
    if (typeof document === "undefined") return {};
    const raw = document.cookie
        .split("; ")
        .find((c) => c.startsWith(`${ATTRIBUTION_COOKIE}=`))
        ?.slice(ATTRIBUTION_COOKIE.length + 1);
    if (!raw) return {};
    try {
        const parsed: unknown = JSON.parse(decodeURIComponent(raw));
        if (!parsed || typeof parsed !== "object") return {};
        return Object.fromEntries(
            Object.entries(parsed as Record<string, unknown>).filter(
                (entry): entry is [string, string] => isAttributionParam(entry[0]) && typeof entry[1] === "string"
            )
        );
    } catch {
        return {};
    }
}

/** Agrega a la URL los parámetros de atribución guardados (sin pisar los que ya traiga). */
export function withAttribution(url: string): string {
    if (typeof window === "undefined") return url;
    captureAttribution();
    const attribution = readAttribution();
    if (Object.keys(attribution).length === 0) return url;
    try {
        const target = new URL(url, window.location.href);
        for (const [key, value] of Object.entries(attribution)) {
            if (!target.searchParams.has(key)) target.searchParams.set(key, value);
        }
        return target.toString();
    } catch {
        return url;
    }
}
