"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { track } from "@/lib/analytics";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

// Destino de la lista de espera de facturación electrónica.
// TODO: definir el destino real (endpoint propio, Google Apps Script → Sheet, Formspree, CRM…) y cargarlo en
// NEXT_PUBLIC_WAITLIST_ENDPOINT. Se envía un POST application/x-www-form-urlencoded con los campos del formulario.
// Mientras esté vacío, el envío abre un email a hola@axeliron.com con los datos cargados.
const endpoint = (process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT ?? "").trim();

const rubros = ["Ferretería", "Distribuidora", "Corralón", "Mayorista", "Cadena de locales", "Otro"];
const sucursales = ["1", "2 a 3", "4 a 10", "Más de 10"];

const field =
    "h-12 w-full rounded-xl border border-white/10 bg-background/60 px-4 text-[15px] text-foreground placeholder:text-white/35 focus:border-cyan/50 focus:outline-none focus:ring-2 focus:ring-cyan/30";

export function WaitlistForm({ className }: { className?: string }) {
    const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        if (data.get("empresa_web")) return; // honeypot: lo completan solo los bots

        const payload = {
            lista: "facturacion-electronica",
            comercio: String(data.get("comercio") ?? "").trim(),
            rubro: String(data.get("rubro") ?? ""),
            sucursales: String(data.get("sucursales") ?? ""),
            contacto: String(data.get("contacto") ?? "").trim(),
            pagina: window.location.pathname,
        };

        // Sin datos personales en el evento: solo rubro y sucursales.
        track("facturacion_waitlist_submit", { rubro: payload.rubro, sucursales: payload.sucursales, destino: endpoint ? "endpoint" : "email" });

        if (!endpoint) {
            const body = [
                "Quiero que me avisen cuando salga la facturación electrónica de Stocka.",
                "",
                `Comercio: ${payload.comercio}`,
                `Rubro: ${payload.rubro}`,
                `Sucursales: ${payload.sucursales}`,
                `Contacto: ${payload.contacto}`,
            ].join("\n");
            window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Lista de espera: facturación electrónica")}&body=${encodeURIComponent(body)}`;
            setStatus("done");
            return;
        }

        setStatus("sending");
        try {
            // no-cors: funciona con Apps Script y servicios de formularios sin configurar CORS (la respuesta no se lee).
            await fetch(endpoint, { method: "POST", mode: "no-cors", body: new URLSearchParams(payload) });
            setStatus("done");
            form.reset();
        } catch {
            setStatus("error");
        }
    }

    if (status === "done") {
        return (
            <div className={cn("rounded-2xl border border-lime/25 bg-lime/[0.06] p-6 text-center", className)} role="status">
                <Check className="mx-auto h-6 w-6 text-lime" strokeWidth={3} aria-hidden />
                <p className="mt-3 font-medium">¡Listo! Te avisamos apenas esté disponible.</p>
                {!endpoint && <p className="mt-1 text-sm text-muted-foreground">Si no se abrió tu correo, escribinos a {site.email}.</p>}
            </div>
        );
    }

    return (
        <form onSubmit={onSubmit} className={cn("grid gap-4 sm:grid-cols-2", className)} aria-label="Lista de espera de facturación electrónica">
            <label className="grid gap-1.5 text-sm sm:col-span-2">
                <span className="text-white/80">Nombre del comercio</span>
                <input name="comercio" required autoComplete="organization" className={field} placeholder="Ferretería San Martín" />
            </label>
            <label className="grid gap-1.5 text-sm">
                <span className="text-white/80">Rubro</span>
                <select name="rubro" required defaultValue="" className={field}>
                    <option value="" disabled>
                        Elegí tu rubro
                    </option>
                    {rubros.map((r) => (
                        <option key={r}>{r}</option>
                    ))}
                </select>
            </label>
            <label className="grid gap-1.5 text-sm">
                <span className="text-white/80">Cantidad de sucursales</span>
                <select name="sucursales" required defaultValue="" className={field}>
                    <option value="" disabled>
                        Elegí una opción
                    </option>
                    {sucursales.map((s) => (
                        <option key={s}>{s}</option>
                    ))}
                </select>
            </label>
            <label className="grid gap-1.5 text-sm sm:col-span-2">
                <span className="text-white/80">Email o WhatsApp</span>
                <input name="contacto" required autoComplete="email" className={field} placeholder="vos@comercio.com o 11 5555-5555" />
            </label>
            {/* Honeypot anti-spam, invisible para las personas */}
            <input name="empresa_web" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

            <button
                type="submit"
                disabled={status === "sending"}
                className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-black transition-opacity hover:opacity-90 disabled:opacity-60 sm:col-span-2"
            >
                {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                Avisame cuando esté
            </button>
            {status === "error" && (
                <p className="text-sm text-rose-400 sm:col-span-2" role="alert">
                    No pudimos enviar tus datos. Probá de nuevo o escribinos a {site.email}.
                </p>
            )}
        </form>
    );
}
