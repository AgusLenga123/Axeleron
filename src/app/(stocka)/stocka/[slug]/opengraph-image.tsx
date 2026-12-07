import { ogSize, stockaOgImage } from "@/lib/og";
import { getStockaPage, stockaPages } from "@/content/stocka-pages";

// Imagen para compartir cada página /stocka/<slug>/, con su H1.
export const dynamicParams = false;
export const alt = "Stocka — ERP y punto de venta para comercios";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
    return stockaPages.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
    const page = getStockaPage((await params).slug);
    return stockaOgImage({
        title: page?.h1 ?? "Stocka — ERP y punto de venta para comercios",
        subtitle: page?.comingSoon ? "Próximamente · Stocka by Axeliron" : "Stocka · ERP y punto de venta para comercios",
    });
}
