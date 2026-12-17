import type { MetadataRoute } from "next";
import { db } from "@/db";
import { articles } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

const SITE_URL = "https://deltaupdate.com.ng";

const STATIC_PAGES = ["", "/about", "/contact", "/corrections", "/privacy", "/terms"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_PAGES.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "" ? "hourly" : "yearly",
    priority: path === "" ? 1 : 0.3,
  }));

  try {
    const rows = await db
      .select({ slug: articles.slug, updatedAt: articles.updatedAt })
      .from(articles)
      .where(eq(articles.status, "published"))
      .orderBy(desc(articles.publishedAtTs))
      .limit(5000);

    const articleEntries: MetadataRoute.Sitemap = rows.map((row) => ({
      url: `${SITE_URL}/news/${row.slug}`,
      lastModified: row.updatedAt,
      changeFrequency: "daily",
      priority: 0.7,
    }));

    return [...staticEntries, ...articleEntries];
  } catch (error) {
    // A database hiccup should degrade to the static pages, not break the
    // whole sitemap (and the build, if this ran at build time).
    console.error("sitemap", error);
    return staticEntries;
  }
}
