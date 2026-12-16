"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  Pause,
  Play,
  Share2,
  Heart,
  Eye,
  Clock,
  MapPin,
  Send,
  MessageSquare,
  Check,
} from "lucide-react";
import type { Article, Comment } from "@/lib/view";

interface ArticleReaderProps {
  article: Article;
  /** Sends the like to the server and/or keeps a parent list in sync. */
  onLike: (id: string) => void;
  /** Called once the view has been registered with the server, with the
   * fresh count, so a parent list (e.g. "Most read") can stay in sync. */
  onViewed?: (id: string, views: number) => void;
}

export default function ArticleReader({ article, onLike, onViewed }: ArticleReaderProps) {
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newCommentAuthor, setNewCommentAuthor] = useState("");
  const [newCommentEmail, setNewCommentEmail] = useState("");
  const [newCommentLocation, setNewCommentLocation] = useState("");
  const [newCommentText, setNewCommentText] = useState("");
  const [commentNotice, setCommentNotice] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(article.likes);
  const [views, setViews] = useState(article.views);

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const res = await fetch(`/api/comments?articleId=${article.id}`);
        if (res.ok && active) {
          setComments(await res.json());
        }
      } catch (e) {
        console.error("Failed to load comments", e);
      }
    })();

    // Registers the read with the server so "most read" and the story's own
    // view count reflect real traffic. Harmless if article.id isn't a real
    // database row (e.g. bundled sample content) — the request just 404s.
    (async () => {
      try {
        const res = await fetch(`/api/articles/${article.id}`, { cache: "no-store" });
        if (res.ok && active) {
          const fresh = (await res.json()) as Article;
          setViews(fresh.views);
          onViewed?.(article.id, fresh.views);
        }
      } catch {
        // Offline or sample content — the displayed count just won't move.
      }
    })();

    return () => {
      active = false;
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [article.id]);

  const toggleSpeech = () => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      alert("Text-to-speech is not supported on this browser.");
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const narrationText = `${article.title}. Reported by ${article.authorName} in ${article.lga}. ${article.summary}. ${article.content}`;
      const utterance = new SpeechSynthesisUtterance(narrationText);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  const storyUrl = () =>
    typeof window !== "undefined" ? `${window.location.origin}/news/${article.slug}` : "";

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(storyUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(`*${article.title}*\nRead on Delta Updates: ${storyUrl()}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
  };

  const handleShareTwitter = () => {
    const text = encodeURIComponent(`${article.title} via @DeltaUpdatesNG`);
    const url = encodeURIComponent(storyUrl());
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
  };

  const handleLikeClick = () => {
    if (liked) return;
    setLiked(true);
    setLikesCount((prev) => prev + 1);
    onLike(article.id);
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentAuthor.trim() || !newCommentText.trim() || !newCommentEmail.trim()) return;

    setSubmittingComment(true);
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          articleId: article.id,
          authorName: newCommentAuthor,
          authorEmail: newCommentEmail,
          authorLocation: newCommentLocation || "Nigeria",
          content: newCommentText,
        }),
      });

      const added = await res.json().catch(() => null);

      if (res.ok && added) {
        if (added.status === "approved") {
          setComments((prev) => [added, ...prev]);
          setCommentNotice("");
        } else {
          setCommentNotice(
            "Thanks — your comment has been received and is awaiting moderation by the newsroom."
          );
        }
        setNewCommentText("");
        setNewCommentEmail("");
      } else {
        setCommentNotice(added?.error ?? "We could not post your comment. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setCommentNotice("We could not post your comment. Please try again.");
    } finally {
      setSubmittingComment(false);
    }
  };

  const formattedDate = new Date(article.publishedAt).toLocaleDateString("en-NG", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const fontSizeClass = {
    sm: "text-sm leading-relaxed",
    base: "text-base leading-relaxed sm:text-lg sm:leading-8",
    lg: "text-lg leading-loose sm:text-xl sm:leading-9",
  }[fontSize];

  return (
    <div className="space-y-6">
      {/* Header Metadata */}
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-[#0b2545] px-3 py-1 text-xs font-extrabold uppercase text-white">
            {article.category}
          </span>
          <span className="flex items-center space-x-1 rounded-md bg-red-100 px-3 py-1 text-xs font-bold text-red-800">
            <MapPin className="h-3 w-3 text-red-600" />
            <span>{article.lga}</span>
          </span>
          <span className="flex items-center space-x-1 text-xs text-slate-500">
            <Clock className="h-3.5 w-3.5" />
            <span>{article.readTime}</span>
          </span>
        </div>

        <h1 className="text-xl font-extrabold leading-tight text-slate-900 sm:text-3xl">
          {article.title}
        </h1>

        {/* Audio + font-size toolbar */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            onClick={toggleSpeech}
            className={`flex cursor-pointer items-center space-x-1 rounded-full px-3 py-1 text-xs font-bold transition ${
              isSpeaking
                ? "animate-pulse bg-amber-400 text-slate-950"
                : "bg-[#0b2545] text-white hover:bg-blue-900"
            }`}
            title="Listen to this story read aloud by your browser"
          >
            {isSpeaking ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isSpeaking ? "Pause listening" : "Listen aloud"}</span>
          </button>

          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5">
            {(["sm", "base", "lg"] as const).map((size) => (
              <button
                key={size}
                onClick={() => setFontSize(size)}
                className={`rounded px-2 py-0.5 text-xs font-bold ${
                  fontSize === size ? "bg-red-600 text-white" : "text-slate-500"
                }`}
                title={size === "sm" ? "Smaller text" : size === "lg" ? "Larger text" : "Normal text"}
              >
                {size === "sm" ? "A-" : size === "lg" ? "A+" : "A"}
              </button>
            ))}
          </div>
        </div>

        {/* Author info */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-xs text-slate-600">
          <div className="flex items-center space-x-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#0b2545] to-red-600 text-sm font-bold uppercase text-white">
              {article.authorName.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">{article.authorName}</p>
              <p className="text-slate-500">{article.authorRole} • Delta Updates</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <span>Published {formattedDate}</span>
            <span className="flex items-center space-x-1 font-semibold text-slate-700">
              <Eye className="h-3.5 w-3.5 text-blue-600" />
              <span>{views} reads</span>
            </span>
          </div>
        </div>
      </div>

      {/* Featured Article Image */}
      <div className="relative max-h-[420px] overflow-hidden rounded-xl bg-slate-900 shadow-md">
        <Image
          src={article.imageUrl}
          alt={article.title}
          width={1200}
          height={800}
          sizes="(max-width: 896px) 100vw, 896px"
          className="max-h-[420px] w-full object-cover"
        />
        <div className="flex items-center justify-between bg-slate-900/90 px-3 py-1.5 text-[11px] text-slate-300">
          <span>{article.imageCredit || "Image: Delta Updates newsroom"}</span>
          <span>LGA: {article.lga}</span>
        </div>
      </div>

      {/* Summary Lead Quote Box */}
      <div className="rounded-r-xl border-l-4 border-red-600 bg-red-50/70 p-4">
        <p className="text-sm font-semibold italic leading-relaxed text-slate-800 sm:text-base">
          &ldquo;{article.summary}&rdquo;
        </p>
      </div>

      {/* Full Article Content */}
      <div className={`space-y-4 font-normal text-slate-800 ${fontSizeClass}`}>
        {article.content.split("\n\n").map((para, i) => (
          <p key={i} className="leading-relaxed">
            {para}
          </p>
        ))}
      </div>

      {/* Action Ribbon: Like & Share Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={handleLikeClick}
            className={`flex cursor-pointer items-center space-x-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
              liked
                ? "bg-red-600 text-white shadow"
                : "border border-slate-300 bg-white text-slate-700 hover:border-red-500 hover:text-red-600"
            }`}
          >
            <Heart className={`h-4 w-4 ${liked ? "fill-white" : "text-red-500"}`} />
            <span>{liked ? "Liked" : "Like Article"} ({likesCount})</span>
          </button>

          <button
            onClick={handleCopyLink}
            className="flex cursor-pointer items-center space-x-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Share2 className="h-3.5 w-3.5" />}
            <span>{copied ? "Link Copied!" : "Copy Link"}</span>
          </button>
        </div>

        <div className="flex items-center space-x-2 text-xs font-semibold">
          <span className="text-slate-500">Share to:</span>
          <button
            onClick={handleShareWhatsApp}
            className="flex cursor-pointer items-center space-x-1 rounded-lg bg-[#25D366] px-3 py-1.5 text-white transition hover:bg-[#20ba59]"
          >
            <span>WhatsApp</span>
          </button>
          <button
            onClick={handleShareTwitter}
            className="flex cursor-pointer items-center space-x-1 rounded-lg bg-black px-3 py-1.5 text-white transition hover:bg-slate-800"
          >
            <span>X / Twitter</span>
          </button>
        </div>
      </div>

      {/* Reader Discussion / Comments Section */}
      <div className="border-t border-slate-200 pt-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center space-x-2 text-base font-bold text-[#0b2545]">
            <MessageSquare className="h-5 w-5 text-red-600" />
            <span>Reader Discussion & Verified Voices ({comments.length})</span>
          </h2>
        </div>

        <form onSubmit={handleSubmitComment} className="mb-6 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
            Join the conversation from anywhere in Nigeria:
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              placeholder="Your Full Name (e.g. Oghenetega David)"
              value={newCommentAuthor}
              onChange={(e) => setNewCommentAuthor(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-red-500"
            />
            <input
              type="email"
              placeholder="Your Email (not published)"
              value={newCommentEmail}
              onChange={(e) => setNewCommentEmail(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-red-500"
            />
            <input
              type="text"
              placeholder="Your State / City (e.g. Lagos, Jos, Warri, Abuja)"
              value={newCommentLocation}
              onChange={(e) => setNewCommentLocation(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
          <textarea
            placeholder="Write your constructive thoughts on this report..."
            value={newCommentText}
            onChange={(e) => setNewCommentText(e.target.value)}
            required
            rows={3}
            className="w-full rounded-lg border border-slate-300 bg-white p-3 text-xs outline-none focus:ring-2 focus:ring-red-500"
          ></textarea>
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submittingComment}
              className="flex cursor-pointer items-center space-x-1.5 rounded-lg bg-[#0b2545] px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-900 disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{submittingComment ? "Posting..." : "Post Comment"}</span>
            </button>
          </div>
        </form>

        {commentNotice && (
          <p className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
            {commentNotice}
          </p>
        )}

        <div className="space-y-3">
          {comments.length === 0 ? (
            <p className="py-4 text-center text-xs italic text-slate-400">
              Be the first reader to share your opinion on this news story!
            </p>
          ) : (
            comments.map((c) => (
              <div key={c.id} className="shadow-2xs rounded-xl border border-slate-100 bg-white p-3.5">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900">{c.authorName}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-[11px] font-medium text-red-600">{c.authorLocation}</span>
                  </div>
                  <span className="text-[10px] text-slate-400">
                    {new Date(c.createdAt).toLocaleDateString("en-NG")}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-700">{c.content}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
