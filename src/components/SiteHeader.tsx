import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

// A plain, server-renderable header for pages outside the homepage's
// filterable feed (story pages, legal pages) — no search/category state,
// so it carries no client-side JavaScript of its own.
export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-[0_4px_18px_rgba(15,23,42,0.06)]">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5">
        <Link href="/" className="flex min-w-0 items-center" aria-label="Delta Updates home">
          <Image
            src="/delta-updates-wordmark.png"
            alt="Delta Updates"
            width={599}
            height={282}
            className="h-9 w-auto"
          />
        </Link>
        <nav aria-label="Site" className="flex shrink-0 items-center gap-4 text-xs font-semibold text-slate-600">
          <Link href="/" className="hidden transition hover:text-[#102b49] sm:inline">
            Latest news
          </Link>
          <Link href="/about" className="hidden transition hover:text-[#102b49] sm:inline">
            About
          </Link>
          <Link href="/contact" className="hidden transition hover:text-[#102b49] sm:inline">
            Contact
          </Link>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-[#102b49] transition hover:border-blue-200 hover:bg-blue-50"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
            Newsroom
          </Link>
        </nav>
      </div>
    </header>
  );
}
