"use client";

import { useEffect } from "react";
import { captureAttribution, track } from "@/lib/analytics";
import { site } from "@/lib/site";
import { trialMode } from "@/lib/trial";

const erpHost = new URL(site.stocka.erpUrl).host;

/** Enlace al ERP de Stocka (erp.stocka.axeliron.com), con o sin parámetros. */
function isErpLink(href: string) {
    try {
        return new URL(href, window.location.href).host === erpHost;
    } catch {
        return false;
    }
}

/** Dónde está el elemento clickeado: data-ubicacion propio o heredado, header, o id de la sección. */
function ubicacionDe(el: Element) {
    const tagged = el.closest<HTMLElement>("[data-ubicacion]");
    if (tagged?.dataset.ubicacion) return tagged.dataset.ubicacion;
    if (el.closest("header")) return "header";
    if (el.closest("footer")) return "footer";
    return el.closest("section[id]")?.id ?? "otro";
}

/**
 * Montado una vez en el layout:
 * - guarda gclid / gbraid / wbraid / utm_* de la URL en la cookie de atribución,
 * - dispara cta_trial_click, cta_demo_click, whatsapp_click y email_click por delegación de clics,
 * - escucha el postMessage de Calendly para calendly_booked.
 */
export function Analytics() {
    useEffect(() => {
        captureAttribution();

        const onClick = (e: MouseEvent) => {
            const target = e.target as Element | null;

            // Prueba gratis: botones con data-cta-trial (TrialCta / TrialLink, o cualquier botón que redirija
            // por JavaScript) y enlaces al ERP. Los accesos "Ingresar" (data-erp-login) son de clientes que ya
            // tienen cuenta: no cuentan como prueba.
            const trial = target?.closest?.("[data-cta-trial]");
            const link = target?.closest?.("a[href]");
            const href = link?.getAttribute("href") ?? "";
            if (trial || (link && isErpLink(href) && !link.hasAttribute("data-erp-login"))) {
                const el = (trial ?? link) as Element;
                track("cta_trial_click", { ubicacion: ubicacionDe(el), modo: trialMode });
                return;
            }
            if (!link) return;

            if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href) || /^whatsapp:\/\//i.test(href)) {
                track("whatsapp_click", { ubicacion: ubicacionDe(link) });
            } else if (/^mailto:/i.test(href)) {
                track("email_click", { ubicacion: ubicacionDe(link) });
            } else if (/(^|\/)#agendar$/.test(href)) {
                track("cta_demo_click", { ubicacion: ubicacionDe(link) });
            }
        };

        const onMessage = (e: MessageEvent) => {
            if (!/^https:\/\/([a-z0-9-]+\.)?calendly\.com$/i.test(e.origin)) return;
            const data = e.data as { event?: unknown } | null;
            if (data && typeof data === "object" && data.event === "calendly.event_scheduled") {
                track("calendly_booked", { pagina: window.location.pathname });
            }
        };

        document.addEventListener("click", onClick, true);
        window.addEventListener("message", onMessage);
        return () => {
            document.removeEventListener("click", onClick, true);
            window.removeEventListener("message", onMessage);
        };
    }, []);

    return null;
}
