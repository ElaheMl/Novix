import type { MetadataRoute } from "next";
import { locales } from "@/content/types";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `${site.url}/${locale}/`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: locale === "fa" ? 1 : 0.9,
    alternates: {
      languages: { fa: `${site.url}/fa/`, en: `${site.url}/en/` },
    },
  }));
}
