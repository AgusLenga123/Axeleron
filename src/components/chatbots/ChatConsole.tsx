"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, CalendarCheck, Check, Headset, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

type Line = { who: "bot" | "user"; text: string };
type Scenario = {
    id: string;
    tab: string;
    icon: React.ElementType;
    company: string;
    channel: "WhatsApp" | "Instagram" | "Web";
    lines: Line[];
    /** `at`: cantidad de mensajes mostrados a partir de la cual la acción aparece como hecha. */
    actions: { text: string; at: number }[];
    result: string;
};

const channelColor: Record<Scenario["channel"], string> = {
    WhatsApp: "bg-[#25D366]/15 text-[#25D366]",
    Instagram: "bg-[#E1306C]/15 text-[#ff6b9a]",
    Web: "bg-cyan/15 text-cyan",
};

// Conversaciones de ejemplo con empresas y personas ficticias.
const scenarios: Scenario[] = [
    {
        id: "ventas",
        tab: "Ventas",
        icon: ShoppingBag,
        company: "Urbana Indumentaria",
        channel: "Instagram",
        lines: [
            { who: "user", text: "Hola! ¿Tienen la campera negra en talle M?" },
            { who: "bot", text: "¡Hola! Sí, nos quedan 3 en talle M. Sale $68.000 y hoy tenés 15% off pagando por transferencia." },
            { who: "user", text: "Buenísimo, la quiero. ¿Hacen envíos a Rosario?" },
            { who: "bot", text: "Sí, llega en 48 hs. Te dejo el link de pago y te aviso apenas se despacha." },
        ],
        actions: [
            { text: "Consultó el stock en tiempo real", at: 2 },
            { text: "Aplicó la promo vigente", at: 2 },
            { text: "Calculó el envío", at: 4 },
            { text: "Envió el link de pago", at: 4 },
            { text: "Registró la venta", at: 5 },
        ],
        result: "Venta cerrada",
    },
    {
        id: "turnos",
        tab: "Turnos",
        icon: CalendarCheck,
        company: "Estética Nova",
        channel: "WhatsApp",
        lines: [
            { who: "user", text: "Hola, quería un turno para limpieza facial esta semana" },
            { who: "bot", text: "¡Hola! Tengo el miércoles a las 17 o el viernes a las 10. ¿Cuál preferís?" },
            { who: "user", text: "El viernes a las 10" },
            { who: "bot", text: "Listo, quedaste agendada el viernes a las 10. El jueves te mando un recordatorio." },
        ],
        actions: [
            { text: "Entendió el servicio pedido", at: 1 },
            { text: "Consultó la agenda disponible", at: 2 },
            { text: "Reservó el turno", at: 4 },
            { text: "Programó el recordatorio", at: 4 },
            { text: "Cargó la clienta en el CRM", at: 5 },
        ],
        result: "Turno reservado",
    },
    {
        id: "soporte",
        tab: "Soporte",
        icon: Headset,
        company: "Fibra Sur Internet",
        channel: "Web",
        lines: [
            { who: "user", text: "No me anda internet desde la mañana" },
            { who: "bot", text: "Lo siento. Veo que tu módem está desconectado. ¿Probaste reiniciarlo? Desenchufalo 30 segundos." },
            { who: "user", text: "Ya lo hice y sigue igual" },
            { who: "bot", text: "Entonces te abro un reclamo y te paso con un técnico, que ya tiene todo el contexto." },
        ],
        actions: [
            { text: "Identificó al cliente", at: 1 },
            { text: "Revisó el estado del servicio", at: 2 },
            { text: "Guió el primer diagnóstico", at: 2 },
            { text: "Abrió el reclamo", at: 4 },
            { text: "Derivó a un técnico con el resumen", at: 5 },
        ],
        result: "Derivado con contexto",
    },
];

const STEP_MS = 2200;

export function ChatConsole() {
    const [index, setIndex] = useState(0);
    const [step, setStep] = useState(0);
    const scenario = scenarios[index];
    const total = scenario.lines.length;
    const done = step > total;

    useEffect(() => {
        const id = setTimeout(() => {
            if (step > total + 1) {
                setIndex((i) => (i + 1) % scenarios.length);
                setStep(0);
            } else {
                setStep((s) => s + 1);
            }
        }, step === 0 ? 700 : STEP_MS);
        return () => clearTimeout(id);
    }, [step, total]);

    const select = (i: number) => {
        setIndex(i);
        setStep(0);
    };

    const visible = scenario.lines.slice(0, Math.min(step, total));
    const typing = !done && step < total && scenario.lines[step]?.who === "bot";

    return (
        <div className="relative">
            <div className="pointer-events-none absolute -inset-x-10 -bottom-10 top-10 rounded-[48px] bg-gradient-to-b from-violet/25 via-cyan/10 to-transparent blur-3xl" />

            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-surface/90 shadow-[0_40px_120px_-30px_rgba(139,92,246,0.55)] backdrop-blur">
                {/* Barra superior */}
                <div className="flex flex-wrap items-center gap-3 border-b border-white/[0.06] px-4 py-3 md:px-5">
                    <div className="flex gap-1.5">
                        <span className="h-3 w-3 rounded-full bg-white/10" />
                        <span className="h-3 w-3 rounded-full bg-white/10" />
                        <span className="h-3 w-3 rounded-full bg-white/10" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Axeliron Chat</span>

                    <div className="ml-auto flex rounded-full border border-white/10 bg-white/[0.03] p-0.5" role="tablist" aria-label="Elegí un caso de ejemplo">
                        {scenarios.map((s, i) => (
                            <button
                                key={s.id}
                                role="tab"
                                aria-selected={i === index}
                                onClick={() => select(i)}
                                className={cn(
                                    "relative flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors",
                                    i === index ? "text-black" : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {i === index && (
                                    <motion.span layoutId="chat-scenario-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                                )}
                                <s.icon className="relative h-3.5 w-3.5" />
                                <span className="relative">{s.tab}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid md:grid-cols-[1.35fr_1fr]">
                    {/* Conversación */}
                    <div className="border-b border-white/[0.06] p-4 md:border-b-0 md:border-r md:p-6">
                        <div className="flex items-center gap-3">
                            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-violet to-cyan">
                                <Bot className="h-5 w-5 text-white" />
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-[15px] font-medium">{scenario.company}</p>
                                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                                    Asistente IA · <span className={typing ? "text-cyan" : "text-lime"}>{typing ? "Escribiendo…" : "En línea"}</span>
                                </p>
                            </div>
                            <span className={cn("rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider", channelColor[scenario.channel])}>
                                {scenario.channel}
                            </span>
                        </div>

                        <div className="mt-4 flex h-[320px] flex-col justify-end gap-2.5 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_15%)]">
                            <AnimatePresence initial={false}>
                                {visible.map((line, i) => (
                                    <motion.div
                                        key={`${scenario.id}-${i}`}
                                        layout
                                        initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                        className={cn("flex", line.who === "user" ? "justify-end" : "justify-start")}
                                    >
                                        <p
                                            className={cn(
                                                "max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-snug",
                                                line.who === "bot"
                                                    ? "rounded-bl-md border border-violet/20 bg-violet/[0.08] text-foreground"
                                                    : "rounded-br-md bg-white/[0.06] text-white/85"
                                            )}
                                        >
                                            {line.text}
                                        </p>
                                    </motion.div>
                                ))}
                                {typing && step > 0 && (
                                    <motion.div
                                        key={`${scenario.id}-typing-${step}`}
                                        layout
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="flex w-fit gap-1 rounded-2xl rounded-bl-md border border-violet/20 bg-violet/[0.08] px-4 py-3"
                                        aria-hidden
                                    >
                                        {[0, 1, 2].map((d) => (
                                            <motion.span
                                                key={d}
                                                className="h-1.5 w-1.5 rounded-full bg-violet"
                                                animate={{ opacity: [0.3, 1, 0.3] }}
                                                transition={{ duration: 1, repeat: Infinity, delay: d * 0.18 }}
                                            />
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Acciones */}
                    <div className="flex flex-col p-4 md:p-6">
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Acciones en tiempo real</p>
                        <ul className="mt-4 space-y-2.5">
                            {scenario.actions.map((a) => {
                                const ok = step >= a.at;
                                return (
                                    <li
                                        key={`${scenario.id}-${a.text}`}
                                        className={cn(
                                            "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-[13.5px] transition-all duration-500",
                                            ok ? "border-cyan/25 bg-cyan/[0.05] text-foreground" : "border-white/[0.06] bg-white/[0.02] text-white/35"
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                "grid h-5 w-5 shrink-0 place-items-center rounded-full transition-all duration-500",
                                                ok ? "bg-gradient-to-br from-violet to-cyan" : "border border-white/15"
                                            )}
                                        >
                                            {ok && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                                        </span>
                                        {a.text}
                                    </li>
                                );
                            })}
                        </ul>

                        <div className="mt-5 md:mt-auto md:pt-5">
                            <AnimatePresence mode="wait">
                                {done ? (
                                    <motion.div
                                        key="done"
                                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center justify-between rounded-2xl border border-lime/25 bg-lime/[0.06] px-4 py-3"
                                    >
                                        <span className="text-sm text-muted-foreground">Resultado</span>
                                        <span className="flex items-center gap-1.5 text-sm font-medium text-lime">
                                            <Check className="h-4 w-4" strokeWidth={3} /> {scenario.result}
                                        </span>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="live"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center justify-between rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3"
                                    >
                                        <span className="text-sm text-muted-foreground">Responde en segundos</span>
                                        <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">IA en línea</span>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
            <p className="relative mt-4 text-center text-xs text-muted-foreground">Conversaciones de ejemplo con empresas y personas ficticias.</p>
        </div>
    );
}
