"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Boxes, Play, Sparkles, Store } from "lucide-react";
import { site } from "@/lib/site";
import { CtaButton, Serif } from "@/components/landing/ui";

const ease = [0.22, 1, 0.36, 1] as const;

export function StockaHero() {
    return (
        <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
            {/* Fondo */}
            <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" />
            <div className="pointer-events-none absolute left-1/2 top-[-280px] h-[620px] w-[1100px] -translate-x-1/2 rounded-full bg-[conic-gradient(from_90deg,rgba(139,92,246,0.35),rgba(163,230,53,0.18),rgba(34,211,238,0.25),rgba(139,92,246,0.35))] opacity-60 blur-[120px]" />

            <div className="container relative mx-auto px-4">
                <div className="mx-auto max-w-4xl text-center">
                    <motion.a
                        href="#demo"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease }}
                        className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 text-[13px] text-muted-foreground backdrop-blur transition-colors hover:border-white/20"
                    >
                        <span className="relative flex h-5 items-center gap-1.5 rounded-full bg-lime/15 px-2 font-mono text-[10px] uppercase tracking-wider text-lime">
                            <span className="relative flex h-1.5 w-1.5">
                                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-lime" />
                                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
                            </span>
                            Stocka
                        </span>
                        <span>El ERP con IA para pymes</span>
                        <span className="text-foreground transition-transform group-hover:translate-x-0.5">→</span>
                    </motion.a>

                    <motion.h1
                        initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.9, delay: 0.1, ease }}
                        className="mt-7 text-balance text-[44px] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-7xl md:text-[88px]"
                    >
                        Toda tu empresa
                        <br />
                        en un sistema. <Serif className="text-brand pr-2">Con IA.</Serif>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.25, ease }}
                        className="mx-auto mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl"
                    >
                        Stock, ventas, compras y caja en un solo lugar, con una IA que{" "}
                        <span className="font-medium text-foreground">te avisa qué reponer y responde tus preguntas</span>. Chau planillas.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.35, ease }}
                        className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
                    >
                        <CtaButton href="#agendar" className="h-14 w-full px-8 text-base sm:w-auto">
                            Agendá una demo gratis
                        </CtaButton>
                        <CtaButton href="#planes" variant="ghost" arrow={false} className="h-14 w-full px-8 text-base sm:w-auto">
                            Ver planes
                        </CtaButton>
                    </motion.div>

                    <motion.ul
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
                    >
                        {[
                            { icon: Boxes, text: "Stock en tiempo real" },
                            { icon: Sparkles, text: "IA integrada" },
                            { icon: Store, text: "Hecho para pymes" },
                        ].map(({ icon: Icon, text }) => (
                            <li key={text} className="flex items-center gap-2">
                                <Icon className="h-4 w-4 text-cyan" />
                                {text}
                            </li>
                        ))}
                    </motion.ul>
                </div>

                <motion.div
                    id="demo"
                    initial={{ opacity: 0, y: 60, rotateX: 18 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 1.2, delay: 0.45, ease }}
                    style={{ transformPerspective: 1600 }}
                    className="mx-auto mt-16 max-w-5xl scroll-mt-28 md:mt-20"
                >
                    <DemoVideo />
                </motion.div>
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
                        Demo · Stocka ERP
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
