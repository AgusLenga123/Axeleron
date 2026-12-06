"use client";

import Link from "next/link";
import { ArrowUpRight, Boxes, LayoutTemplate, MessagesSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading, Serif } from "@/components/landing/ui";

const pieces = [
    {
        step: "Captá",
        icon: LayoutTemplate,
        title: "Landing",
        text: "Una web que convierte visitas en consultas.",
        links: [{ label: "Ver landings", href: "/landings/" }],
    },
    {
        step: "Atendé",
        icon: MessagesSquare,
        title: "Chatbot / Callbot",
        text: "Responde mensajes y llamadas 24/7 con IA.",
        links: [
            { label: "Ver chatbots", href: "/chatbots/" },
            { label: "Ver callbots", href: "/callbots/" },
        ],
    },
    {
        step: "Gestioná",
        icon: Boxes,
        title: "Stocka ERP",
        text: "Cada venta, cliente y producto, en un solo sistema.",
        links: [{ label: "Ver planes", href: "#planes" }],
        core: true,
    },
];

export function Suite() {
    return (
        <section id="suite" className="relative scroll-mt-24 py-20 md:py-28">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Suite completa"
                    title={
                        <>
                            Stocka es el centro. <Serif className="text-brand">Sumale lo que falta.</Serif>
                        </>
                    }
                    subtitle="Complementalo con una landing y un chatbot o callbot, y tu pyme tiene toda su tecnología resuelta con un solo equipo."
                />

                <div className="relative mx-auto mt-16 grid max-w-5xl gap-4 md:grid-cols-3">
                    {/* Conector entre las piezas */}
                    <div className="pointer-events-none absolute left-[16%] right-[16%] top-[52px] hidden h-px bg-gradient-to-r from-white/10 via-cyan/50 to-lime/60 md:block" />

                    {pieces.map((p, i) => (
                        <Reveal key={p.title} delay={i * 0.08} className="h-full">
                            <div
                                className={cn(
                                    "relative flex h-full flex-col rounded-3xl p-6 md:p-7",
                                    p.core ? "border-glow bg-gradient-to-b from-surface-2 to-surface" : "border border-white/[0.08] bg-surface"
                                )}
                            >
                                <div className="flex items-center justify-between">
                                    <span
                                        className={cn(
                                            "relative z-10 grid h-12 w-12 place-items-center rounded-2xl border",
                                            p.core ? "border-lime/30 bg-lime/10" : "border-white/10 bg-surface-2"
                                        )}
                                    >
                                        <p.icon className={cn("h-5 w-5", p.core ? "text-lime" : "text-cyan")} />
                                    </span>
                                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                                        {i + 1}. {p.step}
                                    </span>
                                </div>
                                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{p.title}</h3>
                                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
                                <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6">
                                    {p.links.map((l) => (
                                        <Link
                                            key={l.href}
                                            href={l.href}
                                            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/90 transition-colors hover:text-cyan"
                                        >
                                            {l.label} <ArrowUpRight className="h-4 w-4" />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
