import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { getClients } from "@/lib/content";
import { ClientGrid } from "@/components/clients/ClientGrid";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "Our Clients",
  description: "The brands that trust GrinScreen, a digital marketing agency in Bangladesh, with their reels, campaigns and content.",
  path: "/clients",
});

// Logos come from the admin panel; refresh at least once a minute.
export const revalidate = 60;

export default async function ClientsPage() {
  const clients = await getClients();

  return (
    <div className="pt-24">
      <section className="mx-auto max-w-7xl px-6 py-20">
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-brand-bright">Our Clients</p>
          <h1 className="font-display font-bold text-fg" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
            {clients.length > 0 ? `${clients.length}+ brands,` : "Brands we"}
            <br />
            <span className="text-fg-muted">{clients.length > 0 ? "one goal." : "work with."}</span>
          </h1>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-fg-muted">
            The brands that trust us with their content. Hover over a logo to see who it is.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        {clients.length > 0 ? (
          <ClientGrid clients={clients} />
        ) : (
          <p className="mx-auto max-w-xl rounded-2xl border border-dashed border-border px-6 py-16 text-center text-fg-muted">
            Our client list is coming soon.
          </p>
        )}
      </section>

      <section className="border-t border-border px-6 py-24 text-center">
        <Reveal>
          <h2 className="mb-6 font-display font-bold text-fg" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Want to be next?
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
