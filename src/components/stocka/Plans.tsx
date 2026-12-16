"use client";

import { Fragment, useState } from "react";
import { Check, HelpCircle, Minus, Sparkles } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import { facturacionCopy } from "@/content/facturacion";
import { usePathname } from "next/navigation";
import { demoHrefFor } from "@/lib/trial";
import { CtaButton, Reveal, SectionHeading, Serif } from "@/components/landing/ui";
import { TrialCta } from "@/components/stocka/TrialCta";

type Billing = "monthly" | "annual";

/** Celda de la comparativa: true = incluido, false = no incluido, texto = valor. */
type Cell = boolean | string;

// Valores de Starter, Pro y Ultra. La columna Enterprise no lleva números ni tildes: siempre dice "A medida".
const capabilities: { name: string; help: string; values: [Cell, Cell, Cell] }[] = [
    {
        name: "Sucursales y depósitos",
        help: "Cantidad de locales o depósitos con stock propio. Starter es un solo local sin depósito; Pro permite 2 (por ejemplo, 1 local y 1 depósito).",
        values: ["1 (sin depósito)", "Hasta 2", "Hasta 5"],
    },
    {
        name: "Cajas abiertas a la vez",
        help: "Cajas con turno abierto en simultáneo. Podés registrar todas las cajas que quieras: el plan define cuántas operan al mismo tiempo.",
        values: ["1", "2", "5"],
    },
    {
        name: "Usuarios activos",
        help: "Personas con acceso al sistema (cajeros, supervisores, depósito y administración).",
        values: ["2", "6", "20"],
    },
    {
        name: "Productos / SKUs",
        help: "Artículos que podés tener cargados en el catálogo unificado de la empresa.",
        values: ["5.000", "10.000", "20.000"],
    },
    {
        name: "Listas de precios",
        help: "Listas con porcentaje general y excepciones por producto o sucursal. Cada lista se asigna directamente al cliente.",
        values: ["2", "7", "20"],
    },
    {
        name: "Ventas, clientes y cajas registradas",
        help: "Sin tope en comprobantes emitidos, clientes con cuenta corriente ni cajas dadas de alta, en todos los planes.",
        values: ["Ilimitados", "Ilimitados", "Ilimitados"],
    },
    {
        name: "Punto de venta (POS) e inventario por sucursal",
        help: "Mostrador rápido con lector de códigos de barras, varios carritos simultáneos y Ticket X, con stock aislado por sucursal, cantidades decimales y alertas de stock mínimo.",
        values: [true, true, true],
    },
    {
        name: "Facturación electrónica ARCA (ex-AFIP)",
        help: facturacionCopy.planRowHelp,
        values: ["ARCA básico", "ARCA avanzado", "ARCA avanzado"],
    },
    {
        name: "Cuentas de fondos y Mercado Pago en el POS",
        help: "Seguimiento de en qué caja, banco o billetera entra y sale cada pago. Desde Pro cobrás con Mercado Pago directamente desde el punto de venta.",
        values: ["Cuentas de fondos", "+ Mercado Pago en POS", "+ Mercado Pago en POS"],
    },
    {
        name: "Promociones y presupuestos",
        help: "Armá promociones que el POS aplica solo y emití presupuestos que después se convierten en venta.",
        values: [true, true, true],
    },
    {
        name: "Turnos de caja",
        help: "Apertura y cierre de cada turno heredando el efectivo dejado en el cajón y registrando retiros con motivo obligatorio.",
        values: ["Turno estándar", "Turno avanzado", "Turno avanzado"],
    },
    {
        name: "Arqueo ciego contra fraudes",
        help: "Al cerrar el turno, el cajero declara el efectivo contado sin ver cuánto esperaba el sistema; cualquier faltante o sobrante alerta al dueño.",
        values: [false, true, true],
    },
    {
        name: "Cuenta corriente de clientes",
        help: "Saldos y cobros de clientes recurrentes, con su lista de precios asignada. Desde Pro sumás límites de crédito por sucursal.",
        values: ["Saldo y pagos simples", "Límites de crédito por sucursal", "Límites de crédito por sucursal"],
    },
    {
        name: "Proveedores, órdenes de compra y garantías a $ 0",
        help: "Proveedores y compras ilimitados: registrá pedidos y recepciones actualizando el costo de reposición, y reingresá reposiciones por garantía de fábrica a $ 0.",
        values: [false, true, true],
    },
    {
        name: "Transferencias, pedidos y depósito",
        help: "Enviá mercadería entre sucursales con seguimiento en tránsito y recepción parcial, y gestioná pedidos con el rol de Depósito.",
        values: [false, true, true],
    },
    {
        name: "Gastos del negocio",
        help: "Registrá egresos como alquileres, luz o fletes descontándolos de la cuenta que paga. Desde Pro programás gastos recurrentes.",
        values: ["Gastos simples", "+ Gastos recurrentes", "+ Gastos recurrentes"],
    },
    {
        name: "Roles y permisos",
        help: "4 roles del sistema (Admin, Supervisor, Cajero y Depósito) en todos los planes. Pro suma permisos a medida por empleado y Ultra, roles a medida reutilizables.",
        values: ["4 roles del sistema", "+ Permisos por empleado", "+ Roles reutilizables"],
    },
    {
        name: "Retención del historial de auditoría",
        help: "Antigüedad disponible en el registro inmutable de anulaciones, ajustes de stock, cierres forzosos y cambios sensibles.",
        values: ["Últimos 30 días", "Último año", "Ilimitada"],
    },
    {
        name: "Comprobantes PDF/email y SMTP propio",
        help: "Personalizá tus comprobantes PDF y emails. En Ultra los enviás desde la dirección de correo de tu comercio con tu propio servidor SMTP.",
        values: ["Personalización", "Personalización", "+ SMTP propio"],
    },
    {
        name: "Stocky — Agente IA (Tokens Stocka)",
        help: "Misma potencia en todos los planes: responde dudas y propone operaciones del ERP según tus permisos, siempre con tu confirmación. Recargas sin vencimiento desde US$ 1 cada 1.000 tokens.",
        values: ["2.500 tokens/mes", "10.000 tokens/mes", "25.000 tokens/mes"],
    },
    {
        name: "Soporte",
        help: "Soporte por WhatsApp dedicado y tickets desde el mismo sistema, en todos los planes.",
        values: ["WhatsApp + tickets", "WhatsApp + tickets", "WhatsApp + tickets"],
    },
];

export function Plans() {
    const [billing, setBilling] = useState<Billing>("annual");
    const demoHref = demoHrefFor(usePathname());

    return (
        <section id="planes" className="relative scroll-mt-24 overflow-hidden py-20 md:py-28">
            <div className="pointer-events-none absolute left-1/2 top-[30%] h-[700px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/10 blur-[160px]" />

            <div className="container relative mx-auto px-4">
                <SectionHeading
                    eyebrow="Planes y precios"
                    title={
                        <>
                            Elegí por cantidad <Serif className="text-brand">de sucursales.</Serif>
                        </>
                    }
                />

                {/* Selector mensual / anual */}
                <Reveal delay={0.1} className="mt-10 flex flex-col items-center gap-3">
                    <div role="radiogroup" aria-label="Período de facturación" className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1">
                        {(
                            [
                                { id: "monthly", label: "Mensual" },
                                { id: "annual", label: "Anual" },
                            ] as const
                        ).map((opt) => (
                            <button
                                key={opt.id}
                                type="button"
                                role="radio"
                                aria-checked={billing === opt.id}
                                onClick={() => {
                                    if (opt.id !== billing) track("plan_toggle", { periodo: opt.id === "annual" ? "anual" : "mensual" });
                                    setBilling(opt.id);
                                }}
                                className={cn(
                                    "rounded-full px-5 py-2 text-sm transition-colors",
                                    billing === opt.id ? "bg-white font-medium text-black" : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>
                    <p className="text-sm text-muted-foreground">{site.stocka.annualDiscountPercent} % OFF pagando por año</p>
                </Reveal>

                <div className="mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {site.stocka.plans.map((plan, i) => {
                        const price = billing === "annual" ? plan.annual : plan.monthly;
                        const saving = plan.monthly !== null && plan.annual !== null ? plan.monthly - plan.annual : null;
                        const enterprise = price === null;

                        return (
                            <Reveal key={plan.name} delay={i * 0.06} className="h-full">
                                <div
                                    className={cn(
                                        "flex h-full flex-col rounded-[28px] p-7",
                                        plan.featured ? "border-glow bg-gradient-to-b from-surface-2 to-surface" : "border border-white/[0.08] bg-surface"
                                    )}
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{plan.name}</p>
                                        {plan.featured && (
                                            <span className="rounded-full bg-lime/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-lime">
                                                Más elegido
                                            </span>
                                        )}
                                    </div>
                                    <p className="mt-1 text-sm font-medium">
                                        {enterprise ? "A medida para redes y operaciones especiales" : plan.branches}
                                    </p>

                                    <div className="mt-5 flex min-h-[60px] items-baseline gap-2">
                                        {enterprise ? (
                                            <span className="text-4xl font-semibold tracking-[-0.04em]">A convenir</span>
                                        ) : (
                                            <>
                                                <span className="text-base text-muted-foreground">US$</span>
                                                <span className="text-6xl font-semibold tabular-nums tracking-[-0.06em]">{price}</span>
                                                <span className="text-sm text-muted-foreground">/mes</span>
                                            </>
                                        )}
                                    </div>
                                    <div className="mt-2 min-h-[26px] text-[13px] text-muted-foreground">
                                        {enterprise ? null : billing === "annual" && saving ? (
                                            <span className="inline-block rounded-lg bg-lime/15 px-2.5 py-1 font-medium leading-snug text-lime">
                                                Ahorrás US$ {saving} por mes pagando por año
                                            </span>
                                        ) : (
                                            "Facturación mensual"
                                        )}
                                    </div>

                                    {!enterprise && (
                                        <>
                                            <p className="mt-4 flex items-center gap-2 text-sm text-cyan">
                                                <Sparkles className="h-4 w-4 shrink-0" />
                                                Stocky incluido · {plan.tokensLabel}
                                            </p>
                                            <p className="mt-2 text-[13px] text-muted-foreground">{plan.quotasSummary}</p>
                                        </>
                                    )}

                                    <p className="mt-5 border-t border-white/[0.06] pt-5 text-sm leading-relaxed text-muted-foreground">{plan.profile}</p>

                                    <div className="mt-auto pt-7">
                                        {enterprise ? (
                                            <CtaButton
                                                href={demoHref}
                                                variant={plan.featured ? "primary" : "ghost"}
                                                arrow={plan.featured}
                                                className="h-12 w-full"
                                                data-ubicacion="planes_enterprise"
                                            >
                                                Contactar ventas
                                            </CtaButton>
                                        ) : (
                                            <TrialCta
                                                ubicacion={`planes_${plan.code}`}
                                                variant={plan.featured ? "primary" : "ghost"}
                                                arrow={plan.featured}
                                                className="h-12 w-full"
                                            />
                                        )}
                                    </div>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>

                <Reveal delay={0.15}>
                    <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">
                        Ventas, clientes y cajas registradas son ilimitados en todos los planes (y proveedores y compras, desde Pro).{" "}
                        <span className="font-medium text-foreground">Stocky (IA)</span> viene incluido con Tokens Stocka mensuales y recargas sin
                        vencimiento desde US$ {site.stocka.tokenTopUpFrom}: packs de 10K, 25K y 50K tokens por US$ 10, 25 y 50, o Custom de 1K a 500K.
                        Precios de referencia en USD, cobrados en pesos (ARS) vía Mercado Pago a la cotización vigente de DólarHoy.
                    </p>
                </Reveal>

                <Comparison />
            </div>
        </section>
    );
}

function CellValue({ value }: { value: Cell }) {
    if (value === true) return <Check className="mx-auto h-4 w-4 text-lime" strokeWidth={3} aria-label="Incluido" />;
    if (value === false) return <Minus className="mx-auto h-4 w-4 text-white/25" aria-label="No incluido" />;
    return <span className="text-white/85">{value}</span>;
}

/** Tabla "Comparativa de capacidades". El "?" de cada fila despliega la explicación debajo. */
function Comparison() {
    const [open, setOpen] = useState<number | null>(null);
    const names = site.stocka.plans.map((p) => p.name);

    return (
        <Reveal className="mx-auto mt-20 max-w-6xl">
            <h3 className="text-center text-2xl font-semibold tracking-tight md:text-3xl">Comparativa de capacidades</h3>
            <p className="mt-2 text-center text-sm text-muted-foreground">Tocá el ? de cada fila para ver qué incluye.</p>

            <div className="mt-8 overflow-hidden rounded-3xl border border-white/[0.08] bg-surface">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-sm">
                        <thead>
                            <tr className="border-b border-white/[0.06]">
                                <th className="px-5 py-4 text-left font-mono text-[10px] font-normal uppercase tracking-[0.16em] text-muted-foreground">
                                    Capacidad
                                </th>
                                {names.map((n, i) => (
                                    <th
                                        key={n}
                                        className={cn(
                                            "w-[15%] px-3 py-4 text-center font-mono text-xs font-normal uppercase tracking-[0.16em]",
                                            site.stocka.plans[i].featured ? "text-foreground" : "text-muted-foreground"
                                        )}
                                    >
                                        {n}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {capabilities.map((cap, i) => (
                                <Fragment key={cap.name}>
                                    <tr className={cn("border-t border-white/[0.05]", i === 0 && "border-t-0")}>
                                        <td className="px-5 py-3.5">
                                            <button
                                                type="button"
                                                onClick={() => setOpen(open === i ? null : i)}
                                                aria-expanded={open === i}
                                                className="group flex items-center gap-2 text-left text-white/85 hover:text-foreground"
                                            >
                                                {cap.name}
                                                <HelpCircle
                                                    className={cn(
                                                        "h-4 w-4 shrink-0 transition-colors",
                                                        open === i ? "text-cyan" : "text-white/30 group-hover:text-cyan"
                                                    )}
                                                    aria-label="Ver explicación"
                                                />
                                            </button>
                                        </td>
                                        {[...cap.values, "A medida"].map((v, j) => (
                                            <td
                                                key={j}
                                                className={cn(
                                                    "px-3 py-3.5 text-center",
                                                    site.stocka.plans[j].featured && "bg-white/[0.025]",
                                                    j === 3 && "text-muted-foreground"
                                                )}
                                            >
                                                {j === 3 ? <span className="text-[13px] text-muted-foreground">{v}</span> : <CellValue value={v} />}
                                            </td>
                                        ))}
                                    </tr>
                                    {open === i && (
                                        <tr>
                                            <td colSpan={5} className="px-5 pb-4">
                                                <p className="rounded-xl border border-cyan/20 bg-cyan/[0.05] px-4 py-3 text-[13px] leading-relaxed text-white/75">
                                                    {cap.help}
                                                </p>
                                            </td>
                                        </tr>
                                    )}
                                </Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </Reveal>
    );
}
