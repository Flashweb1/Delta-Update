"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MailMinus } from "lucide-react";

export default function UnsubscribeForm() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState(searchParams.get("email") ?? "");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    try {
      const res = await fetch(`/api/subscribers?email=${encodeURIComponent(email.trim())}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setStatus("done");
      } else {
        setStatus("error");
        setMessage("We couldn't process that just now. Please try again or email us.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  if (status === "done") {
    return (
      <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
        <span>You&rsquo;ve been unsubscribed. You won&rsquo;t receive further newsletter emails at this address.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label className="block text-xs font-bold uppercase tracking-wide text-slate-600" htmlFor="unsubscribe-email">
        Email address
      </label>
      <input
        id="unsubscribe-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
      />
      {status === "error" && <p className="text-xs font-medium text-red-600">{message}</p>}
      <button
        type="submit"
        disabled={status === "loading"}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 py-2.5 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-50"
      >
        <MailMinus className="h-4 w-4" />
        {status === "loading" ? "Unsubscribing..." : "Unsubscribe"}
      </button>
    </form>
  );
}
