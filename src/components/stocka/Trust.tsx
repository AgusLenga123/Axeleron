"use client";

import { Package, Receipt, Store, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { Eyebrow, Reveal, SectionHeading, Serif } from "@/components/landing/ui";

const ledger = [
    { step: 1, move: "Venta #4821", detail: "Lucía M. · Caja 2 · Casa Central", amount: "$ 60.346" },
    { step: 2, move: "Error", detail: "Se cobró de más al cliente", amount: "—", tone: "warn" },
    { step: 3, move: "Anulación", detail: "Supervisor · motivo registrado · reintegra stock y caja", amount: "−$ 60.346", tone: "void" },
    { step: 4, move: "Venta correcta #4822", detail: "Lucía M. · Caja 2 · Casa Central", amount: "$ 58.900", tone: "ok" },
] as const;

/** Auditoría inmutable: "Nada se borra. Nada se esconde." */
export function Audit() {
    return (
        <section className="relative py-20 md:py-28">
            <div className="container mx-auto px-4">
                {/* grid-cols-1: sin esto la tabla (min 540px) ensancha la columna y la sección se sale de la pantalla en celular */}
                <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
                    <div>
                        <Reveal>
                            <Eyebrow>Auditoría inmutable</Eyebrow>
                        </Reveal>
                        <Reveal delay={0.05}>
                            <h2 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.035em] md:text-6xl">
                                Nada se borra. <Serif className="text-brand">Nada se esconde.</Serif>
                            </h2>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                                En Stocka nadie puede borrar información crítica, ni siquiera el Admin. Si un empleado cobra mal, la venta original no
                                desaparece: el sistema genera un <span className="text-foreground">contra-asiento automático</span> que reintegra el stock y
                                el efectivo, dejando el rastro completo con quién, cuándo y por qué.
                            </p>
                        </Reveal>
                    </div>

                    <Reveal delay={0.1}>
                        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-surface">
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[540px] text-left text-sm">
                                    <thead>
                                        <tr className="border-b border-white/[0.06] font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                                            <th className="px-5 py-3 font-normal">Paso</th>
                                            <th className="px-3 py-3 font-normal">Movimiento</th>
                                            <th className="px-3 py-3 font-normal">Detalle registrado</th>
                                            <th className="px-5 py-3 text-right font-normal">Importe</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/[0.05]">
                                        {ledger.map((row) => {
                                            const tone = "tone" in row ? row.tone : undefined;
                                            return (
                                                <tr key={row.step} className={cn(tone === "void" && "bg-white/[0.02] text-muted-foreground")}>
                                                    <td className="px-5 py-4 font-mono tabular-nums text-muted-foreground">{row.step}</td>
                                                    <td
                                                        className={cn(
                                                            "px-3 py-4 font-medium",
                                                            tone === "warn" && "text-amber-300",
                                                            tone === "void" && "text-muted-foreground line-through decoration-white/40",
                                                            tone === "ok" && "text-lime"
                                                        )}
                                                    >
                                                        {row.move}
                                                    </td>
                                                    <td className="px-3 py-4 text-white/65">{row.detail}</td>
                                                    <td
                                                        className={cn(
                                                            "whitespace-nowrap px-5 py-4 text-right font-mono tabular-nums",
                                                            tone === "void" ? "text-rose-400" : "text-foreground"
                                                        )}
                                                    >
                                                        {row.amount}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

const unlimited = [
    { icon: Receipt, title: "Ventas y comprobantes", text: "Vendé todo el día sin cuotas ni límites de tickets o facturas emitidas." },
    { icon: Users, title: "Clientes y cuentas corrientes", text: "Sin tope en tu cartera de clientes ni en los saldos que llevás a cuenta." },
    { icon: Package, title: "Proveedores y compras", text: "Desde el plan Pro, registrá todos los proveedores y órdenes de compra que necesites." },
    { icon: Store, title: "Cajas registradas", text: "Dá de alta todas las cajas que quieras; el plan solo define cuántas abrís a la vez." },
];

/** Franja "Sin topes ocultos": lo que es ilimitado en todos los planes. */
export function NoLimits() {
    return (
        <section className="relative border-y border-white/[0.06] bg-surface/40 py-20 md:py-28">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Sin topes ocultos"
                    title={
                        <>
                            Pagás por sucursal, <Serif className="text-brand">no por volumen.</Serif>
                        </>
                    }
                    subtitle="Nunca se cobra extra por vender más. Cada plan define sucursales, cajas abiertas a la vez, usuarios, productos y listas de precios."
                />

                <div className="mx-auto mt-14 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {unlimited.map((u, i) => (
                        <Reveal key={u.title} delay={i * 0.05} className="h-full">
                            <div className="flex h-full flex-col rounded-3xl border border-white/[0.08] bg-surface p-6">
                                <div className="flex items-center justify-between">
                                    <u.icon className="h-5 w-5 text-cyan" />
                                    <span className="rounded-full bg-lime/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-lime">Ilimitado</span>
                                </div>
                                <h3 className="mt-5 text-lg font-semibold tracking-tight">{u.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{u.text}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
