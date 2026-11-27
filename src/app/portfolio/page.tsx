import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getCaseStudies, getClients, getPhotos, getPosters, getReels, getTestimonials } from "@/lib/content";
import { ClientGrid } from "@/components/clients/ClientGrid";
import { PhotoGrid } from "@/components/photography/PhotoGrid";
import Link from "next/link";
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
  const [reels, posters, caseStudies, testimonials, clients, photos] = await Promise.all([
    getReels(),
    getPosters(),
    getCaseStudies(true),
    getTestimonials(true),
    getClients(),
    getPhotos(),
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

      {/* Photography (added in the admin) */}
      {photos.length > 0 && (
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <Reveal className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-brand-bright text-xs uppercase tracking-widest mb-4">Photography</p>
                <h2 className="font-display font-bold text-fg" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                  Frames worth
                  <br />
                  <span className="text-fg-muted">stopping for.</span>
                </h2>
              </div>
              <Link
                href="/photography"
                className="shrink-0 self-start rounded-full border border-border px-6 py-3 text-sm font-medium text-fg-muted transition-colors duration-200 hover:border-brand-bright/50 hover:text-brand-bright md:self-auto"
              >
                See all photography →
              </Link>
            </Reveal>
            <PhotoGrid photos={photos.slice(0, 8)} />
          </div>
        </section>
      )}

      {/* Case Studies (featured ones; the rest live on /case-studies) */}
      <CaseStudies studies={caseStudies} showAllLink />

      {/* Featured testimonials */}
      <TestimonialsSection testimonials={testimonials} surface />

      {/* Client wall (logos are managed in the admin) */}
      {clients.length > 0 && (
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <Reveal className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-brand-bright text-xs uppercase tracking-widest mb-4">Our Clients</p>
                <h2 className="font-display font-bold text-fg" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                  {clients.length}+ brands,
                  <br />
                  <span className="text-fg-muted">one goal.</span>
                </h2>
              </div>
              <Link
                href="/clients"
                className="shrink-0 self-start rounded-full border border-border px-6 py-3 text-sm font-medium text-fg-muted transition-colors duration-200 hover:border-brand-bright/50 hover:text-brand-bright md:self-auto"
              >
                All clients →
              </Link>
            </Reveal>
            <ClientGrid clients={clients} />
          </div>
        </section>
      )}
    </div>
  );
}
