import { MetadataRoute } from "next";

import { visualImage } from "@/components/visuals";
import { DOCS, KINDS, articles } from "@/content";
import { pageContext } from "@/content/contexts";
import { TOOLS } from "@/content/tools";
import { CONTENT_UPDATED, SITE_URL } from "@/lib/site";

const lastModified = new Date(CONTENT_UPDATED);
/** The free tools launched after the last marketing content revision. */
const toolsModified = new Date("2026-12-15");
const legalModified = new Date("2026-10-23");

type Entry = MetadataRoute.Sitemap[number];

const page = (path: string, priority: number, changeFrequency: Entry["changeFrequency"] = "monthly"): Entry => ({
  url: `${SITE_URL}${path}`,
  lastModified,
  changeFrequency,
  priority,
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    page("", 1, "weekly"),
    ...KINDS.flatMap((kind) => [
      page(`/${kind}`, 0.9),
      // Each product page lists its own picture, so it can surface in image search.
      ...DOCS[kind].map((d) => ({
        ...page(`/${kind}/${d.slug}`, 0.8),
        images: [`${SITE_URL}${visualImage(d.hero.visual, pageContext(kind, d.slug)).url}`],
      })),
    ]),
    page("/pricing", 0.8),
    page("/demo", 0.8),
    page("/resources", 0.7, "weekly"),
    ...articles.map((a) => ({
      ...page(`/resources/${a.slug}`, 0.6),
      lastModified: new Date(a.published),
    })),
    { ...page("/tools", 0.7), lastModified: toolsModified },
    ...TOOLS.map((t) => ({ ...page(`/tools/${t.slug}`, 0.7), lastModified: toolsModified })),
    ...["/devices", "/integrations", "/faq", "/about", "/partners", "/contact"].map((p) => page(p, 0.6)),
    ...["/support", "/privacy", "/terms", "/delete-account"].map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: path === "/privacy" ? new Date("2026-12-07") : legalModified,
      changeFrequency: "yearly" as const,
      priority: path === "/support" ? 0.5 : 0.3,
    })),
  ];
}
