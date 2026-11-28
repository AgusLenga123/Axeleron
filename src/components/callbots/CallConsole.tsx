"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, CalendarCheck, Check, Landmark, PhoneCall, UserRound, Users } from "lucide-react";
import { cn } from "@/lib/utils";

type Line = { who: "bot" | "user"; text: string };
type Scenario = {
    id: string;
    tab: string;
    icon: React.ElementType;
    company: string;
    contact: string;
    direction: "Saliente" | "Entrante";
    lines: Line[];
    /** `at`: cantidad de líneas mostradas a partir de la cual la acción aparece como hecha. */
    actions: { text: string; at: number }[];
    result: string;
};

// Conversaciones de ejemplo con empresas y personas ficticias.
const scenarios: Scenario[] = [
    {
        id: "turnos",
        tab: "Turnos",
        icon: CalendarCheck,
        company: "Clínica Del Parque",
        contact: "Laura G.",
        direction: "Saliente",
        lines: [
            { who: "bot", text: "Hola, ¿hablo con Laura? Te llamo de Clínica Del Parque por tu turno de mañana a las 10 con la Dra. Pérez." },
            { who: "user", text: "Sí, soy yo. Uh, mañana no llego… ¿se puede pasar?" },
            { who: "bot", text: "Claro. Tengo el jueves a las 11:30 o el viernes a las 9. ¿Cuál te queda mejor?" },
            { who: "user", text: "El viernes a las 9." },
            { who: "bot", text: "Listo, te pasé al viernes a las 9. Te mando la confirmación por WhatsApp. ¡Que tengas buen día!" },
        ],
        actions: [
            { text: "Identificó a la paciente", at: 2 },
            { text: "Consultó la agenda disponible", at: 3 },
            { text: "Reprogramó el turno", at: 5 },
            { text: "Envió confirmación por WhatsApp", at: 5 },
            { text: "Liberó el horario de mañana", at: 6 },
        ],
        result: "Turno reprogramado",
    },
    {
        id: "cobranzas",
        tab: "Cobranzas",
        icon: Landmark,
        company: "Crédito Andes",
        contact: "Martín R.",
        direction: "Saliente",
        lines: [
            { who: "bot", text: "Hola Martín, te llamo de Crédito Andes. Tu cuota 4 venció hace 3 días. ¿Podés regularizarla esta semana?" },
            { who: "user", text: "Sí, perdón, se me pasó. ¿Lo puedo pagar el viernes?" },
            { who: "bot", text: "Perfecto, lo dejo agendado para el viernes. ¿Te mando el link de pago por WhatsApp?" },
            { who: "user", text: "Dale, mandámelo." },
            { who: "bot", text: "Ya te lo envié. Si el viernes sigue pendiente, te aviso. ¡Gracias, Martín!" },
        ],
        actions: [
            { text: "Validó identidad y deuda", at: 2 },
            { text: "Registró promesa de pago", at: 3 },
            { text: "Envió link de pago por WhatsApp", at: 5 },
            { text: "Programó un recordatorio", at: 5 },
            { text: "Actualizó el CRM", at: 6 },
        ],
        result: "Promesa de pago",
    },
    {
        id: "leads",
        tab: "Leads",
        icon: Users,
        company: "Ribera Propiedades",
        contact: "Sofía M.",
        direction: "Saliente",
        lines: [
            { who: "bot", text: "Hola Sofía, soy el asistente de Ribera Propiedades. Dejaste una consulta por el 3 ambientes en Olivos. ¿Tenés un minuto?" },
            { who: "user", text: "Sí, justo lo estaba mirando." },
            { who: "bot", text: "Genial. ¿Lo buscás para vivir o para invertir, y con qué presupuesto aproximado?" },
            { who: "user", text: "Para vivir. Hasta 180 mil dólares, más o menos." },
            { who: "bot", text: "Entra perfecto. ¿Te agendo una visita con Juan el sábado a las 11?" },
            { who: "user", text: "Sí, el sábado me viene bien." },
        ],
        actions: [
            { text: "Llamó al lead a minutos de la consulta", at: 1 },
            { text: "Calificó intención y presupuesto", at: 4 },
            { text: "Agendó la visita con el vendedor", at: 6 },
            { text: "Cargó el lead calificado en el CRM", at: 6 },
            { text: "Avisó a Juan por WhatsApp", at: 7 },
        ],
        result: "Visita agendada",
    },
];

const STEP_MS = 2200;

export function CallConsole() {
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
    const speaking = !done && step > 0 ? scenario.lines[Math.min(step, total) - 1]?.who : undefined;
    const seconds = Math.min(step, total + 1) * 7;
    const clock = `00:${String(seconds).padStart(2, "0")}`;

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
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Axeliron Voice</span>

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
                                    <motion.span layoutId="scenario-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                                )}
                                <s.icon className="relative h-3.5 w-3.5" />
                                <span className="relative">{s.tab}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid md:grid-cols-[1.35fr_1fr]">
                    {/* Llamada */}
                    <div className="border-b border-white/[0.06] p-4 md:border-b-0 md:border-r md:p-6">
                        <div className="flex items-center gap-3">
                            <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-violet to-cyan">
                                <PhoneCall className="h-5 w-5 text-white" />
                                {!done && <span className="absolute inset-0 animate-pulse-ring rounded-2xl bg-cyan/40" aria-hidden />}
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-[15px] font-medium">
                                    {scenario.company} <span className="text-muted-foreground">→ {scenario.contact}</span>
                                </p>
                                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                                    Llamada {scenario.direction.toLowerCase()} ·{" "}
                                    <span className={done ? "text-lime" : "text-cyan"}>{done ? "Finalizada" : "En curso"}</span>
                                </p>
                            </div>
                            <span className="font-mono text-sm tabular-nums text-white/70" suppressHydrationWarning>
                                {clock}
                            </span>
                        </div>

                        <Waveform active={!!speaking} bot={speaking === "bot"} />

                        <div className="mt-4 flex h-[300px] flex-col justify-end gap-2.5 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_18%)] md:h-[290px]">
                            <AnimatePresence initial={false}>
                                {visible.map((line, i) => (
                                    <motion.div
                                        key={`${scenario.id}-${i}`}
                                        layout
                                        initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                        className={cn("flex items-end gap-2", line.who === "user" && "flex-row-reverse")}
                                    >
                                        <span
                                            className={cn(
                                                "grid h-7 w-7 shrink-0 place-items-center rounded-full",
                                                line.who === "bot" ? "bg-violet/20 text-violet" : "bg-white/[0.06] text-white/70"
                                            )}
                                        >
                                            {line.who === "bot" ? <Bot className="h-3.5 w-3.5" /> : <UserRound className="h-3.5 w-3.5" />}
                                        </span>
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
                                        <span className="text-sm text-muted-foreground">Sin intervención humana</span>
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

const BARS = 38;
const heights = Array.from({ length: BARS }, (_, i) => 0.25 + 0.75 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)));

function Waveform({ active, bot }: { active: boolean; bot: boolean }) {
    return (
        <div className="mt-5 flex h-10 items-center gap-[3px]" aria-hidden>
            {heights.map((h, i) => (
                <motion.span
                    key={i}
                    className={cn("w-full rounded-full", bot ? "bg-gradient-to-t from-violet to-cyan" : "bg-white/40")}
                    animate={active ? { scaleY: [h * 0.4, h, h * 0.55, h * 0.9, h * 0.4] } : { scaleY: 0.08 }}
                    transition={active ? { duration: 1.1 + (i % 5) * 0.12, repeat: Infinity, ease: "easeInOut", delay: (i % 7) * 0.05 } : { duration: 0.4 }}
                    style={{ height: "100%", originY: 0.5 }}
                />
            ))}
        </div>
    );
}
