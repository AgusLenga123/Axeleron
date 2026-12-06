"use client";

import { motion } from "framer-motion";
import { Check, FlaskConical } from "lucide-react";
import { CtaButton, Reveal, SectionHeading, Serif } from "@/components/landing/ui";

const defaultIncluded = [
    "Diseño del guion y la conversación",
    "Voz a medida de tu marca",
    "Integración con agenda, CRM o WhatsApp",
    "Número de teléfono o conexión a tu central",
    "Derivación a tu equipo con contexto",
    "Transcripciones y reporte mensual",
    "Ajustes continuos según resultados",
    "Soporte por WhatsApp",
];

export type PriceItem = { label: string; detail: string; text: string };

const defaultModel: PriceItem[] = [
    { label: "Implementación", detail: "Pago único", text: "Diseño, integración y puesta en marcha de tu callbot." },
    { label: "Uso mensual", detail: "Según minutos", text: "Pagás por el volumen real de llamadas, sin costos fijos inflados." },
];

export function CallPricing({
    included = defaultIncluded,
    model = defaultModel,
    product = "Callbot a medida",
    subtitle = "Cada negocio tiene un volumen distinto de llamadas. Por eso cotizamos a medida, con números claros desde la primera reunión.",
    pilotText = "Un volumen acotado de llamadas reales para que veas los resultados antes de escalar.",
}: { included?: string[]; model?: PriceItem[]; product?: string; subtitle?: React.ReactNode; pilotText?: string } = {}) {
    return (
        <section id="precio" className="relative scroll-mt-24 overflow-hidden py-20 md:py-28">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/[0.07] blur-[160px]" />

            <div className="container relative mx-auto px-4">
                <SectionHeading
                    eyebrow="Cómo cobramos"
                    title={
                        <>
                            Pagás por lo que usás. <Serif className="text-brand">Nada más.</Serif>
                        </>
                    }
                    subtitle={subtitle}
                />

                <Reveal delay={0.1} className="mx-auto mt-16 max-w-4xl">
                    <div className="border-glow rounded-[28px] bg-gradient-to-b from-surface-2 to-surface">
                        <div className="grid gap-10 p-8 md:grid-cols-[1fr_1.1fr] md:p-12">
                            <div className="flex flex-col">
                                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{product}</p>

                                <div className="mt-6 space-y-3">
                                    {model.map((m, i) => (
                                        <motion.div
                                            key={m.label}
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.15 + i * 0.1 }}
                                            className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4"
                                        >
                                            <div className="flex items-baseline justify-between gap-3">
                                                <span className="text-lg font-semibold tracking-tight">{m.label}</span>
                                                <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">{m.detail}</span>
                                            </div>
                                            <p className="mt-1 text-sm text-muted-foreground">{m.text}</p>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="mt-8 flex flex-col gap-3 md:mt-auto md:pt-10">
                                    <CtaButton href="#agendar" className="h-14 w-full text-base">
                                        Pedir mi cotización
                                    </CtaButton>
                                    <CtaButton href="#faq" variant="ghost" arrow={false} className="h-12 w-full">
                                        Tengo dudas
                                    </CtaButton>
                                </div>
                            </div>

                            <div>
                                <ul className="space-y-3.5">
                                    {included.map((item, i) => (
                                        <motion.li
                                            key={item}
                                            initial={{ opacity: 0, x: 12 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.15 + i * 0.05 }}
                                            className="flex items-center gap-3 text-[15px]"
                                        >
                                            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan">
                                                <Check className="h-3 w-3 text-white" strokeWidth={3} />
                                            </span>
                                            {item}
                                        </motion.li>
                                    ))}
                                </ul>

                                <div className="mt-8 flex gap-4 rounded-2xl border border-lime/20 bg-lime/[0.04] p-5">
                                    <FlaskConical className="h-6 w-6 shrink-0 text-lime" />
                                    <div>
                                        <p className="font-medium">Empezamos con un piloto</p>
                                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                            {pilotText}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
