import type { Metadata } from "next";
import { site } from "./site";

/**
 * Metadata de una página con canonical propio, Open Graph (es_AR) y Twitter card.
 * `path` va con la barra final, igual que las URLs del sitio (trailingSlash: true): "/", "/landings/".
 * Las URLs absolutas salen de metadataBase (layout raíz).
 */
export function pageMetadata({
    path,
    title,
    description,
    ogTitle = title,
    ogDescription = description,
}: {
    path: string;
    title: string;
    description: string;
    ogTitle?: string;
    ogDescription?: string;
}): Metadata {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            title: ogTitle,
            description: ogDescription,
            url: path,
            siteName: site.name,
            type: "website",
            locale: "es_AR",
        },
        twitter: {
            card: "summary_large_image",
            title: ogTitle,
            description: ogDescription,
        },
    };
}
