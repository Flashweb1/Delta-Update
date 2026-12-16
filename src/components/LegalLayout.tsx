import type { ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function LegalLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:py-14">
        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-10">
          <h1 className="font-serif text-2xl font-extrabold text-slate-900 sm:text-3xl">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-slate-500">{subtitle}</p>}
          <div className="prose-sm mt-6 max-w-none space-y-4 text-sm leading-relaxed text-slate-700 [&_a]:font-semibold [&_a]:text-brand-red [&_a]:underline [&_a]:decoration-red-200 [&_a]:decoration-2 [&_a]:underline-offset-4 [&_a]:transition-colors hover:[&_a]:decoration-brand-red [&_h2]:mt-8 [&_h2]:font-serif [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-slate-900 [&_li]:ml-4 [&_li]:list-disc [&_ul]:space-y-1.5">
            {children}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
