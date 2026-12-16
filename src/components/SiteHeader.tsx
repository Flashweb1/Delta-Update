import Image from "next/image";
import Link from "next/link";

// A plain, server-renderable header for pages outside the homepage's
// filterable feed (story pages, legal pages) — no search/category state,
// so it carries no client-side JavaScript of its own.
export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-[0_4px_18px_rgba(15,23,42,0.06)]">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex min-w-0 shrink-0 items-center" aria-label="Delta Updates home">
          <Image
            src="/delta-updates-wordmark.png"
            alt="Delta Updates"
            width={599}
            height={282}
            className="h-9 w-auto sm:h-10"
          />
        </Link>
        <nav aria-label="Site" className="flex items-center gap-4 text-xs font-semibold text-slate-600 sm:gap-6">
          <Link href="/" className="transition hover:text-brand-red">
            Latest news
          </Link>
          <Link href="/about" className="transition hover:text-brand-red">
            About
          </Link>
          <Link href="/contact" className="transition hover:text-brand-red">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
