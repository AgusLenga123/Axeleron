"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { CtaButton } from "@/components/landing/ui";
import { track, withAttribution } from "@/lib/analytics";
import { appRegisterUrl, demoHrefFor, trialLabel, trialMode } from "@/lib/trial";

/**
 * Botón único de prueba gratis de Stocka. El texto y el destino dependen de NEXT_PUBLIC_APP_REGISTER_URL
 * (ver src/lib/trial.ts). `ubicacion` identifica el botón en el evento cta_trial_click.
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
    const ref = useRef<HTMLAnchorElement>(null);
    const demoHref = demoHrefFor(usePathname());
    const registro = trialMode === "registro";

    // Con registro: suma gclid/utm guardados a la URL (también sirve para clic con rueda o "abrir en pestaña nueva").
    useEffect(() => {
        if (registro && ref.current) ref.current.href = withAttribution(appRegisterUrl);
    }, [registro]);

    return (
        <CtaButton
            ref={ref}
            href={registro ? appRegisterUrl : demoHref}
            variant={variant}
            arrow={arrow}
            className={className}
            data-trial-cta=""
            onClick={(e) => {
                if (registro) e.currentTarget.href = withAttribution(appRegisterUrl);
                track("cta_trial_click", { ubicacion, modo: trialMode });
            }}
        >
            {trialLabel}
        </CtaButton>
    );
}
