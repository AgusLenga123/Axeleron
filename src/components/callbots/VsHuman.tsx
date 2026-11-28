"use client";

import { AudioLines, Check, FileText, Minus, PhoneForwarded, Plug, ShieldCheck, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading, Serif } from "@/components/landing/ui";

const features = [
    { icon: AudioLines, title: "Voz natural", text: "Habla con el acento y el tono de tu marca, entiende interrupciones y responde sin pausas robóticas." },
    { icon: Plug, title: "Conectado a tus sistemas", text: "Agenda, CRM, planillas, WhatsApp o tu sistema propio. Consulta datos y los actualiza durante la llamada." },
    { icon: PhoneForwarded, title: "Deriva a una persona", text: "Si el cliente lo pide o el caso se complica, transfiere la llamada a tu equipo con el contexto ya cargado." },
    { icon: FileText, title: "Cada llamada registrada", text: "Transcripción, resumen y resultado de cada conversación, para medir y mejorar todos los meses." },
    { icon: Workflow, title: "Voz + WhatsApp", text: "Lo que se acuerda por teléfono se confirma por escrito: links de pago, turnos, direcciones y recordatorios." },
    { icon: ShieldCheck, title: "En regla", text: "Llamadas salientes respetando el Registro Nacional No Llame y la normativa de protección de datos personales." },
];

const rows: { label: string; them: string | boolean; us: string | boolean }[] = [
    { label: "Disponibilidad", them: "Horario de oficina", us: "24/7, feriados incluidos" },
    { label: "Llamadas simultáneas", them: "1 por operador", us: "Las que necesites" },
    { label: "Tiempo hasta llamar a un lead", them: "Horas o días", us: "Minutos" },
    { label: "Temporada alta", them: "Contratar y capacitar", us: "Escala solo" },
    { label: "Registro y métricas de cada llamada", them: false, us: true },
    { label: "Casos complejos atendidos por una persona", them: true, us: true },
];

export function VsHuman() {
    return (
        <section className="relative py-20 md:py-28">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Cómo funciona"
                    title={
                        <>
                            No es un contestador. <Serif className="text-brand">Es parte de tu equipo.</Serif>
                        </>
                    }
                    subtitle="Diseñamos cada callbot a medida de tu negocio: qué dice, qué puede resolver solo y cuándo le pasa la llamada a una persona."
                />

                <div className="mx-auto mt-16 grid max-w-6xl gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((f, i) => (
                        <Reveal key={f.title} delay={(i % 3) * 0.06} className="flex gap-4">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan/10">
                                <f.icon className="h-5 w-5 text-cyan" />
                            </span>
                            <div>
                                <h3 className="text-lg font-semibold tracking-tight">{f.title}</h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={0.1} className="mx-auto mt-20 max-w-4xl">
                    <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-surface">
                        <div className="grid grid-cols-[1.4fr_1fr_1fr] border-b border-white/[0.06] px-5 py-4 text-xs font-medium uppercase tracking-wider text-muted-foreground md:px-8">
                            <span />
                            <span className="text-center">Solo operadores</span>
                            <span className="text-center text-foreground">Con callbot</span>
                        </div>
                        {rows.map((r) => (
                            <div
                                key={r.label}
                                className="grid grid-cols-[1.4fr_1fr_1fr] items-center gap-2 border-b border-white/[0.04] px-5 py-4 text-sm last:border-0 md:px-8"
                            >
                                <span className="text-white/75">{r.label}</span>
                                <Cell value={r.them} />
                                <Cell value={r.us} highlight />
                            </div>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

function Cell({ value, highlight }: { value: string | boolean; highlight?: boolean }) {
    if (typeof value === "boolean") {
        return (
            <span className="flex justify-center">
                {value ? (
                    <span className={cn("grid h-6 w-6 place-items-center rounded-full", highlight ? "bg-cyan/15 text-cyan" : "bg-white/[0.06] text-white/50")}>
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                ) : (
                    <Minus className="h-4 w-4 text-white/25" />
                )}
            </span>
        );
    }
    return <span className={cn("text-center", highlight ? "font-semibold text-foreground" : "text-white/45")}>{value}</span>;
}
