import type { CSSProperties } from "react";
import { Check, ScanLine, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { CtaButton, Serif } from "@/components/landing/ui";
import { TrialCta } from "@/components/stocka/TrialCta";

/**
 * Entrada animada en CSS (clase .hero-anim de globals.css), con los mismos tiempos que tenía con
 * framer-motion. Al no depender del JavaScript, el texto se pinta con el HTML y no demora el LCP.
 */
function enter(delay: number, duration: number, opts: { name?: string; y?: number; ease?: string } = {}): CSSProperties {
    return {
        animationName: opts.name ?? "hero-rise",
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        ...(opts.ease ? { animationTimingFunction: opts.ease } : {}),
        ...(opts.y !== undefined ? { "--hero-y": `${opts.y}px` } : {}),
    } as CSSProperties;
}

const perks = [`${site.stocka.trialDays} días gratis`, "Sin tarjeta", "Todas las funciones", "Hasta 3 sucursales"];

export function StockaHero() {
    return (
        <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
            {/* Fondo */}
            <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" />
            <div className="pointer-events-none absolute left-1/2 top-[-280px] h-[620px] w-[1100px] -translate-x-1/2 rounded-full bg-[conic-gradient(from_90deg,rgba(139,92,246,0.35),rgba(163,230,53,0.18),rgba(34,211,238,0.25),rgba(139,92,246,0.35))] opacity-60 blur-[120px]" />

            <div className="container relative mx-auto px-4">
                <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
                    <div className="text-center lg:text-left">
                        <a
                            href="#demo"
                            style={enter(0, 0.6, { y: 10 })}
                            className="hero-anim group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 text-[13px] text-muted-foreground backdrop-blur transition-colors hover:border-white/20"
                        >
                            <span className="relative flex h-5 items-center gap-1.5 rounded-full bg-lime/15 px-2 font-mono text-[10px] uppercase tracking-wider text-lime">
                                <span className="relative flex h-1.5 w-1.5">
                                    <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-lime" />
                                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
                                </span>
                                Stocka
                            </span>
                            <span>ERP y punto de venta para comercios</span>
                            <span className="text-foreground transition-transform group-hover:translate-x-0.5">→</span>
                        </a>

                        {/* H1 para buscadores; "El ERP con IA para tu pyme." conserva el tamaño de titular como frase destacada. */}
                        <h1
                            style={enter(0.05, 0.8)}
                            className="hero-anim mx-auto mt-7 max-w-xl text-balance text-lg font-medium leading-snug tracking-tight text-foreground/85 md:text-xl lg:mx-0"
                        >
                            Sistema de stock y punto de venta para ferreterías y distribuidoras
                        </h1>

                        <p
                            style={enter(0.1, 0.9, { name: "hero-blur" })}
                            className="hero-anim mt-4 text-balance text-[48px] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-7xl md:text-[84px]"
                        >
                            El ERP con <Serif className="text-brand pr-2">IA</Serif>
                            <br className="hidden sm:block" /> para tu pyme.
                        </p>

                        <p
                            style={enter(0.25, 0.8)}
                            className="hero-anim mx-auto mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl lg:mx-0"
                        >
                            Stocka es el ERP para ferreterías, distribuidoras y cadenas de locales:{" "}
                            <span className="font-medium text-foreground">
                                stock separado por sucursal, precios flexibles y auditoría que nadie puede borrar
                            </span>
                            .
                        </p>

                        <div
                            style={enter(0.35, 0.8)}
                            className="hero-anim mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
                        >
                            <TrialCta ubicacion="hero" className="h-14 w-full px-8 text-base sm:w-auto" />
                            <CtaButton href="#planes" variant="ghost" arrow={false} className="h-14 w-full px-8 text-base sm:w-auto">
                                Ver planes
                            </CtaButton>
                        </div>

                        <ul
                            style={enter(0.5, 0.8, { y: 0, ease: "ease-out" })}
                            className="hero-anim mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground lg:justify-start"
                        >
                            {perks.map((text) => (
                                <li key={text} className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-cyan" strokeWidth={2.5} />
                                    {text}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div
                        style={enter(0.4, 1.2, { name: "hero-tilt" })}
                        className="hero-anim mx-auto w-full max-w-lg lg:max-w-none"
                    >
                        <PosMockup />
                    </div>
                </div>
            </div>
        </section>
    );
}

const cart = [
    { name: "Clavo 2 pulgadas (kg)", qty: "1,5", total: "$ 6.300" },
    { name: "Cable unipolar 2,5 mm (m)", qty: "12", total: "$ 11.760" },
    { name: "Pegamento de contacto 1 L", qty: "2", total: "$ 30.000" },
];

/** Maqueta de la pantalla del POS con la tarjeta de arqueo ciego superpuesta. */
function PosMockup() {
    return (
        <div className="relative pb-24">
            <div className="pointer-events-none absolute -inset-x-8 -top-8 bottom-0 -z-10 rounded-[3rem] bg-gradient-to-b from-violet/25 via-cyan/10 to-transparent blur-3xl" />

            <div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#0c0c11]/90 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] backdrop-blur">
                {/* Barra superior */}
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Casa Central · Caja 2</span>
                    <span className="flex items-center gap-1.5 rounded-full bg-lime/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-lime">
                        <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                        En línea
                    </span>
                </div>

                {/* Pestañas de carritos */}
                <div className="flex gap-1 border-b border-white/[0.06] px-3 pt-3">
                    {["Venta 1 · 3 ítems", "Venta 2"].map((tab, i) => (
                        <span
                            key={tab}
                            className={cn(
                                "rounded-t-lg px-3 py-2 text-xs",
                                i === 0 ? "border border-b-0 border-white/10 bg-white/[0.05] font-medium text-foreground" : "text-muted-foreground"
                            )}
                        >
                            {tab}
                        </span>
                    ))}
                </div>

                {/* Buscador */}
                <div className="px-4 pt-4">
                    <div className="flex h-10 items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 text-[13px] text-muted-foreground">
                        <ScanLine className="h-4 w-4 text-cyan" />
                        Buscá o escaneá un producto…
                    </div>
                </div>

                {/* Carrito */}
                <ul className="divide-y divide-white/[0.05] px-4 py-2">
                    {cart.map((item) => (
                        <li key={item.name} className="flex items-center gap-3 py-3 text-[13px] sm:text-sm">
                            <span className="flex-1 text-white/85">{item.name}</span>
                            <span className="w-10 text-right font-mono tabular-nums text-muted-foreground">{item.qty}</span>
                            <span className="w-20 text-right font-mono tabular-nums">{item.total}</span>
                        </li>
                    ))}
                </ul>

                {/* Total */}
                <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] bg-white/[0.02] px-4 py-4">
                    <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Total</p>
                        <p className="font-mono text-2xl font-semibold tabular-nums tracking-tight">$ 48.060</p>
                    </div>
                    <span className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black shadow-[0_8px_30px_-8px_rgba(139,92,246,0.8)]">
                        Cobrar
                    </span>
                </div>
            </div>

            {/* Tarjeta de arqueo ciego */}
            <div
                style={enter(1.1, 0.7, { name: "hero-pop" })}
                className="hero-anim absolute bottom-0 right-3 w-[300px] rounded-2xl border border-white/10 bg-surface-2/95 p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur sm:-right-6 sm:w-[320px]"
            >
                <div className="flex items-center justify-between gap-2">
                    <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Cierre de turno</span>
                    <span className="flex items-center gap-1 whitespace-nowrap rounded-full bg-rose-500/15 px-2 py-0.5 font-mono text-[11px] tabular-nums text-rose-400">
                        <ShieldAlert className="h-3 w-3" />
                        Faltante −$ 10.000
                    </span>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-white/75">
                    <span className="font-semibold text-foreground">Arqueo ciego:</span> el cajero cuenta el efectivo del cajón sin ver el monto esperado.
                </p>
            </div>
        </div>
    );
}
