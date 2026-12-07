import type { MetadataRoute } from "next";
import { stockaPagePath, stockaPages } from "@/content/stocka-pages";

type SitemapEntry = {
    /** Ruta con barra final, como se sirve el sitio (trailingSlash: true). */
    path: string;
    priority: number;
    changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
};

// Páginas que van al sitemap. Para sumar una página nueva, agregala acá.
export const sitemapRoutes: SitemapEntry[] = [
    // Stocka (home)
    { path: "/", priority: 1, changeFrequency: "weekly" },
    // Páginas de Stocka por búsqueda: salen solas de content/stocka-pages.ts
    ...stockaPages.map((p): SitemapEntry => ({ path: stockaPagePath(p.slug), priority: 0.8, changeFrequency: "monthly" })),

    // Otros servicios de Axeliron
    { path: "/landings/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/chatbots/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/callbots/", priority: 0.7, changeFrequency: "monthly" },

    // Casos de landings por rubro (enlazados desde /landings/)
    ...[
        "hoteleria",
        "coach-fitness",
        "psicologia",
        "saas",
        "inmobiliaria",
        "estudio-juridico",
        "gastronomia",
        "cursos-online",
    ].map((slug): SitemapEntry => ({ path: `/rubros/${slug}/`, priority: 0.4, changeFrequency: "yearly" })),
];
