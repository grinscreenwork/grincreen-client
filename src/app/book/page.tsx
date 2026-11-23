import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { BookingForm } from "@/components/book/BookingForm";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/data/site";

export const metadata: Metadata = pageMetadata({
  title: "Book a Call",
  description:
    "Book a free call with GrinScreen. Leave your details and we'll get back to you to talk reels, campaigns, ads and brand growth with our Bangladesh team.",
  path: "/book",
});

export default function BookPage() {
  return (
    <div className="pt-24">
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-brand-bright">
              Book a Call
            </p>
            <h1
              className="mb-5 font-display font-bold text-fg"
              style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)", lineHeight: 1.05 }}
            >
              Let&apos;s talk about
              <br />
              <span className="text-brand-bright">your brand.</span>
            </h1>
            <p className="mb-8 max-w-md text-lg leading-relaxed text-fg-muted">
              Leave your details and we&apos;ll reach out to set up a free call.
              No pressure, just a conversation about what your brand needs.
            </p>
            <p className="text-sm text-fg-muted">
              Prefer to reach us directly? Email{" "}
              <a
                href={`mailto:${site.contact.email}`}
                className="text-brand-bright underline-offset-4 hover:underline"
              >
                {site.contact.email}
              </a>{" "}
              or call{" "}
              <a
                href={`tel:${site.contact.phone.replace(/[^\d+]/g, "")}`}
                className="text-brand-bright underline-offset-4 hover:underline"
              >
                {site.contact.phone}
              </a>
              .
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <BookingForm />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
