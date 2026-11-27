import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { getTestimonials } from "@/lib/content";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "Testimonials",
  description: "What clients say about working with GrinScreen, a digital marketing agency in Bangladesh.",
  path: "/testimonials",
});

export const revalidate = 60;

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();

  return (
    <div className="pt-24">
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <Reveal>
          <p className="font-mono text-brand-bright text-xs uppercase tracking-widest mb-4">
            Kind Words
          </p>
          <h1 className="font-display font-bold text-fg" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
            Don&apos;t take it
            <br />
            <span className="text-fg-muted">from us.</span>
          </h1>
        </Reveal>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          {testimonials.length > 0 ? (
            <ul className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t, i) => (
                <li key={t.id}>
                  <Reveal delay={Math.min(i * 0.06, 0.3)} className="h-full">
                    <TestimonialCard t={t} />
                  </Reveal>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mx-auto max-w-xl rounded-2xl border border-dashed border-border px-6 py-16 text-center text-fg-muted">
              Client testimonials are coming soon. See the{" "}
              <Link href="/case-studies" className="text-brand-bright underline-offset-4 hover:underline">
                case studies
              </Link>{" "}
              for the results.
            </p>
          )}
        </div>
      </section>

      <section className="border-t border-border px-6 py-24 text-center">
        <Reveal>
          <h2 className="mb-6 font-display font-bold text-fg" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Ready to be next?
          </h2>
          <Link
            href="/contact#book"
            className="inline-flex rounded-full bg-brand-bright px-8 py-4 text-lg font-semibold text-white transition-colors duration-200 hover:bg-brand-glow"
          >
            Book a Free Call
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
