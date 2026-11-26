import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { clients } from "@/data/clients";
import { getCaseStudies, getPosters, getReels, getTestimonials } from "@/lib/content";
import { TestimonialsSection } from "@/components/testimonials/TestimonialsSection";
import { ReelTrack } from "@/components/portfolio/ReelTrack";
import { StaticsCarousel } from "@/components/portfolio/StaticsCarousel";
import { CaseStudies } from "@/components/portfolio/CaseStudies";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio",
  description:
    "Viral reels, scroll-stopping static designs, case studies and the brands that trust GrinScreen, a digital marketing agency in Bangladesh.",
  path: "/portfolio",
});

// Content comes from the admin panel; refresh at least once a minute.
export const revalidate = 60;

export default async function PortfolioPage() {
  const [reels, posters, caseStudies, testimonials] = await Promise.all([
    getReels(),
    getPosters(),
    getCaseStudies(true),
    getTestimonials(true),
  ]);

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <Reveal>
          <p className="font-mono text-brand-bright text-xs uppercase tracking-widest mb-4">
            Now Showing
          </p>
          <h1
            className="font-display font-bold text-fg"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            Don&apos;t just take
            <br />
            <span className="text-fg-muted">our word for it.</span>
          </h1>
        </Reveal>
      </section>

      {/* Reels */}
      {reels.length > 0 && (
      <section className="pb-24">
        {/* Heading */}
        <div className="px-6 max-w-7xl mx-auto mb-10">
          <Reveal>
            <div className="flex items-end gap-4">
              <h2 className="font-display font-semibold text-fg text-2xl">
                Reels
               
              </h2>
              {/* Scroll hint — desktop only */}
              <span className="hidden md:flex items-center gap-1.5 font-mono text-xs text-fg-muted mb-0.5">
                scroll to explore
                <svg width="10" height="16" viewBox="0 0 10 16" fill="none" aria-hidden="true">
                  <path d="M5 1v14M1 10l4 5 4-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </div>
          </Reveal>
        </div>

        {/* Horizontal track (desktop) / swipeable carousel (mobile) */}
        <ReelTrack reels={reels} />
      </section>
      )}

      {/* Static designs  multi-image auto-advancing carousel */}
      {posters.length > 0 && (
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 mb-10">
          <Reveal>
            <h2 className="font-display font-semibold text-fg text-2xl">
              Static Designs
            </h2>
          </Reveal>
        </div>
        <StaticsCarousel posters={posters} />
      </section>
      )}

      {/* Case Studies (featured ones; the rest live on /case-studies) */}
      <CaseStudies studies={caseStudies} showAllLink />

      {/* Featured testimonials */}
      <TestimonialsSection testimonials={testimonials} surface />

      {/* Client wall */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <Reveal className="mb-12">
            <p className="font-mono text-brand-bright text-xs uppercase tracking-widest mb-4">
              Our Clients
            </p>
            <h2
              className="font-display font-bold text-fg"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              {clients.length}+ brands,
              <br />
              <span className="text-fg-muted">one goal.</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-6">
            {clients.map((client, i) => (
              <Reveal key={client.id} delay={Math.min(i * 0.03, 0.4)}>
                <div className="group flex items-center justify-center p-3 rounded-xl cursor-pointer">
                  <div className="relative w-full" style={{ aspectRatio: "5/3" }}>
                    <img
                      src={client.logo}
                      alt={client.name}
                      className="absolute inset-0 h-full w-full object-contain transition-opacity duration-300 group-hover:opacity-0"
                      loading="lazy"
                      decoding="async"
                    />
                    {client.logoColored && (
                      <img
                        src={client.logoColored}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full object-contain transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                        style={{ filter: "drop-shadow(0 0 8px rgba(22,193,56,0.25))" }}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
