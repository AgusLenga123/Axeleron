import Link from "next/link";
import { CalendarDays, Check, ChevronRight } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { breadcrumbSchema, faqSchema, graph, type Faq } from "@/lib/schema";
import { stockaPagePath, type StockaPage } from "@/content/stocka-pages";
import { CtaButton, Eyebrow, Reveal, SectionHeading, Serif } from "@/components/landing/ui";
import { FAQ } from "@/components/landing/FAQ";
import { StickyCTA } from "@/components/landing/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { ComingSoonBadge } from "@/components/stocka/ComingSoonBadge";
import { DemoVideo } from "@/components/stocka/Demos";
import { Plans } from "@/components/stocka/Plans";
import { TrialCta, TrialLink } from "@/components/stocka/TrialCta";
import { WaitlistForm } from "@/components/stocka/WaitlistForm";

const tones = { neg: "text-rose-400", pos: "text-lime", warn: "text-amber-300" };

/** Agenda con Calendly de la home (estas páginas no tienen una propia). */
const agendaHref = "/#agendar";

/** Pinta la palabra "IA" del titular con el estilo de marca de la home (cursiva + gradiente). */
function BrandIA({ text }: { text: string }) {
    return text.split(/\b(IA)\b/).map((part, i) =>
        part === "IA" ? (
            <Serif key={i} className="text-brand pr-[0.06em]">
                IA
            </Serif>
        ) : (
            part
        )
    );
}

/** Template de las páginas /stocka/<slug>/. El contenido sale de content/stocka-pages.ts. */
export function StockaPageTemplate({ page }: { page: StockaPage }) {
    const path = stockaPagePath(page.slug);
    const faqs = page.faqs.filter((f): f is Faq => f.a !== null);
    const crumbs = [
        { name: "Stocka", path: "/" },
        { name: page.navLabel, path },
    ];

    return (
        <main className="min-h-screen overflow-x-clip bg-background text-foreground">
            <JsonLd data={graph(breadcrumbSchema(crumbs), ...(faqs.length ? [faqSchema(faqs)] : []))} />

            {/* Hero */}
            <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
                <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" />
                <div className="pointer-events-none absolute left-1/2 top-[-280px] h-[560px] w-[1000px] -translate-x-1/2 rounded-full bg-[conic-gradient(from_90deg,rgba(139,92,246,0.35),rgba(163,230,53,0.18),rgba(34,211,238,0.25),rgba(139,92,246,0.35))] opacity-50 blur-[120px]" />

                <div className="container relative mx-auto max-w-4xl px-4 text-center">
                    <nav aria-label="Ruta de navegación" className="flex justify-center">
                        <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-muted-foreground">
                            {crumbs.map((c, i) => (
                                <li key={c.path} className="flex items-center gap-1.5">
                                    {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-white/30" aria-hidden />}
                                    {i < crumbs.length - 1 ? (
                                        <Link href={c.path} className="hover:text-foreground">
                                            {c.name}
                                        </Link>
                                    ) : (
                                        <span aria-current="page" className="text-foreground/80">
                                            {c.name}
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ol>
                    </nav>

                    {/* Igual que la home: H1 chico con las palabras de búsqueda y, abajo, el titular grande. */}
                    <h1 className="mx-auto mt-7 max-w-2xl text-balance text-lg font-medium leading-snug tracking-tight text-foreground/85 md:text-xl">
                        {page.h1}
                    </h1>
                    <p className="mt-4 text-balance text-[44px] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl md:text-7xl">
                        <BrandIA text={page.headline} />
                        {page.comingSoon && <ComingSoonBadge className="ml-3 translate-y-[-0.35em] align-middle text-xs md:text-sm" />}
                    </p>
                    <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">{page.intro}</p>

                    <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        {page.waitlist ? (
                            <>
                                <CtaButton href="#lista-de-espera" className="h-14 w-full px-8 text-base sm:w-auto">
                                    Anotarme en la lista de espera
                                </CtaButton>
                                <TrialCta ubicacion={`${page.slug}_hero`} variant="ghost" arrow={false} className="h-14 w-full px-8 text-base sm:w-auto" />
                            </>
                        ) : (
                            <>
                                <TrialCta ubicacion={`${page.slug}_hero`} className="h-14 w-full px-8 text-base sm:w-auto" />
                                <CtaButton href="#planes" variant="ghost" arrow={false} className="h-14 w-full px-8 text-base sm:w-auto">
                                    Ver planes
                                </CtaButton>
                            </>
                        )}
                    </div>
                    <p className="mt-5 text-sm text-muted-foreground">14 días gratis · Sin tarjeta · Hasta 3 sucursales</p>
                </div>
            </section>

            {/* Dolores y cómo los resuelve Stocka */}
            <section className="relative py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <SectionHeading eyebrow="Cómo te ayuda Stocka" title={page.painsHeading} />
                    <div
                        className={cn(
                            "mx-auto mt-14 grid gap-4 md:grid-cols-2",
                            page.pains.length % 3 === 0 ? "max-w-6xl lg:grid-cols-3" : "max-w-5xl"
                        )}
                    >
                        {page.pains.map((p, i) => (
                            <Reveal key={p.title} delay={i * 0.05} className="h-full">
                                <div className="flex h-full flex-col rounded-3xl border border-white/[0.08] bg-surface p-6 md:p-7">
                                    <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
                                    <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{p.pain}</p>
                                    <p className="mt-4 flex gap-2.5 border-t border-white/[0.06] pt-4 text-[15px] leading-relaxed text-white/85">
                                        <Check className="mt-1 h-4 w-4 shrink-0 text-lime" strokeWidth={3} aria-hidden />
                                        <span>{p.solution}</span>
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Video demo: el mismo de la home */}
            <section id="demo" className="relative scroll-mt-24 py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <SectionHeading
                        eyebrow="Software real, sin maquetas"
                        title={
                            <>
                                Miralo <Serif className="text-brand">en acción.</Serif>
                            </>
                        }
                        subtitle="Un recorrido real grabado directo desde Stocka POS y el panel de administración."
                    />
                    <Reveal delay={0.1} className="mx-auto mt-12 max-w-5xl md:mt-14">
                        <DemoVideo />
                    </Reveal>
                </div>
            </section>

            {/* Ejemplo concreto */}
            <section className="relative py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
                        <div>
                            <Reveal>
                                <Eyebrow>Ejemplo</Eyebrow>
                            </Reveal>
                            <Reveal delay={0.05}>
                                <h2 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.035em] md:text-5xl">{page.example.heading}</h2>
                            </Reveal>
                            <Reveal delay={0.1}>
                                <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{page.example.text}</p>
                            </Reveal>
                        </div>
                        <Reveal delay={0.1}>
                            <div className="rounded-3xl border border-white/[0.08] bg-surface p-2">
                                <div className="rounded-2xl border border-white/[0.08] bg-background/60">
                                    <p className="border-b border-white/[0.06] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                                        {page.example.sheetTitle}
                                    </p>
                                    <dl className="divide-y divide-white/[0.05] px-5">
                                        {page.example.rows.map((r) => (
                                            <div key={r.label} className="flex items-baseline justify-between gap-4 py-3 text-sm">
                                                <dt className="text-white/70">{r.label}</dt>
                                                <dd className={cn("text-right font-mono tabular-nums", r.tone ? tones[r.tone] : "text-foreground")}>{r.value}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                </div>
                            </div>
                            {page.example.footnote && <p className="mt-3 text-center text-xs text-muted-foreground">{page.example.footnote}</p>}
                        </Reveal>
                    </div>

                    {page.note && (
                        <Reveal delay={0.1} className="mx-auto mt-12 max-w-6xl">
                            <p className="flex flex-col items-start gap-3 rounded-2xl border border-white/[0.08] bg-surface px-5 py-4 text-sm leading-relaxed text-white/80 sm:flex-row sm:items-center">
                                {page.note.comingSoon && <ComingSoonBadge />}
                                <span>{page.note.text}</span>
                            </p>
                        </Reveal>
                    )}
                </div>
            </section>

            {/* CTA: lista de espera o prueba gratis, y link a la agenda */}
            <section id={page.waitlist ? "lista-de-espera" : undefined} className="relative scroll-mt-24 px-4 py-16 md:py-24">
                <Reveal className="relative mx-auto max-w-5xl overflow-hidden rounded-[36px] border border-white/10 bg-surface px-6 py-14 md:px-14 md:py-20">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.3),transparent_60%)]" />
                    <div className="relative mx-auto max-w-2xl text-center">
                        <h2 className="text-balance text-3xl font-semibold leading-[1.05] tracking-[-0.04em] md:text-5xl">
                            {page.cta.heading}
                        </h2>
                        <p className="mt-4 text-lg text-muted-foreground">{page.cta.text}</p>

                        {page.waitlist ? (
                            <>
                                <WaitlistForm className="mt-10 text-left" />
                                <div className="mt-10 border-t border-white/[0.08] pt-8">
                                    <p className="text-[15px] text-white/80">Mientras tanto, empezá hoy con stock, caja y punto de venta.</p>
                                    <div className="mt-5 flex justify-center">
                                        <TrialCta ubicacion={`${page.slug}_cta`} variant="ghost" className="h-12 w-full px-7 sm:w-auto" />
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                                <TrialCta ubicacion={`${page.slug}_cta`} className="h-14 w-full px-8 text-base sm:w-auto" />
                            </div>
                        )}

                        <p className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                            <CalendarDays className="h-4 w-4 text-cyan" aria-hidden />
                            ¿Preferís que te lo mostremos?{" "}
                            <Link href={agendaHref} className="text-foreground underline underline-offset-4 hover:text-cyan">
                                Agendá una demo
                            </Link>
                        </p>
                    </div>
                </Reveal>
            </section>

            <Plans />

            {faqs.length > 0 && <FAQ faqs={faqs} />}

            <StickyCTA
                summary={
                    <>
                        <span className="font-semibold">Stocka ERP</span>
                        <span className="text-muted-foreground"> · 14 días</span>
                    </>
                }
                whatsappMessage={site.stocka.whatsappMessage}
                ctaElement={<TrialLink ubicacion={`${page.slug}_sticky`} className="whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-sm font-medium text-black" />}
            />
        </main>
    );
}
