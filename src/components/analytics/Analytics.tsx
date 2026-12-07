"use client";

import { useEffect } from "react";
import { captureAttribution, track } from "@/lib/analytics";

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
 * - dispara cta_demo_click, whatsapp_click y email_click por delegación de clics,
 * - escucha el postMessage de Calendly para calendly_booked.
 */
export function Analytics() {
    useEffect(() => {
        captureAttribution();

        const onClick = (e: MouseEvent) => {
            const link = (e.target as Element | null)?.closest?.("a[href]");
            if (!link) return;
            const href = link.getAttribute("href") ?? "";

            if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) {
                track("whatsapp_click", { ubicacion: ubicacionDe(link) });
            } else if (href.startsWith("mailto:")) {
                track("email_click", { ubicacion: ubicacionDe(link) });
            } else if (/(^|\/)#agendar$/.test(href) && !link.hasAttribute("data-trial-cta")) {
                // Los botones de prueba (TrialCta) mandan su propio cta_trial_click aunque vayan a #agendar.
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
