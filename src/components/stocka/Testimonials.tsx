import { Quote, Star } from "lucide-react";
import { Reveal, SectionHeading, Serif } from "@/components/landing/ui";

type Testimonial = {
    quote: string;
    name: string;
    /** De qué es dueño/a, p. ej. "Dueño de ferretería". */
    business: string;
    city: string;
    /** De 1 a 5 estrellas. */
    rating: number;
};

// TODO: testimonios de ejemplo. Reemplazarlos por testimonios reales de clientes de Stocka, con su autorización.
const testimonials: Testimonial[] = [
    {
        quote: "Con el arqueo ciego se terminaron las diferencias de caja que nadie sabía explicar. Ahora cierro el día desde el celular y sé exactamente qué pasó en cada turno.",
        name: "Martín Giménez",
        business: "Dueño de ferretería",
        city: "Rosario",
        rating: 5,
    },
    {
        quote: "Teníamos el stock repartido en tres planillas. Hoy veo cada depósito en tiempo real y dejamos de vender mercadería que no teníamos.",
        name: "Laura Benítez",
        business: "Dueña de distribuidora de bebidas",
        city: "Córdoba",
        rating: 5,
    },
    {
        quote: "Vendemos arena por metro, hierro por kilo y cemento por bolsa. Stocka lo maneja sin vueltas, y la lista de precios para el gremio sale sola.",
        name: "Diego Ferraro",
        business: "Dueño de corralón",
        city: "La Plata",
        rating: 5,
    },
    {
        quote: "Lo que más valoro es que nadie puede borrar una venta. Si algo se anula, sé quién fue, cuándo y por qué. Con cuatro locales, eso es dormir tranquila.",
        name: "Carolina Méndez",
        business: "Dueña de una cadena de librerías",
        city: "Mendoza",
        rating: 5,
    },
    {
        quote: "Nos ayudaron a pasar productos y clientes desde Excel y en una semana ya estábamos vendiendo. Le pido los reportes a Stocky y me los arma en segundos.",
        name: "Pablo Ruiz",
        business: "Dueño de mayorista de limpieza",
        city: "Mar del Plata",
        rating: 4,
    },
    {
        quote: "Probé varios sistemas y siempre terminaba pagando funciones que no usaba. Acá pago por sucursal y listo. Y el soporte responde rápido y en criollo.",
        name: "Sofía Acosta",
        business: "Dueña de almacén mayorista",
        city: "Neuquén",
        rating: 5,
    },
];

function Stars({ rating }: { rating: number }) {
    return (
        <div className="flex items-center gap-0.5" role="img" aria-label={`${rating} de 5 estrellas`}>
            {Array.from({ length: 5 }, (_, i) => (
                <Star
                    key={i}
                    aria-hidden
                    className={i < rating ? "size-4 fill-amber-300 text-amber-300" : "size-4 fill-white/10 text-white/10"}
                />
            ))}
        </div>
    );
}

function TestimonialCard({ t, hidden }: { t: Testimonial; hidden?: boolean }) {
    return (
        <figure
            aria-hidden={hidden || undefined}
            className="relative flex w-[300px] shrink-0 flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-surface p-6 transition-colors duration-500 hover:border-white/[0.16] md:w-[380px] md:p-7"
        >
            <Quote aria-hidden className="pointer-events-none absolute right-6 top-6 size-8 fill-white/[0.06] text-transparent" />
            <Stars rating={t.rating} />
            <blockquote className="mt-4 text-[15px] leading-relaxed text-white/85">“{t.quote}”</blockquote>
            <figcaption className="mt-auto pt-6 text-sm">
                <p className="font-medium">{t.name}</p>
                <p className="text-muted-foreground">
                    {t.business} · {t.city}
                </p>
            </figcaption>
        </figure>
    );
}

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
            </div>
            <Reveal delay={0.1} className="mask-fade-x mt-14 flex overflow-hidden">
                {/* Pista duplicada que se desplaza hacia la derecha en loop; se pausa al pasar el mouse. */}
                <div className="flex shrink-0 animate-marquee-right items-stretch gap-4 pr-4 hover:[animation-play-state:paused]">
                    {[...testimonials, ...testimonials].map((t, i) => (
                        <TestimonialCard key={i} t={t} hidden={i >= testimonials.length} />
                    ))}
                </div>
            </Reveal>
        </section>
    );
}
