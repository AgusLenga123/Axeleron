"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { CtaButton } from "@/components/landing/ui";
import { withAttribution } from "@/lib/analytics";
import { appRegisterUrl, demoHrefFor, trialLabel, trialMode } from "@/lib/trial";

/**
 * Destino y clic de un botón de prueba gratis. Con registro suma gclid/utm guardados a la URL
 * (también sirve para clic con rueda o "abrir en pestaña nueva").
 */
function useTrialLink(ubicacion: string) {
    const ref = useRef<HTMLAnchorElement>(null);
    const demoHref = demoHrefFor(usePathname());
    const registro = trialMode === "registro";

    useEffect(() => {
        if (registro && ref.current) ref.current.href = withAttribution(appRegisterUrl);
    }, [registro]);

    return {
        ref,
        href: registro ? appRegisterUrl : demoHref,
        // El evento cta_trial_click lo dispara Analytics (delegación de clics) a partir de estos atributos.
        "data-cta-trial": "",
        "data-ubicacion": ubicacion,
        onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
            if (registro) e.currentTarget.href = withAttribution(appRegisterUrl);
        },
    };
}

/**
 * Botón único de prueba gratis de Stocka. El texto y el destino salen de src/lib/trial.ts.
 * `ubicacion` identifica el botón en el evento cta_trial_click.
 */
export function TrialCta({
    ubicacion,
    variant = "primary",
    arrow = true,
    className,
}: {
    ubicacion: string;
    variant?: "primary" | "ghost";
    arrow?: boolean;
    className?: string;
}) {
    const link = useTrialLink(ubicacion);
    return (
        <CtaButton {...link} variant={variant} arrow={arrow} className={className}>
            {trialLabel}
        </CtaButton>
    );
}

/** Mismo destino que TrialCta, como enlace sin estilos de botón (para barras compactas). */
export function TrialLink({ ubicacion, className, children }: { ubicacion: string; className?: string; children?: React.ReactNode }) {
    const link = useTrialLink(ubicacion);
    return (
        <a {...link} className={className}>
            {children ?? trialLabel}
        </a>
    );
}
