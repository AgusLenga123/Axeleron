"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize, Minimize, Pause, Play, RotateCcw, RotateCw, Volume1, Volume2, VolumeX } from "lucide-react";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const speeds = [1, 1.25, 1.5, 2];

function formatTime(s: number) {
    if (!Number.isFinite(s) || s < 0) s = 0;
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
}

/** Barra horizontal arrastrable (progreso y volumen). value y buffered van de 0 a 1. */
function Slider({
    value,
    buffered,
    onChange,
    onScrub,
    label,
    format,
    className,
}: {
    value: number;
    buffered?: number;
    onChange: (v: number) => void;
    onScrub?: (scrubbing: boolean) => void;
    label: string;
    format?: (v: number) => string;
    className?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [hover, setHover] = useState<number | null>(null);
    const [dragging, setDragging] = useState(false);

    const ratioAt = (clientX: number) => {
        const rect = ref.current!.getBoundingClientRect();
        return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    };

    return (
        <div
            ref={ref}
            role="slider"
            tabIndex={0}
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(value * 100)}
            aria-valuetext={format ? format(value) : undefined}
            onPointerDown={(e) => {
                e.stopPropagation();
                e.currentTarget.setPointerCapture(e.pointerId);
                setDragging(true);
                onScrub?.(true);
                onChange(ratioAt(e.clientX));
            }}
            onPointerMove={(e) => {
                const r = ratioAt(e.clientX);
                setHover(r);
                if (dragging) onChange(r);
            }}
            onPointerUp={(e) => {
                e.currentTarget.releasePointerCapture(e.pointerId);
                setDragging(false);
                onScrub?.(false);
            }}
            onPointerLeave={() => setHover(null)}
            onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                    e.preventDefault();
                    e.stopPropagation();
                    onChange(Math.min(1, value + 0.05));
                } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                    e.preventDefault();
                    e.stopPropagation();
                    onChange(Math.max(0, value - 0.05));
                }
            }}
            onClick={(e) => e.stopPropagation()}
            className={cn("group/slider relative flex h-4 cursor-pointer touch-none items-center outline-none", className)}
        >
            <div className="relative h-1 w-full overflow-hidden rounded-full bg-white/20 transition-[height] duration-150 group-hover/slider:h-1.5 group-focus-visible/slider:h-1.5">
                {buffered !== undefined && <div className="absolute inset-y-0 left-0 bg-white/30" style={{ width: `${buffered * 100}%` }} />}
                {hover !== null && buffered !== undefined && (
                    <div className="absolute inset-y-0 left-0 bg-white/20" style={{ width: `${hover * 100}%` }} />
                )}
                <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-violet to-cyan" style={{ width: `${value * 100}%` }} />
            </div>
            <span
                className={cn(
                    "pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_4px_rgba(34,211,238,0.25)] transition-transform duration-150",
                    dragging ? "scale-100" : "scale-0 group-hover/slider:scale-100 group-focus-visible/slider:scale-100"
                )}
                style={{ left: `${value * 100}%` }}
            />
            {format && hover !== null && (
                <span
                    className="pointer-events-none absolute bottom-full mb-2 -translate-x-1/2 rounded-md bg-black/80 px-2 py-1 font-mono text-[11px] tabular-nums text-white backdrop-blur"
                    style={{ left: `${hover * 100}%` }}
                >
                    {format(hover)}
                </span>
            )}
        </div>
    );
}

function IconButton({ label, onClick, children, className }: { label: string; onClick: () => void; children: React.ReactNode; className?: string }) {
    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            onClick={(e) => {
                e.stopPropagation();
                onClick();
            }}
            className={cn(
                "grid h-9 w-9 place-items-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:bg-white/10 focus-visible:outline-none",
                className
            )}
        >
            {children}
        </button>
    );
}

/**
 * Reproductor de video con controles propios: barra de progreso con vista previa del tiempo,
 * saltos de 10 s, volumen, velocidad y pantalla completa. Atajos: espacio/K, ←/→, M, F.
 */
export function VideoPlayer({
    src,
    poster = 3,
    posterImage,
    title,
}: {
    src: string;
    /** Segundo desde el que arranca el video. */
    poster?: number;
    /** Imagen de portada antes del play. */
    posterImage?: string;
    title: string;
}) {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const [started, setStarted] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [current, setCurrent] = useState(0);
    const [duration, setDuration] = useState(0);
    const [buffered, setBuffered] = useState(0);
    const [volume, setVolume] = useState(1);
    const [muted, setMuted] = useState(false);
    const [speed, setSpeed] = useState(1);
    const [fullscreen, setFullscreen] = useState(false);
    const [controlsVisible, setControlsVisible] = useState(true);
    const [scrubbing, setScrubbing] = useState(false);

    const video = () => videoRef.current;

    // Progreso suave mientras reproduce
    useEffect(() => {
        if (!playing) return;
        let raf = 0;
        const tick = () => {
            const v = videoRef.current;
            if (v) setCurrent(v.currentTime);
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [playing]);

    // Si los metadatos cargaron antes de hidratar, el evento ya pasó: tomamos la duración acá
    useEffect(() => {
        const v = videoRef.current;
        if (v && v.readyState >= 1 && Number.isFinite(v.duration)) setDuration(v.duration);
    }, []);

    useEffect(() => {
        const onChange = () => setFullscreen(document.fullscreenElement === containerRef.current);
        document.addEventListener("fullscreenchange", onChange);
        return () => document.removeEventListener("fullscreenchange", onChange);
    }, []);

    const showControls = useCallback(() => {
        setControlsVisible(true);
        if (hideTimer.current) clearTimeout(hideTimer.current);
        hideTimer.current = setTimeout(() => {
            if (videoRef.current && !videoRef.current.paused) setControlsVisible(false);
        }, 2500);
    }, []);

    useEffect(() => () => {
        if (hideTimer.current) clearTimeout(hideTimer.current);
    }, []);

    const start = () => {
        const v = video();
        if (!v) return;
        setStarted(true);
        v.currentTime = 0; // la portada es un cuadro del medio; el video arranca desde el principio
        void v.play();
        showControls();
        containerRef.current?.focus({ preventScroll: true });
    };

    const togglePlay = () => {
        const v = video();
        if (!v) return;
        if (!started) return start();
        if (v.paused) void v.play();
        else v.pause();
        showControls();
    };

    const seekTo = (t: number) => {
        const v = video();
        if (!v || !duration) return;
        v.currentTime = Math.min(duration, Math.max(0, t));
        setCurrent(v.currentTime);
        showControls();
    };

    const changeVolume = (val: number) => {
        const v = video();
        if (!v) return;
        v.volume = val;
        v.muted = val === 0;
        setVolume(val);
        setMuted(val === 0);
    };

    const toggleMute = () => {
        const v = video();
        if (!v) return;
        const next = !v.muted;
        v.muted = next;
        setMuted(next);
        if (!next && v.volume === 0) changeVolume(0.6);
    };

    const cycleSpeed = () => {
        const v = video();
        if (!v) return;
        const next = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
        v.playbackRate = next;
        setSpeed(next);
    };

    const toggleFullscreen = () => {
        const el = containerRef.current;
        const v = video() as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
        if (!el || !v) return;
        if (document.fullscreenElement) void document.exitFullscreen();
        else if (el.requestFullscreen) void el.requestFullscreen();
        else v.webkitEnterFullscreen?.(); // iPhone
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (!started) return;
        const key = e.key.toLowerCase();
        if (key === " " || key === "k") {
            e.preventDefault();
            togglePlay();
        } else if (key === "arrowright") {
            e.preventDefault();
            seekTo(current + 5);
        } else if (key === "arrowleft") {
            e.preventDefault();
            seekTo(current - 5);
        } else if (key === "m") {
            toggleMute();
        } else if (key === "f") {
            toggleFullscreen();
        }
    };

    const visible = !started || !playing || controlsVisible || scrubbing;
    const VolumeIcon = muted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

    return (
        <div
            ref={containerRef}
            tabIndex={-1}
            onKeyDown={onKeyDown}
            onPointerMove={started ? showControls : undefined}
            onPointerLeave={() => playing && !scrubbing && setControlsVisible(false)}
            className={cn("group absolute inset-0 select-none overflow-hidden bg-black outline-none", started && playing && !visible && "cursor-none")}
        >
            <video
                ref={videoRef}
                // #t=N hace que el navegador pinte ese cuadro como portada
                src={`${src}#t=${poster}`}
                poster={posterImage}
                preload="metadata"
                playsInline
                onClick={togglePlay}
                onDoubleClick={toggleFullscreen}
                onPlay={() => {
                    if (!started) track("video_play", { video: title });
                    setStarted(true);
                    setPlaying(true);
                }}
                onPause={() => {
                    setPlaying(false);
                    setControlsVisible(true);
                }}
                onEnded={() => {
                    setPlaying(false);
                    setControlsVisible(true);
                }}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onDurationChange={(e) => setDuration(e.currentTarget.duration)}
                onTimeUpdate={(e) => !playing && setCurrent(e.currentTarget.currentTime)}
                onProgress={(e) => {
                    const v = e.currentTarget;
                    if (v.buffered.length && v.duration) setBuffered(v.buffered.end(v.buffered.length - 1) / v.duration);
                }}
                className="absolute inset-0 h-full w-full object-contain"
            />

            {/* Portada con botón de play */}
            {!started && (
                <button
                    type="button"
                    onClick={start}
                    aria-label={`Reproducir: ${title}`}
                    className="group/play absolute inset-0 grid place-items-center bg-black/35 transition-colors hover:bg-black/20"
                >
                    <span className="relative grid h-20 w-20 place-items-center rounded-full bg-white text-black shadow-[0_8px_40px_-8px_rgba(139,92,246,0.8)] transition-transform group-hover/play:scale-105">
                        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-white/30" aria-hidden />
                        <Play className="relative ml-1 h-8 w-8 fill-black" />
                    </span>
                </button>
            )}

            {/* Ícono central cuando está en pausa */}
            <AnimatePresence>
                {started && !playing && !scrubbing && (
                    <motion.button
                        type="button"
                        aria-label="Reproducir"
                        onClick={togglePlay}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/70"
                    >
                        <Play className="ml-0.5 h-7 w-7 fill-white" />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Barra de controles */}
            {started && (
                <div
                    className={cn(
                        "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-3 pb-2 pt-12 transition-opacity duration-300 sm:px-4 sm:pb-3",
                        visible ? "opacity-100" : "pointer-events-none opacity-0"
                    )}
                >
                    <Slider
                        label="Progreso del video"
                        value={duration ? current / duration : 0}
                        buffered={buffered}
                        onChange={(r) => seekTo(r * duration)}
                        onScrub={setScrubbing}
                        format={(r) => formatTime(r * duration)}
                    />

                    <div className="mt-1 flex items-center gap-0.5 sm:gap-1">
                        <IconButton label={playing ? "Pausar (K)" : "Reproducir (K)"} onClick={togglePlay}>
                            {playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
                        </IconButton>
                        <IconButton label="Retroceder 10 s" onClick={() => seekTo(current - 10)} className="hidden sm:grid">
                            <RotateCcw className="h-[18px] w-[18px]" />
                        </IconButton>
                        <IconButton label="Adelantar 10 s" onClick={() => seekTo(current + 10)} className="hidden sm:grid">
                            <RotateCw className="h-[18px] w-[18px]" />
                        </IconButton>

                        <div className="group/vol flex items-center">
                            <IconButton label={muted ? "Activar sonido (M)" : "Silenciar (M)"} onClick={toggleMute}>
                                <VolumeIcon className="h-5 w-5" />
                            </IconButton>
                            <div className="hidden w-0 overflow-hidden transition-[width] duration-200 group-focus-within/vol:w-20 group-hover/vol:w-20 sm:block">
                                <Slider label="Volumen" value={muted ? 0 : volume} onChange={changeVolume} className="mx-2 w-16" />
                            </div>
                        </div>

                        <span className="ml-1 font-mono text-xs tabular-nums text-white/85">
                            {formatTime(current)} <span className="text-white/45">/ {formatTime(duration)}</span>
                        </span>

                        <span className="flex-1" />

                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                cycleSpeed();
                            }}
                            aria-label={`Velocidad ${speed}x`}
                            title="Velocidad"
                            className="h-7 rounded-full border border-white/15 px-2.5 font-mono text-[11px] tabular-nums text-white/85 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
                        >
                            {speed}x
                        </button>
                        <IconButton label={fullscreen ? "Salir de pantalla completa (F)" : "Pantalla completa (F)"} onClick={toggleFullscreen}>
                            {fullscreen ? <Minimize className="h-[18px] w-[18px]" /> : <Maximize className="h-[18px] w-[18px]" />}
                        </IconButton>
                    </div>
                </div>
            )}
        </div>
    );
}
