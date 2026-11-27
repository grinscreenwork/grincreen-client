import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { getPhotos } from "@/lib/content";
import { PhotoGrid } from "@/components/photography/PhotoGrid";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "Photography",
  description: "Product, food and brand photography by GrinScreen, a digital marketing agency in Bangladesh.",
  path: "/photography",
});

// Photos come from the admin panel; refresh at least once a minute.
export const revalidate = 60;

export default async function PhotographyPage() {
  const photos = await getPhotos();

  return (
    <div className="pt-24">
      <section className="mx-auto max-w-7xl px-6 py-20">
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-brand-bright">Photography</p>
          <h1 className="font-display font-bold text-fg" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
            Frames worth
            <br />
            <span className="text-fg-muted">stopping for.</span>
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28">
        {photos.length > 0 ? (
          <PhotoGrid photos={photos} eagerCount={6} />
        ) : (
          <p className="mx-auto max-w-xl rounded-2xl border border-dashed border-border px-6 py-16 text-center text-fg-muted">
            Photography is coming soon. In the meantime, see our{" "}
            <Link href="/portfolio" className="text-brand-bright underline-offset-4 hover:underline">
              portfolio
            </Link>
            .
          </p>
        )}
      </section>
    </div>
  );
}
