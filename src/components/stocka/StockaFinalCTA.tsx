"use client";

import { site } from "@/lib/site";
import { trialMode } from "@/lib/trial";
import { CtaButton, Reveal, Serif } from "@/components/landing/ui";
import { TrialCta } from "@/components/stocka/TrialCta";

export function StockaFinalCTA() {
    return (
        <section className="relative overflow-hidden px-4 pb-24 md:pb-32">
            <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] border border-white/10 bg-surface px-6 py-20 text-center md:py-28">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.35),transparent_60%)]" />
                <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
                <div className="relative">
                    <h2 className="mx-auto max-w-4xl text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-7xl">
                        {trialMode === "registro" ? (
                            <>
                                Empezá hoy <Serif className="text-brand">sin cargar tarjeta.</Serif>
                            </>
                        ) : (
                            <>
                                Agendá tu demo y probalo <Serif className="text-brand">sin cargar tarjeta.</Serif>
                            </>
                        )}
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
                        {site.stocka.trialDays} días de prueba con todas las funciones, hasta {site.stocka.trial.branches} sucursales, {site.stocka.trial.registers} cajas abiertas a la vez y {site.stocka.trial.users} usuarios.
                    </p>
                    <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <TrialCta ubicacion="cta_final" className="h-14 w-full px-8 text-base sm:w-auto" />
                        <CtaButton href="#planes" variant="ghost" arrow={false} className="h-14 w-full px-8 text-base sm:w-auto">
                            Ver planes
                        </CtaButton>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}
