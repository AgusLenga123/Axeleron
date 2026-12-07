"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading, Serif } from "@/components/landing/ui";

const flows = [
    {
        tab: "POS en vivo",
        window: "POS · Cobro en 3 pasos",
        title: "Cobro de mostrador sin despegar las manos del teclado",
        text: "Buscá o escaneá productos, presioná F12 y confirmá el cobro con Enter. El Ticket X se emite en el acto con el precio exacto calculado por el servidor.",
        points: ["Búsqueda instantánea y lector USB", "Cobro rápido con F12 + Enter", "Emisión inmediata de Ticket X"],
    },
    {
        tab: "Precios masivos",
        window: "Precios · Ajuste masivo con vista previa",
        title: "Actualizá toda una categoría con redondeo y vista previa",
        text: "Aplicá aumentos porcentuales o fijos, redondeá a $ 10 o $ 100 y revisá el precio viejo y nuevo de cada producto antes de confirmar la operación atómica.",
        points: ["Por categoría, lista o selección", "Redondeo configurable ($ 1, $ 10, $ 100)", "Vista previa viejo → nuevo antes de guardar"],
    },
    {
        tab: "Transferencias",
        window: "Transferencias · Recepción entre sucursales",
        title: "Mercadería en tránsito controlada de punta a punta",
        text: "Cuando enviás stock desde una sucursal hacia otra, queda en tránsito hasta que el destino confirma la recepción. Lo rechazado vuelve solo al origen.",
        points: ["Stock en tránsito trazable", "Confirmación exacta en destino", "Reintegro automático de diferencias"],
    },
    {
        tab: "Reportes y caja",
        window: "Inicio y turnos · Ventas y arqueo ciego",
        title: "Rentabilidad del año y diferencias de caja a la vista",
        text: "Seguí facturación, margen y evolución de ventas desde el tablero principal, y auditá cada turno cerrado con el detalle de esperado, contado y diferencia.",
        points: ["Facturación y margen hasta 365 días", "Turnos cerrados con arqueo ciego", "Faltantes y sobrantes identificados"],
    },
    {
        tab: "Auditoría inmutable",
        window: "Auditoría · Registro que nadie puede borrar",
        title: "Cada operación deja rastro con quién, cuándo y por qué",
        text: "Consultá el historial completo de eventos sensibles del comercio, expandí el detalle inmutable de cada acción y hacé seguimiento de productos dañados.",
        points: ["Historial inmutable por evento", "Detalle con usuario, fecha y motivo", "Control de productos dañados"],
    },
];

export function Demos() {
    const [active, setActive] = useState(0);
    const flow = flows[active];

    return (
        <section id="demo" className="relative scroll-mt-24 py-20 md:py-28">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Software real, sin maquetas"
                    title={
                        <>
                            Miralo <Serif className="text-brand">en acción.</Serif>
                        </>
                    }
                    subtitle="Un recorrido real grabado directo desde Stocka POS y el panel de administración. Después elegí un flujo para ver cómo se opera día a día."
                />

                <Reveal delay={0.1} className="mx-auto mt-14 max-w-5xl">
                    <DemoVideo />
                </Reveal>

                <div className="mx-auto mt-10 max-w-5xl">
                    <Reveal>
                        <div role="tablist" aria-label="Flujos de Stocka" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:justify-center md:px-0">
                            {flows.map((f, i) => (
                                <button
                                    key={f.tab}
                                    type="button"
                                    role="tab"
                                    aria-selected={i === active}
                                    onClick={() => setActive(i)}
                                    className={cn(
                                        "shrink-0 rounded-full border px-4 py-2 text-sm transition-colors",
                                        i === active
                                            ? "border-white bg-white font-medium text-black"
                                            : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/25 hover:text-foreground"
                                    )}
                                >
                                    {f.tab}
                                </button>
                            ))}
                        </div>
                    </Reveal>

                    <div className="mt-5 overflow-hidden rounded-3xl border border-white/[0.08] bg-surface" role="tabpanel">
                        <div className="border-b border-white/[0.06] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground md:px-8">
                            {flow.window}
                        </div>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.25 }}
                                className="grid gap-6 p-6 md:grid-cols-[1.3fr_1fr] md:gap-10 md:p-8"
                            >
                                <div>
                                    <h3 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">{flow.title}</h3>
                                    <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{flow.text}</p>
                                </div>
                                <ul className="space-y-3 self-center">
                                    {flow.points.map((p) => (
                                        <li key={p} className="flex items-center gap-3 text-[15px]">
                                            <span className="h-2 w-2 shrink-0 bg-cyan" />
                                            {p}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}

/** Video demo de Stocka. Con site.stocka.demoVideoUrl vacío muestra el espacio reservado. */
function DemoVideo() {
    const url = site.stocka.demoVideoUrl;
    const isFile = /\.(mp4|webm)$/i.test(url);

    return (
        <div className="relative">
            <div className="pointer-events-none absolute -inset-x-10 -top-10 bottom-0 -z-10 rounded-[3rem] bg-gradient-to-b from-violet/25 via-cyan/10 to-transparent blur-3xl" />

            <div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#0c0c11]/90 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] backdrop-blur">
                <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">
                    <div className="flex gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    </div>
                    <div className="mx-auto flex h-7 w-full max-w-xs items-center justify-center rounded-md bg-white/[0.04] font-mono text-[11px] text-muted-foreground">
                        Demo · Stocka POS y Admin
                    </div>
                    <span className="hidden w-[42px] sm:block" />
                </div>

                <div className="relative aspect-video">
                    {isFile ? (
                        <VideoFile src={url} />
                    ) : url ? (
                        <iframe
                            src={url}
                            title="Video demo de Stocka"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                            allowFullScreen
                            loading="lazy"
                            className="absolute inset-0 h-full w-full border-0"
                        />
                    ) : (
                        <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.14),transparent_65%)]">
                            <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]" />
                            <div className="relative flex flex-col items-center gap-5 text-center">
                                <span className="relative grid h-20 w-20 place-items-center rounded-full bg-white text-black shadow-[0_8px_40px_-8px_rgba(139,92,246,0.8)]">
                                    <span className="absolute inset-0 animate-pulse-ring rounded-full bg-white/30" aria-hidden />
                                    <Play className="relative ml-1 h-8 w-8 fill-black" />
                                </span>
                                <div>
                                    <p className="text-lg font-semibold tracking-tight md:text-xl">Mirá Stocka en acción</p>
                                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Video demo · próximamente</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

/** Video propio: muestra el primer cuadro con el botón de play y arranca con controles al hacer clic. */
function VideoFile({ src }: { src: string }) {
    const ref = useRef<HTMLVideoElement>(null);
    const [started, setStarted] = useState(false);

    const play = () => {
        const video = ref.current;
        if (!video) return;
        setStarted(true);
        video.currentTime = 0; // la portada está en el segundo 3; el video arranca desde el principio
        void video.play();
    };

    return (
        <>
            <video
                ref={ref}
                // #t=3 hace que el navegador pinte ese cuadro (la placa del título) como portada
                src={`${src}#t=3`}
                preload="metadata"
                playsInline
                controls={started}
                onPlay={() => setStarted(true)}
                className="absolute inset-0 h-full w-full bg-black object-contain"
            />
            {!started && (
                <button
                    type="button"
                    onClick={play}
                    aria-label="Reproducir el video demo de Stocka"
                    className="group absolute inset-0 grid place-items-center bg-black/35 transition-colors hover:bg-black/20"
                >
                    <span className="relative grid h-20 w-20 place-items-center rounded-full bg-white text-black shadow-[0_8px_40px_-8px_rgba(139,92,246,0.8)] transition-transform group-hover:scale-105">
                        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-white/30" aria-hidden />
                        <Play className="relative ml-1 h-8 w-8 fill-black" />
                    </span>
                </button>
            )}
        </>
    );
}
