"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Boxes, ChevronDown, LayoutDashboard, LayoutTemplate, Menu, MessagesSquare, PhoneCall, ScanLine, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { CtaButton } from "@/components/landing/ui";
import { demoHrefFor } from "@/lib/trial";
import { site } from "@/lib/site";
import { TrialCta } from "@/components/stocka/TrialCta";

type Service = "erp" | "landings" | "chatbots" | "callbots";

const services: { id: Service; name: string; href: string; icon: React.ElementType }[] = [
    { id: "erp", name: "Stocka ERP", href: "/", icon: Boxes },
    { id: "landings", name: "Landings", href: "/landings/", icon: LayoutTemplate },
    { id: "chatbots", name: "Chatbots", href: "/chatbots/", icon: MessagesSquare },
    { id: "callbots", name: "Callbots", href: "/callbots/", icon: PhoneCall },
];

const navLinks: Record<Service, { name: string; href: string }[]> = {
    erp: [
        { name: "Demo", href: "/#demo" },
        { name: "Funciones", href: "/#funciones" },
        { name: "Planes", href: "/#planes" },
        { name: "Suite", href: "/#suite" },
    ],
    landings: [
        { name: "Diseños", href: "/landings/#disenos" },
        { name: "Proceso", href: "/landings/#proceso" },
        { name: "Precio", href: "/landings/#precio" },
        { name: "FAQ", href: "/landings/#faq" },
    ],
    chatbots: [
        { name: "Demo", href: "/chatbots/#demo" },
        { name: "Casos", href: "/chatbots/#casos" },
        { name: "Proceso", href: "/chatbots/#proceso" },
        { name: "FAQ", href: "/chatbots/#faq" },
    ],
    callbots: [
        { name: "Demo", href: "/callbots/#demo" },
        { name: "Casos", href: "/callbots/#casos" },
        { name: "Proceso", href: "/callbots/#proceso" },
        { name: "FAQ", href: "/callbots/#faq" },
    ],
};

/** Accesos directos a la app de Stocka para quienes ya tienen cuenta. */
const appLinks = [
    { name: "Panel ERP", detail: "Administración, stock y reportes", href: site.stocka.erpUrl, icon: LayoutDashboard },
    { name: "Punto de venta", detail: "Caja y ventas en mostrador (POS)", href: site.stocka.posUrl, icon: ScanLine },
];

/** Botón "Ingresar" con menú desplegable hacia el ERP y el POS (se abre con hover o foco). */
function AppAccess() {
    return (
        <div className="group relative">
            <button
                type="button"
                aria-haspopup="true"
                className="flex h-10 items-center gap-1 whitespace-nowrap rounded-full px-3.5 text-sm text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground group-focus-within:text-foreground"
            >
                Ingresar
                <ChevronDown className="h-3.5 w-3.5 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" />
            </button>
            <div className="invisible absolute right-0 top-full pt-2 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="w-64 rounded-2xl border border-white/10 bg-[#0b0b10]/95 p-1.5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                    {appLinks.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            data-ubicacion="navbar_ingresar"
                            data-erp-login
                            className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.06]"
                        >
                            <l.icon className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                            <span>
                                <span className="block text-sm font-medium text-foreground">{l.name}</span>
                                <span className="block text-xs text-muted-foreground">{l.detail}</span>
                            </span>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}

export function Logo({ className }: { className?: string }) {
    return (
        <Link href="/" className={cn("flex items-center gap-1.5", className)} aria-label="Axeliron, inicio">
            <Image src="/brand/logo-rocket.png" alt="" width={242} height={141} priority className="h-8 w-auto" />
            <Image src="/brand/logo-wordmark.png" alt="Axeliron" width={246} height={42} priority className="h-[18px] w-auto" />
        </Link>
    );
}

/** Selector de servicio: Stocka ERP / Landings / Chatbots / Callbots. */
function ServiceSwitch({ active, layoutId, className, onNavigate }: { active: Service; layoutId: string; className?: string; onNavigate?: () => void }) {
    return (
        <div className={cn("flex items-center rounded-full border border-white/10 bg-white/[0.03] p-1", className)} role="tablist" aria-label="Elegí un servicio">
            {services.map((s) => {
                const isActive = s.id === active;
                return (
                    <Link
                        key={s.id}
                        href={s.href}
                        onClick={onNavigate}
                        role="tab"
                        aria-selected={isActive}
                        className={cn(
                            "relative flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors",
                            isActive ? "text-black" : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        {isActive && (
                            <motion.span
                                layoutId={layoutId}
                                className="absolute inset-0 rounded-full bg-white shadow-[0_4px_20px_-4px_rgba(139,92,246,0.7)]"
                                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            />
                        )}
                        <s.icon className="relative h-3.5 w-3.5" />
                        <span className="relative">{s.name}</span>
                    </Link>
                );
            })}
        </div>
    );
}

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname() ?? "/";
    const active: Service = pathname.startsWith("/callbots")
        ? "callbots"
        : pathname.startsWith("/chatbots")
          ? "chatbots"
          : pathname.startsWith("/landings") || pathname.startsWith("/rubros")
          ? "landings"
          : "erp";
    const links = navLinks[active];

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
            <nav
                className={cn(
                    "mx-auto flex h-14 max-w-5xl 2xl:max-w-7xl items-center justify-between gap-3 rounded-full border px-3 pl-5 transition-all duration-500",
                    isScrolled || isOpen
                        ? "border-white/10 bg-[#0b0b10]/75 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl"
                        : "border-transparent bg-transparent"
                )}
            >
                <div className="flex items-center gap-4">
                    <Logo />
                    <ServiceSwitch active={active} layoutId="service-pill" className="hidden md:flex" />
                </div>

                <div className="hidden items-center gap-0.5 2xl:flex">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className="hidden items-center gap-1 lg:flex">
                    {active === "erp" ? (
                        <>
                            <AppAccess />
                            <TrialCta ubicacion="navbar" className="h-10 whitespace-nowrap px-5 text-sm" />
                        </>
                    ) : (
                        <CtaButton href={demoHrefFor(pathname)} className="h-10 whitespace-nowrap px-5 text-sm">
                            {active === "landings" ? "Agendar llamada" : "Agendar demo"}
                        </CtaButton>
                    )}
                </div>

                <button
                    className="grid h-10 w-10 place-items-center rounded-full text-foreground md:hidden"
                    onClick={() => setIsOpen((v) => !v)}
                    aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="mx-auto mt-2 max-w-5xl rounded-3xl border border-white/10 bg-[#0b0b10]/95 p-3 backdrop-blur-xl md:hidden"
                    >
                        <p className="px-2 pb-2 pt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Servicio</p>
                        <ServiceSwitch active={active} layoutId="service-pill-mobile" className="mb-2 grid grid-cols-2 gap-1 rounded-3xl" onNavigate={() => setIsOpen(false)} />
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="block rounded-2xl px-4 py-3 text-base text-foreground/90 hover:bg-white/[0.05]"
                            >
                                {link.name}
                            </Link>
                        ))}
                        {active === "erp" && (
                            <>
                                <p className="px-2 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Ingresar</p>
                                <div className="grid grid-cols-2 gap-1">
                                    {appLinks.map((l) => (
                                        <a
                                            key={l.href}
                                            href={l.href}
                                            data-ubicacion="menu_ingresar"
                                            data-erp-login
                                            className="flex items-center gap-2 rounded-2xl border border-white/[0.08] px-4 py-3 text-sm text-foreground/90 hover:bg-white/[0.05]"
                                        >
                                            <l.icon className="h-4 w-4 shrink-0 text-cyan" />
                                            {l.name}
                                        </a>
                                    ))}
                                </div>
                            </>
                        )}
                        <div onClick={() => setIsOpen(false)} className="p-1 pt-2">
                            {active === "erp" ? (
                                <TrialCta ubicacion="menu" className="w-full" />
                            ) : (
                                <CtaButton href={demoHrefFor(pathname)} className="w-full">
                                    {active === "landings" ? "Agendar llamada gratis" : "Agendar demo gratis"}
                                </CtaButton>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
