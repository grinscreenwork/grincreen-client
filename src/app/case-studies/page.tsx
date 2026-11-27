import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { getCaseStudies } from "@/lib/content";
import { CaseStudies } from "@/components/portfolio/CaseStudies";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "Case Studies",
  description:
    "See how GrinScreen turned content into measurable growth for brands in Bangladesh: the strategy, the reels, and the numbers.",
  path: "/case-studies",
});

export const revalidate = 60;

export default async function CaseStudiesPage() {
  const studies = await getCaseStudies();

  return (
    <div className="pt-24">
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <Reveal>
          <p className="font-mono text-brand-bright text-xs uppercase tracking-widest mb-4">
            Proven Impact
          </p>
          <h1 className="font-display font-bold text-fg" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
            Results that
            <br />
            <span className="text-fg-muted">don&apos;t lie.</span>
          </h1>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-fg-muted">
            Behind every reel is a strategy. Here&apos;s how we turned content into measurable growth for our clients.
          </p>
        </Reveal>
      </section>

      {studies.length > 0 ? (
        <CaseStudies studies={studies} hideHeader />
      ) : (
        <section className="px-6 pb-32">
          <p className="mx-auto max-w-xl rounded-2xl border border-dashed border-border px-6 py-16 text-center text-fg-muted">
            Case studies are on their way. In the meantime, see our{" "}
            <Link href="/portfolio" className="text-brand-bright underline-offset-4 hover:underline">
              portfolio
            </Link>
            .
          </p>
        </section>
      )}

      <section className="border-t border-border px-6 py-24 text-center">
        <Reveal>
          <h2 className="mb-6 font-display font-bold text-fg" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Want results like these?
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
