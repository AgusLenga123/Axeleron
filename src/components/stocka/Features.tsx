"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, Boxes, ShoppingCart, Sparkles, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading, Serif } from "@/components/landing/ui";

function Card({ className, children, delay = 0 }: { className?: string; children: React.ReactNode; delay?: number }) {
    return (
        <Reveal delay={delay} className={cn("group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-surface p-6 md:p-8", className)}>
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(500px_circle_at_50%_0%,rgba(139,92,246,0.10),transparent_60%)]" />
            <div className="relative h-full">{children}</div>
        </Reveal>
    );
}

function CardTitle({ icon: Icon, title, text }: { icon: React.ElementType; title: string; text: string }) {
    return (
        <div>
            <Icon className="h-5 w-5 text-cyan" />
            <h3 className="mt-4 text-xl font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{text}</p>
        </div>
    );
}

const chats = [
    { q: "¿Qué me conviene reponer esta semana?", a: "Yerba 1 kg y aceite 900 ml: al ritmo actual se agotan el jueves. Ya te armé el pedido al proveedor." },
    { q: "¿Cómo vinieron las ventas de noviembre?", a: "Facturaste 18% más que en octubre. El sábado fue tu mejor día y la sucursal Centro creció 25%." },
    { q: "¿Qué productos no se están vendiendo?", a: "12 productos sin movimiento hace 60 días. Te sugiero una promo para liberar USD 1.400 de stock." },
];

function AiChat() {
    const [i, setI] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setI((v) => (v + 1) % chats.length), 4200);
        return () => clearInterval(id);
    }, []);
    const c = chats[i];
    return (
        <div className="mt-8 space-y-3">
            <AnimatePresence mode="wait">
                <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="space-y-3">
                    <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-white/[0.06] px-4 py-3 text-[15px]">{c.q}</div>
                    <motion.div
                        initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.45, delay: 0.5 }}
                        className="flex max-w-[92%] gap-3 rounded-2xl rounded-bl-md border border-cyan/25 bg-cyan/[0.04] px-4 py-3"
                    >
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                        <p className="text-[15px] leading-relaxed">{c.a}</p>
                    </motion.div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

const stock = [
    { name: "Yerba 1 kg", level: 12, low: true },
    { name: "Aceite 900 ml", level: 22, low: true },
    { name: "Arroz 1 kg", level: 64, low: false },
    { name: "Fideos 500 g", level: 81, low: false },
];

function StockBars() {
    return (
        <div className="mt-6 space-y-3">
            {stock.map((s, i) => (
                <div key={s.name}>
                    <div className="flex items-baseline justify-between text-xs">
                        <span className="text-white/75">{s.name}</span>
                        <span className={cn("font-mono", s.low ? "text-lime" : "text-muted-foreground")}>{s.low ? "Reponer" : `${s.level}%`}</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/[0.05]">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${s.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                            className={cn("h-full rounded-full", s.low ? "bg-lime shadow-[0_0_14px_rgba(163,230,53,0.6)]" : "bg-gradient-to-r from-violet to-cyan")}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}

export function Features() {
    return (
        <section id="funciones" className="relative scroll-mt-24 py-20 md:py-28">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Qué hace Stocka"
                    title={
                        <>
                            Todo tu negocio. <Serif className="text-brand">Una sola pantalla.</Serif>
                        </>
                    }
                    subtitle="Dejá de saltar entre planillas, cuadernos y sistemas sueltos. Stocka ordena todo y la IA te dice qué hacer."
                />

                <div className="mx-auto mt-16 grid max-w-6xl gap-4 md:grid-cols-6">
                    <Card className="md:col-span-4">
                        <CardTitle
                            icon={Sparkles}
                            title="Preguntale a tu negocio"
                            text="Escribile a la IA como a un socio: te responde con tus números reales y te sugiere el próximo paso."
                        />
                        <AiChat />
                    </Card>

                    <Card className="md:col-span-2" delay={0.05}>
                        <CardTitle icon={Boxes} title="Stock al día" text="Sabé qué tenés en cada sucursal y recibí alertas antes de quedarte sin nada." />
                        <StockBars />
                    </Card>

                    <Card className="md:col-span-2" delay={0.05}>
                        <CardTitle icon={ShoppingCart} title="Ventas" text="Registrá cada venta en segundos y el stock se descuenta solo." />
                    </Card>

                    <Card className="md:col-span-2" delay={0.1}>
                        <CardTitle icon={Truck} title="Compras y proveedores" text="Pedidos, precios y deudas con proveedores, todo en un lugar." />
                    </Card>

                    <Card className="md:col-span-2" delay={0.15}>
                        <CardTitle icon={BarChart3} title="Caja y reportes" text="Ingresos, gastos y ganancia del día, sin hacer cuentas a mano." />
                    </Card>
                </div>
            </div>
        </section>
    );
}
