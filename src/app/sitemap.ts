import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { sitemapRoutes } from "@/lib/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    return sitemapRoutes.map(({ path, priority, changeFrequency }) => ({
        url: new URL(path, site.url).toString(),
        priority,
        changeFrequency,
    }));
}
