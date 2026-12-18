import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
    // Everything lives on the home page as sections.
    // The blog is left out until it has articles.
    return [{ url: siteConfig.url, lastModified: new Date() }];
}
