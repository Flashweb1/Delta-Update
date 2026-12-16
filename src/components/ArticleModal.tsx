"use client";

import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Article } from "@/lib/view";
import ArticleReader from "@/components/ArticleReader";

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
  onLike: (id: string) => void;
  onViewed?: (id: string, views: number) => void;
}

export default function ArticleModal({ article, onClose, onLike, onViewed }: ArticleModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!article) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-2 backdrop-blur-xs sm:p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="article-modal-title"
        className="relative my-auto flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex shrink-0 items-center justify-between border-b border-blue-900 bg-[#0b2545] px-4 py-3 text-white sm:px-6">
          <div className="flex min-w-0 items-center space-x-2">
            <span className="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-red-500"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-red-400">
              Delta Updates Reader
            </span>
            <span className="text-blue-300">•</span>
            <span id="article-modal-title" className="truncate text-xs font-medium text-slate-300">
              {article.category}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="shrink-0 cursor-pointer rounded-full bg-slate-800 p-1.5 text-white transition hover:bg-red-600"
            aria-label="Close article"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8">
          <ArticleReader article={article} onLike={onLike} onViewed={onViewed} />
        </div>
      </div>
    </div>
  );
}
