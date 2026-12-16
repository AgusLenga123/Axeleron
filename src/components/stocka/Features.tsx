"use client";

import Link from "next/link";
import { ArrowLeftRight, ArrowRight, Calculator, FileText, Lock } from "lucide-react";
import { FACTURACION_HREF, facturacionCopy } from "@/content/facturacion";
import { stockaPagePath, stockaPages } from "@/content/stocka-pages";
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
        title: "Stock separado por sucursal",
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
        title: "Listas de precios mayorista y minorista",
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
        title: "Arqueo de caja ciego, a prueba de fraude",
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

/** Otros módulos incluidos (ver la comparativa de planes para el detalle por plan). */
const moreModules = [
    "Facturación ARCA",
    "Mercado Pago en el POS",
    "Pedidos y depósito",
    "Promociones",
    "Presupuestos",
    "Compras y proveedores",
    "Gastos simples y recurrentes",
    "Roles y permisos a medida",
    "PDF y emails personalizados",
    "Stocky IA",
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
                            Control de stock <span className="whitespace-nowrap">multi-sucursal,</span> <Serif className="text-brand">caja y cuenta corriente.</Serif>
                        </>
                    }
                    subtitle="Stock por sucursal, listas de precios mayorista y minorista, arqueo de caja y cuenta corriente de clientes con límites de crédito, en un mismo sistema."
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

                <Reveal delay={0.1} className="mx-auto mt-4 max-w-6xl">
                    <div className="flex flex-col gap-5 rounded-3xl border border-white/[0.08] bg-surface p-6 md:flex-row md:items-center md:justify-between md:p-7">
                        <div className="flex items-start gap-4">
                            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-surface-2">
                                <FileText className="h-5 w-5 text-cyan" />
                            </span>
                            <div>
                                <h3 className="text-lg font-semibold tracking-tight">{facturacionCopy.homeBlock.title}</h3>
                                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">{facturacionCopy.homeBlock.text}</p>
                            </div>
                        </div>
                        <Link
                            href={FACTURACION_HREF}
                            className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-5 text-sm font-medium text-foreground transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                        >
                            {facturacionCopy.homeBlock.cta}
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </div>
                </Reveal>

                <Reveal delay={0.12} className="mx-auto mt-4 max-w-6xl">
                    <div className="rounded-3xl border border-white/[0.08] bg-surface p-6 md:p-7">
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">También incluye</p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {moreModules.map((m) => (
                                <li key={m} className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-white/85">
                                    {m}
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>

                <Reveal delay={0.15} className="mx-auto mt-8 max-w-6xl">
                    <p className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                        <span>Más sobre Stocka:</span>
                        {stockaPages.map((p) => (
                            <Link
                                key={p.slug}
                                href={stockaPagePath(p.slug)}
                                className="text-foreground underline decoration-white/25 underline-offset-4 hover:decoration-cyan"
                            >
                                {p.navLabel}
                            </Link>
                        ))}
                    </p>
                </Reveal>
            </div>
        </section>
    );
}
