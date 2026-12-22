import type { MetadataRoute } from "next";
import { industries, industryHref } from "@/lib/industries";
import { serviceHref, services } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

/** Same pages, order, change frequency and priorities as the reference's sitemap. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [path: string, priority: number][] = [
    ["", 1],
    ["/services", 0.8],
    ...services.map((s): [string, number] => [serviceHref(s.slug), 0.6]),
    ["/industries", 0.8],
    ...industries.map((i): [string, number] => [industryHref(i.slug), 0.6]),
    ["/routes", 0.8],
    ["/about", 0.8],
    ["/quote", 0.8],
    ["/contact", 0.8],
    ["/track", 0.8],
    ["/resources/faq", 0.6],
    ["/resources/glossary", 0.6],
    ["/legal/privacy", 0.6],
    ["/legal/terms", 0.6],
  ];
  return pages.map(([path, priority]) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
