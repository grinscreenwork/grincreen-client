import Link from "next/link";
import { socials } from "@/components/ui/SocialIcons";

// Split across two columns so the list stays short and balanced.
const navColumns = [
  [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/clients", label: "Clients" },
  ],
  [
    { href: "/photography", label: "Photography" },
    { href: "/testimonials", label: "Testimonials" },
    { href: "/careers", label: "Careers" },
    { href: "/contact", label: "Contact" },
    { href: "/contact#book", label: "Book a Call" },
  ],
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.1fr_1.5fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <img
                src="/grinscreen/logo-sm.webp"
                alt="GrinScreen"
                width={40}
                height={40}
                className="w-10 h-10 object-contain"
                loading="lazy"
                decoding="async"
              />
              <span className="font-display font-bold text-fg text-lg">GrinScreen</span>
            </Link>
            <p className="text-fg-muted text-sm leading-relaxed max-w-xs">
              360° digital marketing agency. Reels that rack up millions of views.
            </p>
          </div>

          {/* Navigation, two columns */}
          <div>
            <p className="font-mono text-xs text-brand-bright uppercase tracking-widest mb-4">Navigation</p>
            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8">
              {navColumns.map((column, i) => (
                <ul key={i} className="flex flex-col gap-2.5">
                  {column.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-fg-muted text-sm transition-colors hover:text-fg">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </nav>
          </div>

          {/* Socials */}
          <div>
            <p className="font-mono text-xs text-brand-bright uppercase tracking-widest mb-4">Follow Us</p>
            <ul className="flex flex-col gap-3">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GrinScreen on ${label}`}
                    className="group inline-flex items-center gap-3 text-sm text-fg-muted transition-colors hover:text-fg"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-2 text-fg transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-brand-bright group-hover:bg-brand group-hover:text-white group-hover:shadow-[0_0_18px_-4px_var(--color-brand-glow)]">
                      <Icon size={18} />
                    </span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-fg-muted text-xs">
            © {new Date().getFullYear()} GrinScreen. All rights reserved.
          </p>
          <p className="text-fg-muted text-xs">Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}
