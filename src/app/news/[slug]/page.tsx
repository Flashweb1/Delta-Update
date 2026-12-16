import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { findReaderArticle } from "@/lib/articles";
import { isAuthenticated } from "@/lib/guard";
import { toArticleView } from "@/lib/view";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import StoryClient from "./StoryClient";

export const dynamic = "force-dynamic";

interface StoryPageProps {
  params: Promise<{ slug: string }>;
}

async function loadStory(slug: string) {
  const row = await findReaderArticle(slug, await isAuthenticated());
  return row ? toArticleView(row) : null;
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

  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6 sm:py-8">
        <Link
          href="/"
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 transition hover:text-[#0b2545]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to the front page
        </Link>
        <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-8">
          <StoryClient article={article} />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
