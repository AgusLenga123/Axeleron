import { Reveal, SectionHeading, Serif } from "@/components/landing/ui";

type Testimonial = {
    quote: string;
    name: string;
    role: string;
    business: string;
    city?: string;
};

// TODO: cargar testimonios REALES de clientes de Stocka, con su autorización. No inventar.
// Mientras la lista esté vacía, la sección no se muestra.
const testimonials: Testimonial[] = [];

export function Testimonials() {
    if (testimonials.length === 0) return null;

    return (
        <section className="relative py-20 md:py-28">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Clientes"
                    title={
                        <>
                            Comercios que ya <Serif className="text-brand">usan Stocka.</Serif>
                        </>
                    }
                />
                <div className="mx-auto mt-14 grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {testimonials.map((t, i) => (
                        <Reveal key={t.name} delay={i * 0.05} className="h-full">
                            <figure className="flex h-full flex-col rounded-3xl border border-white/[0.08] bg-surface p-6">
                                <blockquote className="text-[15px] leading-relaxed text-white/85">“{t.quote}”</blockquote>
                                <figcaption className="mt-auto pt-6 text-sm">
                                    <p className="font-medium">{t.name}</p>
                                    <p className="text-muted-foreground">
                                        {t.role} · {t.business}
                                        {t.city ? ` · ${t.city}` : ""}
                                    </p>
                                </figcaption>
                            </figure>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
