"use client";

import { CalendarCheck, Headset, Landmark, Users } from "lucide-react";
import { Reveal, SectionHeading, Serif } from "@/components/landing/ui";

export type UseCase = { icon: React.ElementType; title: string; text: string; tags: string[] };

const cases: UseCase[] = [
    {
        icon: Landmark,
        title: "Cobranza temprana",
        text: "Recuerda vencimientos, negocia una fecha, registra la promesa de pago y manda el link por WhatsApp. Con buen trato, siempre.",
        tags: ["Financieras", "Fintech", "Servicios"],
    },
    {
        icon: CalendarCheck,
        title: "Confirmación de turnos",
        text: "Confirma, reprograma o cancela turnos y libera el horario en tu agenda. Menos ausencias, menos huecos en el día.",
        tags: ["Clínicas", "Odontólogos", "Estética"],
    },
    {
        icon: Users,
        title: "Calificación de leads",
        text: "Llama a cada consulta a los pocos minutos, hace las preguntas clave y agenda una reunión con tu vendedor.",
        tags: ["Inmobiliarias", "Concesionarias", "Educación"],
    },
    {
        icon: Headset,
        title: "Atención 24/7",
        text: "Responde preguntas frecuentes, toma datos y deriva a una persona cuando el caso lo necesita. Nadie queda en espera.",
        tags: ["Soporte", "Ecommerce", "Servicios"],
    },
];

export function UseCases({
    items = cases,
    title = (
        <>
            Las llamadas que hoy te sacan tiempo, <Serif className="text-brand">resueltas solas.</Serif>
        </>
    ),
    subtitle = "Arrancamos por el caso que más impacto tiene en tu negocio. Cuando funciona, sumamos los demás.",
}: { items?: UseCase[]; title?: React.ReactNode; subtitle?: React.ReactNode } = {}) {
    return (
        <section id="casos" className="relative scroll-mt-24 py-20 md:py-28">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Casos de uso"
                    title={title}
                    subtitle={subtitle}
                />

                <div className="mx-auto mt-16 grid max-w-5xl gap-4 md:grid-cols-2">
                    {items.map((c, i) => (
                        <Reveal
                            key={c.title}
                            delay={(i % 3) * 0.06}
                            className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-surface p-6 md:p-8"
                        >
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(500px_circle_at_50%_0%,rgba(34,211,238,0.10),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                            <div className="relative flex h-full flex-col">
                                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-surface-2">
                                    <c.icon className="h-5 w-5 text-cyan" />
                                </span>
                                <h3 className="mt-5 text-xl font-semibold tracking-tight">{c.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                                <div className="mt-6 flex flex-wrap gap-2 pt-1 md:mt-auto md:pt-6">
                                    {c.tags.map((t) => (
                                        <span key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/55">
                                            {t}
                                        </span>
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
