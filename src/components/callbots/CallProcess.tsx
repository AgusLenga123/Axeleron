"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BarChart3, MessagesSquare, Plug, Search } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal, SectionHeading, Serif } from "@/components/landing/ui";

export type ProcessStep = { day: string; icon: React.ElementType; title: string; text: string };

const defaultSteps: ProcessStep[] = [
    {
        day: "Día 1",
        icon: Search,
        title: "Diagnóstico",
        text: "Nos contás qué llamadas te sacan más tiempo o te hacen perder plata. Elegimos juntos el caso con más impacto para arrancar.",
    },
    {
        day: "Semana 1",
        icon: MessagesSquare,
        title: "Guion + voz",
        text: "Diseñamos la conversación, elegimos la voz y definimos qué resuelve solo y cuándo deriva a tu equipo. Lo escuchás y lo aprobás.",
    },
    {
        day: `Semana ${site.callbots.pilotWeeks}`,
        icon: Plug,
        title: "Integración + pruebas",
        text: "Lo conectamos a tu agenda, CRM o WhatsApp y lo probamos con casos reales hasta que suene como tiene que sonar.",
    },
    {
        day: "Piloto",
        icon: BarChart3,
        title: "Llamadas reales, resultados medidos",
        text: "Sale a producción con un volumen acotado. Medimos contactos, resoluciones y derivaciones, ajustamos y recién ahí escalamos.",
    },
];

export function CallProcess({
    steps = defaultSteps,
    title = (
        <>
            Tu callbot en producción en <Serif className="text-brand">{site.callbots.pilotWeeks} semanas.</Serif>
        </>
    ),
    subtitle = "Sin proyectos eternos. Empezamos chico, medimos con números reales y crecemos sobre lo que funciona.",
}: { steps?: ProcessStep[]; title?: React.ReactNode; subtitle?: React.ReactNode } = {}) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
    const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section id="proceso" className="relative scroll-mt-24 py-20 md:py-28">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Proceso"
                    title={title}
                    subtitle={subtitle}
                />

                <div ref={ref} className="relative mx-auto mt-20 max-w-3xl">
                    <div className="absolute bottom-6 left-[23px] top-6 w-px bg-white/[0.08] md:left-1/2">
                        <motion.div style={{ height }} className="w-px bg-gradient-to-b from-violet via-cyan to-lime shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
                    </div>

                    <ol className="space-y-12 md:space-y-20">
                        {steps.map((s, i) => (
                            <li key={s.title} className="relative grid grid-cols-[48px_1fr] gap-5 md:grid-cols-2 md:gap-16">
                                <span className="relative z-10 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-surface-2 md:absolute md:left-1/2 md:-translate-x-1/2">
                                    <s.icon className="h-5 w-5 text-cyan" />
                                </span>
                                <Reveal
                                    delay={0.05}
                                    className={i % 2 === 0 ? "md:col-start-1 md:pr-10 md:text-right" : "md:col-start-2 md:pl-10"}
                                >
                                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">{s.day}</p>
                                    <h3 className="mt-2 text-2xl font-semibold tracking-tight">{s.title}</h3>
                                    <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{s.text}</p>
                                </Reveal>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
