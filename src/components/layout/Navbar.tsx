"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

type Item = { href: string; label: string };

// Everything that belongs to "the work" lives under Portfolio.
const portfolioMenu: Item[] = [
  { href: "/portfolio", label: "All Work" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/clients", label: "Clients" },
  { href: "/photography", label: "Photography" },
];

const before: Item[] = [{ href: "/", label: "Home" }];
const after: Item[] = [
  { href: "/testimonials", label: "Testimonials" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

const BOOK_HREF = "/contact#book";
const linkClass = (active: boolean) =>
  clsx("text-sm font-medium transition-colors duration-200", active ? "text-brand-bright" : "text-fg-muted hover:text-fg");

export function Navbar() {
  const pathname = usePathname();
  // Remember the page each menu was opened on; it counts as open only while we're still on that page.
  // (So navigating closes it, without needing an effect.)
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const open = drawerPath === pathname;
  const menuOpen = menuPath === pathname;
  const closeDrawer = () => setDrawerPath(null);
  const toggleDrawer = () => setDrawerPath(open ? null : pathname);
  const setMenu = (v: boolean) => setMenuPath(v ? pathname : null);

  const inPortfolio = portfolioMenu.some((i) => pathname === i.href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the dropdown on outside click or Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuPath(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuPath(null);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={clsx(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          scrolled ? "bg-bg/90 backdrop-blur-md border-b border-border" : "bg-transparent",
        )}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center shrink-0" onClick={closeDrawer}>
            <img
              src="/grinscreen/grinscreen-logo-sm.webp"
              alt="GrinScreen"
              width={180}
              height={48}
              className="h-10 w-auto object-contain"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden md:flex items-center gap-6 lg:gap-8">
            {before.map((l) => (
              <Link key={l.href} href={l.href} className={linkClass(pathname === l.href)}>
                {l.label}
              </Link>
            ))}

            {/* Portfolio + dropdown */}
            <div
              ref={menuRef}
              className="relative"
              onMouseEnter={() => setMenu(true)}
              onMouseLeave={() => setMenu(false)}
            >
              <div className="flex items-center gap-1">
                <Link href="/portfolio" className={linkClass(inPortfolio)}>
                  Portfolio
                </Link>
                <button
                  type="button"
                  onClick={() => setMenu(!menuOpen)}
                  aria-expanded={menuOpen}
                  aria-haspopup="menu"
                  aria-label="Portfolio menu"
                  className={clsx("flex h-6 w-6 items-center justify-center rounded transition-colors", inPortfolio ? "text-brand-bright" : "text-fg-muted hover:text-fg")}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className={clsx("transition-transform duration-200", menuOpen && "rotate-180")}>
                    <path d="m2.5 4.5 3.5 3.5 3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              {menuOpen && (
                  <div
                    style={{ "--gs-d": "0.16s", "--gs-y": "6px" } as React.CSSProperties}
                    className="gs-in absolute left-1/2 top-full -translate-x-1/2 pt-3"
                  >
                    <ul role="menu" className="min-w-48 overflow-hidden rounded-xl border border-border bg-surface/95 p-1.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)] backdrop-blur-md">
                      {portfolioMenu.map((item) => (
                        <li key={item.href} role="none">
                          <Link
                            role="menuitem"
                            href={item.href}
                            onClick={() => setMenu(false)}
                            className={clsx(
                              "block rounded-lg px-3.5 py-2.5 text-sm transition-colors",
                              pathname === item.href ? "bg-brand/15 text-brand-bright" : "text-fg-muted hover:bg-surface-2 hover:text-fg",
                            )}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
              )}
            </div>

            {after.map((l) => (
              <Link key={l.href} href={l.href} className={linkClass(pathname === l.href)}>
                {l.label}
              </Link>
            ))}
            <Link
              href={BOOK_HREF}
              className="ml-2 px-4 py-2 rounded-full bg-brand-bright text-white text-sm font-semibold hover:bg-brand-glow transition-colors duration-200"
            >
              Book a Call
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={toggleDrawer}
            className="md:hidden flex flex-col gap-1.5 p-2 -mr-2"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className={clsx("block w-6 h-0.5 bg-fg transition-all duration-300 origin-center", open && "translate-y-2 rotate-45")} />
            <span className={clsx("block w-6 h-0.5 bg-fg transition-all duration-300", open && "opacity-0")} />
            <span className={clsx("block w-6 h-0.5 bg-fg transition-all duration-300 origin-center", open && "-translate-y-2 -rotate-45")} />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
          <div
            style={{ "--gs-y": "-8px" } as React.CSSProperties}
            className="gs-in fixed inset-0 z-40 bg-bg/95 backdrop-blur-xl flex flex-col overflow-y-auto pt-24 pb-10 px-8 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {before.map((link, i) => (
                <DrawerLink key={link.href} link={link} index={i} active={pathname === link.href} onClick={closeDrawer} />
              ))}

              {/* Portfolio with its sub-pages listed underneath */}
              <DrawerLink link={{ href: "/portfolio", label: "Portfolio" }} index={1} active={pathname === "/portfolio"} onClick={closeDrawer} />
              <div className="mb-1 ml-1 flex flex-col border-l border-border pl-5">
                {portfolioMenu.slice(1).map((item, i) => (
                  <div
                    key={item.href}
                    className="gs-in"
                    style={{ "--gs-x": "-12px", "--gs-y": "0px", "--gs-delay": `${0.12 + i * 0.05}s` } as React.CSSProperties}
                  >
                    <Link
                      href={item.href}
                      onClick={closeDrawer}
                      className={clsx("block py-3 text-xl font-display font-semibold transition-colors", pathname === item.href ? "text-brand-bright" : "text-fg-muted hover:text-brand-bright")}
                    >
                      {item.label}
                    </Link>
                  </div>
                ))}
              </div>

              {after.map((link, i) => (
                <DrawerLink key={link.href} link={link} index={i + 2} active={pathname === link.href} onClick={closeDrawer} />
              ))}

              <div className="gs-in mt-8" style={{ "--gs-y": "0px", "--gs-delay": "0.4s" } as React.CSSProperties}>
                <Link
                  href={BOOK_HREF}
                  onClick={closeDrawer}
                  className="inline-flex px-6 py-3 rounded-full bg-brand-bright text-white font-semibold text-lg hover:bg-brand-glow transition-colors"
                >
                  Book a Call
                </Link>
              </div>
            </nav>
          </div>
      )}
    </>
  );
}

function DrawerLink({ link, index, active, onClick }: { link: Item; index: number; active: boolean; onClick: () => void }) {
  return (
    <div className="gs-in" style={{ "--gs-x": "-16px", "--gs-y": "0px", "--gs-d": "0.3s", "--gs-delay": `${index * 0.06}s` } as React.CSSProperties}>
      <Link
        href={link.href}
        onClick={onClick}
        className={clsx("block py-3.5 text-3xl font-display font-bold border-b border-border transition-colors", active ? "text-brand-bright" : "text-fg hover:text-brand-bright")}
      >
        {link.label}
      </Link>
    </div>
  );
}
