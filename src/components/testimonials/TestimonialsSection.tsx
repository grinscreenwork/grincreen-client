import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { TestimonialCard } from "./TestimonialCard";
import type { Testimonial } from "@/lib/content-types";

/** Featured testimonials strip for the home and portfolio pages. Renders nothing when there are none. */
export function TestimonialsSection({
  testimonials,
  surface = false,
}: {
  testimonials: Testimonial[];
  surface?: boolean;
}) {
  if (testimonials.length === 0) return null;

  return (
    <section className={`py-24 md:py-32 px-6 ${surface ? "bg-surface" : ""}`}>
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-brand-bright text-xs uppercase tracking-widest mb-4">
              Kind Words
            </p>
            <h2 className="font-display font-bold text-fg" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
              Don&apos;t take it
              <br />
              <span className="text-fg-muted">from us.</span>
            </h2>
          </div>
          <Link
            href="/testimonials"
            className="shrink-0 px-6 py-3 rounded-full border border-border text-fg-muted text-sm font-medium hover:border-brand-bright/50 hover:text-brand-bright transition-colors duration-200"
          >
            All Testimonials →
          </Link>
        </Reveal>

        <ul className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 6).map((t, i) => (
            <li key={t.id}>
              <Reveal delay={Math.min(i * 0.08, 0.3)} className="h-full">
                <TestimonialCard t={t} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
