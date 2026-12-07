import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { getStockaPage, stockaPagePath, stockaPages } from "@/content/stocka-pages";
import { StockaPageTemplate } from "@/components/stocka/StockaPageTemplate";

// Una página estática por cada objeto de content/stocka-pages.ts.
export const dynamicParams = false;

export function generateStaticParams() {
    return stockaPages.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const page = getStockaPage((await params).slug);
    if (!page) return {};
    return pageMetadata({ path: stockaPagePath(page.slug), title: page.title, description: page.description });
}

export default async function StockaSubpage({ params }: Props) {
    const page = getStockaPage((await params).slug);
    if (!page) notFound();
    return <StockaPageTemplate page={page} />;
}
