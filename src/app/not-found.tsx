import Link from "next/link";
import { Compass } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <Compass className="h-10 w-10 text-red-600" />
        <h1 className="mt-4 font-serif text-3xl font-extrabold text-slate-900">Page not found</h1>
        <p className="mt-2 text-sm text-slate-500">
          That story or page doesn&rsquo;t exist, or it may have been removed.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center rounded-lg bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
        >
          Back to the front page
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
