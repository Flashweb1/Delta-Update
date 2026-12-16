import type { Metadata } from "next";
import { cache } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, Clock, MapPin } from "lucide-react";
import { findReaderArticle, findRelatedArticles } from "@/lib/articles";
import { isAuthenticated } from "@/lib/guard";
import { toArticleView, type Article } from "@/lib/view";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import StoryClient from "./StoryClient";

export const dynamic = "force-dynamic";

interface StoryPageProps {
  params: Promise<{ slug: string }>;
}

// cache(): generateMetadata and the page both need the story; this makes
// it one database round trip per request instead of two.
const loadStory = cache(async (slug: string) => {
  const row = await findReaderArticle(slug, await isAuthenticated());
  return row ? toArticleView(row) : null;
});

async function loadRelated(article: Article): Promise<Article[]> {
  try {
    const rows = await findRelatedArticles(article.id, article.category);
    return rows.map(toArticleView);
  } catch (error) {
    // Related stories are a nice-to-have; never fail the story itself over them.
    console.error("loadRelated", error);
    return [];
  }
}

export async function generateMetadata({ params }: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await loadStory(slug);
  if (!article) {
    return { title: "Story not found" };
  }

  // next/metadata resolves a relative image URL against metadataBase
  // (set in src/app/layout.tsx), so this works for both uploaded (/...)
  // and remote (https://...) images without branching here.
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/news/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.summary,
      url: `/news/${article.slug}`,
      images: [{ url: article.imageUrl }],
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.authorName],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.summary,
      images: [article.imageUrl],
    },
  };
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const article = await loadStory(slug);
  if (!article) notFound();
  const related = await loadRelated(article);

  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6 sm:py-8">
        <Link
          href="/"
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 transition hover:text-brand-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to the front page
        </Link>
        <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-8">
          <StoryClient article={article} />
        </div>

        {related.length > 0 && (
          <section aria-labelledby="more-stories" className="mt-10">
            <div className="mb-4 flex items-end justify-between border-b-2 border-brand-ink pb-2.5">
              <h2 id="more-stories" className="flex items-center gap-2.5 font-serif text-lg font-bold tracking-tight text-brand-ink">
                <span className="inline-block h-6 w-1 rounded-full bg-brand-red" aria-hidden="true" />
                More from Delta Updates
              </h2>
              <Link href="/" className="inline-flex items-center gap-0.5 text-xs font-bold text-brand-red hover:underline">
                All stories <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {related.map((story) => (
                <Link
                  key={story.id}
                  href={`/news/${story.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] bg-slate-100">
                    <Image
                      src={story.imageUrl}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, 280px"
                      className="object-cover"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded bg-brand-navy/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                      {story.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="line-clamp-3 text-sm font-bold leading-snug text-slate-900 transition-colors group-hover:text-brand-red">
                      {story.title}
                    </h3>
                    <p className="mt-auto flex items-center gap-3 pt-3 text-[11px] text-slate-500">
                      <span className="flex min-w-0 items-center gap-1">
                        <MapPin className="h-3 w-3 shrink-0 text-brand-red" />
                        <span className="truncate">{story.lga}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {story.readTime}
                      </span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
