"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { CtaButton, Reveal, SectionHeading, Serif } from "@/components/landing/ui";

export function Plans() {
    return (
        <section id="planes" className="relative scroll-mt-24 overflow-hidden py-20 md:py-28">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/10 blur-[160px]" />

            <div className="container relative mx-auto px-4">
                <SectionHeading
                    eyebrow="Planes"
                    title={
                        <>
                            Elegí tu plan. <Serif className="text-brand">Crecé cuando quieras.</Serif>
                        </>
                    }
                    subtitle="Abono mensual, sin letra chica. Empezá con lo que necesitás hoy y cambiá de plan cuando tu negocio crezca."
                />

                <div className="mx-auto mt-16 grid max-w-6xl gap-4 md:grid-cols-3">
                    {site.stocka.plans.map((plan, i) => (
                        <Reveal key={plan.name} delay={i * 0.06} className="h-full">
                            <div
                                className={cn(
                                    "flex h-full flex-col rounded-[28px] p-7 md:p-8",
                                    plan.featured
                                        ? "border-glow bg-gradient-to-b from-surface-2 to-surface"
                                        : "border border-white/[0.08] bg-surface"
                                )}
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{plan.name}</p>
                                    {plan.featured && (
                                        <span className="rounded-full bg-lime/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-lime">Más elegido</span>
                                    )}
                                </div>

                                <div className="mt-5 flex items-baseline gap-2">
                                    {plan.price === null ? (
                                        <span className="text-5xl font-semibold tracking-[-0.05em]">Consultar</span>
                                    ) : (
                                        <>
                                            <span className="text-lg text-muted-foreground">USD</span>
                                            <span className="text-6xl font-semibold tracking-[-0.06em]">{plan.price}</span>
                                            <span className="text-sm text-muted-foreground">/mes</span>
                                        </>
                                    )}
                                </div>
                                <p className="mt-3 text-sm text-muted-foreground">{plan.description}</p>

                                <ul className="mt-7 space-y-3">
                                    {plan.features.map((item, j) => (
                                        <motion.li
                                            key={item}
                                            initial={{ opacity: 0, x: 12 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.15 + j * 0.05 }}
                                            className="flex items-center gap-3 text-[15px]"
                                        >
                                            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan">
                                                <Check className="h-3 w-3 text-white" strokeWidth={3} />
                                            </span>
                                            {item}
                                        </motion.li>
                                    ))}
                                </ul>

                                <div className="mt-auto pt-8">
                                    <CtaButton
                                        href="#agendar"
                                        variant={plan.featured ? "primary" : "ghost"}
                                        arrow={plan.featured}
                                        className="h-12 w-full"
                                    >
                                        Quiero el plan {plan.name}
                                    </CtaButton>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={0.2}>
                    <p className="mt-8 text-center text-sm text-muted-foreground">
                        ¿No sabés cuál elegir? Te recomendamos uno en la demo, según tu negocio.
                    </p>
                </Reveal>
            </div>
        </section>
    );
}
