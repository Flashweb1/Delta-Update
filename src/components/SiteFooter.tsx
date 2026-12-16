import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

// A plain, server-renderable footer for pages outside the homepage
// (story pages, legal pages). The homepage keeps its own richer Footer,
// which is wired to the tip-submission modal's client state.
export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-red-600 bg-[#07172c] py-10 text-slate-300">
      <div className="mx-auto max-w-5xl px-4">
        <div className="flex flex-col gap-6 border-b border-slate-800 pb-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <p className="font-serif text-lg font-bold text-white">
              Delta <span className="font-sans uppercase text-red-400">Updates</span>
            </p>
            <p className="flex items-center gap-2 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-red-400" /> Founding editorial desk · Delta State, Nigeria
            </p>
            <p className="flex items-center gap-2 text-xs text-slate-400">
              <Mail className="h-3.5 w-3.5 shrink-0 text-blue-300" /> newsroom@deltaupdates.ng
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-400">
            <Link href="/" className="transition hover:text-white">Latest news</Link>
            <Link href="/about" className="transition hover:text-white">About</Link>
            <Link href="/contact" className="transition hover:text-white">Contact</Link>
            <Link href="/corrections" className="transition hover:text-white">Corrections</Link>
            <Link href="/privacy" className="transition hover:text-white">Privacy</Link>
            <Link href="/terms" className="transition hover:text-white">Terms</Link>
          </div>
        </div>

        <p className="pt-5 text-center text-[10px] text-slate-500">
          © {currentYear} Delta Updates Media Network. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
