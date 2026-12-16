"use client";

import ArticleReader from "@/components/ArticleReader";
import type { Article } from "@/lib/view";

export default function StoryClient({ article }: { article: Article }) {
  const handleLike = (id: string) => {
    void fetch(`/api/articles/${id}/react`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "like" }),
    }).catch(() => undefined);
  };

  return <ArticleReader article={article} onLike={handleLike} />;
}
