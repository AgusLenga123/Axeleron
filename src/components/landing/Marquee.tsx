const defaultNiches = [
    "Hoteles",
    "Coaches",
    "Clínicas",
    "Odontólogos",
    "Psicólogos",
    "Estudios jurídicos",
    "Inmobiliarias",
    "Gimnasios",
    "Consultores",
    "Restaurantes",
    "Ecommerce",
    "Cursos online",
    "Startups",
];

export function Marquee({ items: niches = defaultNiches, label = "Rubros con los que trabajamos" }: { items?: string[]; label?: string }) {
    return (
        <section aria-label={label} className="border-y border-white/[0.06] bg-surface/50 py-6">
            <div className="mask-fade-x flex overflow-hidden">
                <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused]">
                    {[...niches, ...niches].map((n, i) => (
                        // La segunda copia es solo para el loop visual: los lectores de pantalla la ignoran.
                        <span
                            key={i}
                            aria-hidden={i >= niches.length ? true : undefined}
                            className="flex items-center gap-10 whitespace-nowrap text-lg text-white/50 md:text-xl"
                        >
                            <span className={i % 3 === 1 ? "font-serif italic text-white/70" : "font-medium tracking-tight"}>{n}</span>
                            <span className="text-cyan/50">✦</span>
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
