"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { clsx } from "clsx";

type Fbq = (...args: unknown[]) => void;

const inputClass =
  "w-full bg-surface border border-border rounded-lg px-4 py-3 text-fg placeholder-fg-muted text-sm focus:outline-none focus:border-brand-bright/50 focus:ring-1 focus:ring-brand-bright/30 transition-colors duration-200";

export function BookingForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const data = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          notes: data.get("notes"),
          website: data.get("website"), // honeypot
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Something went wrong. Please try again.");

      (window as unknown as { fbq?: Fbq }).fbq?.("track", "Schedule");
      router.push("/thank-you");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate={false}>
      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block font-mono text-xs uppercase tracking-widest text-fg-muted">
            Your name <span className="text-brand-bright">*</span>
          </label>
          <input id="name" name="name" type="text" required maxLength={120} autoComplete="name" placeholder="Your full name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block font-mono text-xs uppercase tracking-widest text-fg-muted">
            Phone <span className="text-brand-bright">*</span>
          </label>
          <input id="phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" placeholder="01XXX-XXXXXX" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block font-mono text-xs uppercase tracking-widest text-fg-muted">
          Email <span className="text-brand-bright">*</span>
        </label>
        <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@brand.com" className={inputClass} />
      </div>

      <div>
        <label htmlFor="notes" className="mb-2 block font-mono text-xs uppercase tracking-widest text-fg-muted">
          Meeting notes <span className="normal-case tracking-normal">(optional)</span>
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={5}
          maxLength={2000}
          placeholder="Tell us about your brand and what you'd like to talk about, or when you're free."
          className={clsx(inputClass, "resize-none")}
        />
      </div>

      {error && (
        <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="self-start rounded-full bg-brand-bright px-8 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-brand-glow disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Sending…" : "Request a Call"}
      </button>
    </form>
  );
}
