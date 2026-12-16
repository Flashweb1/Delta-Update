import { db } from "@/db";
import { articles } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import type { Article as ArticleRow } from "@/db/schema";

export const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Looks a story up by id or slug. Returns null if it doesn't exist, or if
 * it exists but isn't published and the caller isn't an authenticated
 * newsroom session (drafts stay invisible to readers).
 */
export async function findReaderArticle(
  idOrSlug: string,
  authed: boolean,
): Promise<ArticleRow | null> {
  const condition = UUID_PATTERN.test(idOrSlug)
    ? eq(articles.id, idOrSlug)
    : eq(articles.slug, idOrSlug);

  const [article] = await db.select().from(articles).where(condition).limit(1);
  if (!article) return null;
  if (article.status !== "published" && !authed) return null;
  return article;
}

/**
 * Increments the view counter only. Deliberately does not touch
 * updatedAt — a plain read should never make a story look freshly edited.
 */
export async function bumpViews(id: string): Promise<number | null> {
  const [updated] = await db
    .update(articles)
    .set({ views: sql`${articles.views} + 1` })
    .where(eq(articles.id, id))
    .returning({ views: articles.views });
  return updated?.views ?? null;
}
