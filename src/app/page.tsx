import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { ReelShowcase } from "@/components/home/ReelShowcase";
import { ClientMarquee } from "@/components/home/ClientMarquee";
import { Stats } from "@/components/home/Stats";
import { CTA } from "@/components/home/CTA";
import { TestimonialsSection } from "@/components/testimonials/TestimonialsSection";
import { getClients, getFeaturedReels, getTestimonials } from "@/lib/content";

// Content comes from the admin panel; refresh at least once a minute
// (the admin also triggers an immediate refresh when something changes).
export const revalidate = 60;

export default async function HomePage() {
  const [reels, testimonials, clients] = await Promise.all([getFeaturedReels(6), getTestimonials(true), getClients()]);

  return (
    <>
      <Hero reels={reels.slice(0, 5)} />
      <Services />
      <ReelShowcase reels={reels} />
      <ClientMarquee clients={clients} />
      <TestimonialsSection testimonials={testimonials} />
      <Stats />
      <CTA />
    </>
  );
}
