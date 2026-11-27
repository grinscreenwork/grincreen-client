import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/components/ui/Reveal";
import { BookingForm } from "@/components/book/BookingForm";
import { socials } from "@/components/ui/SocialIcons";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Start a project with GrinScreen. Book a free call, email or WhatsApp our Bangladesh digital marketing team for reels, campaigns, ads and brand management.",
  path: "/contact",
});

const whatsappNumber = "8801886189297";
const email = "contactgrinscreen@gmail.com";

const methods = [
  {
    label: "Email",
    value: email,
    href: `mailto:${email}`,
    action: "Send email →",
    description: "We reply within 24 hours",
    external: false,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    value: "Message us on WhatsApp",
    href: `https://wa.me/${whatsappNumber}`,
    action: "Open WhatsApp →",
    description: "Quick response on WhatsApp",
    external: true,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <div className="pt-24">
      <section className="mx-auto max-w-6xl px-6 py-20">
        {/* Header */}
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-brand-bright">Get in Touch</p>
          <h1 className="mb-6 font-display font-bold text-fg" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}>
            Let&apos;s build
            <br />
            something
            <br />
            <span className="text-brand-bright">remarkable.</span>
          </h1>
          <p className="mb-14 max-w-lg text-lg leading-relaxed text-fg-muted">
            Book a free call and we&apos;ll reach out, or message us by email or WhatsApp. We&apos;re quick to respond and ready to help your brand grow.
          </p>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          {/* Book a call (the form lives right here, no separate page) */}
          <Reveal>
            <div id="book" className="scroll-mt-28 rounded-2xl border border-brand-bright/30 bg-surface p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-fg">Book a free call</h2>
              <p className="mb-7 mt-2 text-sm leading-relaxed text-fg-muted">
                Leave your details and we&apos;ll reach out to agree a time that suits you. No pressure, just a conversation about what your brand needs.
              </p>
              <BookingForm />
            </div>
          </Reveal>

          {/* Direct channels + socials */}
          <div className="flex flex-col gap-5">
            {methods.map((method, i) => (
              <Reveal key={method.label} delay={0.08 + i * 0.08}>
                <a
                  href={method.href}
                  target={method.external ? "_blank" : undefined}
                  rel={method.external ? "noopener noreferrer" : undefined}
                  className="group flex flex-col gap-5 rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:border-brand-bright/40 hover:bg-surface-2"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand-bright transition-colors duration-300 group-hover:bg-brand/20">
                    {method.icon}
                  </span>
                  <div>
                    <p className="mb-1 font-mono text-xs uppercase tracking-widest text-fg-muted">{method.label}</p>
                    <p className="break-all font-display text-lg font-semibold text-fg transition-colors duration-200 group-hover:text-brand-bright">
                      {method.value}
                    </p>
                    <p className="mt-1 text-sm text-fg-muted">{method.description}</p>
                  </div>
                  <span className="text-sm font-medium text-fg-muted transition-colors duration-200 group-hover:text-brand-bright">{method.action}</span>
                </a>
              </Reveal>
            ))}

            <Reveal delay={0.24}>
              <div className="rounded-2xl border border-border bg-surface p-7">
                <p className="mb-5 font-mono text-xs uppercase tracking-widest text-brand-bright">Follow Us</p>
                <div className="flex flex-wrap gap-3">
                  {socials.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GrinScreen on ${label}`}
                      title={label}
                      className="flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-surface-2 text-fg transition-all duration-300 hover:-translate-y-1 hover:border-brand-bright hover:bg-brand hover:text-white hover:shadow-[0_0_24px_-4px_var(--color-brand-glow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-glow"
                    >
                      <Icon size={22} />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
