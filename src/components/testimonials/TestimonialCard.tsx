import Image from "next/image";
import type { Testimonial } from "@/lib/content-types";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-brand-bright/40">
      <svg width="28" height="22" viewBox="0 0 28 22" fill="none" aria-hidden="true" className="mb-5 text-brand-bright/70">
        <path d="M0 22V12.6C0 5.5 3.7 1.2 11 0l1 2.8C8.4 3.8 6.6 6 6.4 9.2H11V22H0Zm17 0V12.6C17 5.5 20.7 1.2 28 0l1 2.8c-3.6 1-5.4 3.2-5.6 6.4H28V22H17Z" fill="currentColor" />
      </svg>
      <blockquote className="flex-1 text-[15px] leading-relaxed text-fg">{t.quote}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
        {t.image ? (
          <Image src={t.image} alt={`${t.name}, ${t.organization}`} width={44} height={44} className="h-11 w-11 shrink-0 rounded-full object-cover" />
        ) : (
          <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand/20 font-mono text-sm text-brand-bright">
            {initials(t.name)}
          </span>
        )}
        <span className="min-w-0">
          <span className="block truncate font-display text-sm font-semibold text-fg">{t.name}</span>
          <span className="block truncate font-mono text-xs text-fg-muted">
            {t.role ? `${t.role}, ` : ""}
            {t.organization}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
