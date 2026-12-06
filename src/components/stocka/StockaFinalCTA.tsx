"use client";

import { CtaButton, Reveal, Serif } from "@/components/landing/ui";

export function StockaFinalCTA() {
    return (
        <section className="relative overflow-hidden px-4 pb-24 md:pb-32">
            <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] border border-white/10 bg-surface px-6 py-20 text-center md:py-28">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.35),transparent_60%)]" />
                <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
                <div className="relative">
                    <h2 className="mx-auto max-w-4xl text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-7xl">
                        Dejá las planillas. <Serif className="text-brand">Pasate a Stocka.</Serif>
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
                        Te mostramos en una demo corta y gratuita cómo quedaría tu negocio adentro.
                    </p>
                    <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <CtaButton href="#agendar" className="h-14 w-full px-8 text-base sm:w-auto">
                            Quiero ver una demo
                        </CtaButton>
                        <CtaButton href="#planes" variant="ghost" arrow={false} className="h-14 w-full px-8 text-base sm:w-auto">
                            Ver planes
                        </CtaButton>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}
