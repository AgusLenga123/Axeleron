"use client";

import { ArrowLeftRight, Calculator, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading, Serif } from "@/components/landing/ui";

type Row = { label: string; value: string; tone?: "neg" | "pos" | "warn" };

const features: {
    n: string;
    tag: string;
    icon: React.ElementType;
    title: string;
    text: string;
    sheet: { title: string; rows: Row[] };
}[] = [
    {
        n: "01",
        tag: "Multi-sucursal",
        icon: ArrowLeftRight,
        title: "Arquitectura multi-sucursal",
        text: "Tu empresa es una sola, pero operás todas tus sucursales y depósitos de forma ordenada. Un catálogo unificado para crear cada producto una sola vez, stock aislado por sucursal y transferencias con confirmación en destino y reintegro automático si llega mercadería rota.",
        sheet: {
            title: "Transferencia #312 · En tránsito",
            rows: [
                { label: "Origen", value: "Casa Central" },
                { label: "Destino", value: "Depósito Norte" },
                { label: "Estado", value: "Pendiente de recepción", tone: "warn" },
            ],
        },
    },
    {
        n: "02",
        tag: "Motor de precios",
        icon: Calculator,
        title: "Motor de precios flexible",
        text: "Listas híbridas con porcentaje general y excepciones puntuales por producto o sucursal, reglas por día de la semana y recargos o descuentos automáticos según el método de pago. El cajero solo escanea y el precio exacto se calcula al instante.",
        sheet: {
            title: "Cadena de cotización",
            rows: [
                { label: "Lista Gremio", value: "−15 %", tone: "neg" },
                { label: "Regla Sábados", value: "+10 %", tone: "pos" },
                { label: "Tarjeta 3 cuotas", value: "+8 %", tone: "pos" },
            ],
        },
    },
    {
        n: "03",
        tag: "Turnos de caja",
        icon: Lock,
        title: "Cajas registradoras a prueba de fraude",
        text: "Con el arqueo ciego, el cajero declara el efectivo físico sin ver lo esperado por el sistema y cualquier faltante dispara una alerta directa al dueño. Los saldos se heredan entre turnos, los retiros exigen motivo y un supervisor puede forzar el cierre si alguien se retiró sin cerrar.",
        sheet: {
            title: "Turno · Caja 1",
            rows: [
                { label: "Heredado turno mañana", value: "$ 20.000,00" },
                { label: "Retiro a fletero", value: "−$ 5.000,00" },
                { label: "Diferencia declarada", value: "−$ 10.000,00", tone: "neg" },
            ],
        },
    },
];

const tones = {
    neg: "text-rose-400",
    pos: "text-lime",
    warn: "text-amber-300",
};

export function Features() {
    return (
        <section id="funciones" className="relative scroll-mt-24 py-20 md:py-28">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Funcionalidades clave"
                    title={
                        <>
                            Control de mostrador y depósito <Serif className="text-brand">integrado.</Serif>
                        </>
                    }
                />

                <div className="mx-auto mt-16 grid max-w-6xl gap-4 lg:grid-cols-3">
                    {features.map((f, i) => (
                        <Reveal
                            key={f.n}
                            delay={i * 0.06}
                            className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-surface p-6 md:p-8"
                        >
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(500px_circle_at_50%_0%,rgba(139,92,246,0.10),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                            <div className="relative flex h-full flex-col">
                                <div className="flex items-center justify-between">
                                    <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-surface-2">
                                        <f.icon className="h-5 w-5 text-cyan" />
                                    </span>
                                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                                        {f.n} · {f.tag}
                                    </span>
                                </div>
                                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{f.title}</h3>
                                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{f.text}</p>

                                <div className="mt-auto pt-7">
                                    <div className="rounded-2xl border border-white/[0.08] bg-background/60">
                                        <p className="border-b border-white/[0.06] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                                            {f.sheet.title}
                                        </p>
                                        <dl className="divide-y divide-white/[0.05] px-4">
                                            {f.sheet.rows.map((r) => (
                                                <div key={r.label} className="flex items-baseline justify-between gap-4 py-2.5 text-sm">
                                                    <dt className="text-white/70">{r.label}</dt>
                                                    <dd className={cn("text-right font-mono tabular-nums", r.tone ? tones[r.tone] : "text-foreground")}>
                                                        {r.value}
                                                    </dd>
                                                </div>
                                            ))}
                                        </dl>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
