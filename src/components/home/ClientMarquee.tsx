"use client";

import { Reveal } from "@/components/ui/Reveal";
import { useLogoTip } from "@/components/clients/useLogoTip";
import type { Client } from "@/lib/content-types";

const SLOT = 200; // 160px logo + 40px gap

/** Repeat the list until one copy is wider than a big screen, then double it for a seamless loop. */
function loopable(list: Client[]) {
  const copies = Math.max(1, Math.ceil(2200 / (Math.max(list.length, 1) * SLOT)));
  const one = Array.from({ length: copies }, () => list).flat();
  return [...one, ...one];
}

export function ClientMarquee({ clients }: { clients: Client[] }) {
  const { bind, tooltip } = useLogoTip();
  if (clients.length === 0) return null;

  // Two rows moving in opposite directions when there are enough logos, otherwise one.
  const rows = clients.length >= 8 ? [clients.slice(0, Math.ceil(clients.length / 2)), clients.slice(Math.ceil(clients.length / 2))] : [clients];

  return (
    <section className="py-24 md:py-32 overflow-hidden">
      <style>{`
        @keyframes gs-scroll-left  { from { transform: translateX(0); }    to { transform: translateX(-50%); } }
        @keyframes gs-scroll-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        @keyframes gs-tip-in { from { opacity: 0; translate: 0 4px; } to { opacity: 1; translate: 0 0; } }
        .gs-tip { animation: gs-tip-in 0.15s ease-out; }
        .gs-track { display: flex; align-items: center; width: max-content; }
        .gs-track:hover, .gs-track:focus-within { animation-play-state: paused !important; }
        .gs-logo {
          width: 160px; height: 80px; margin-right: 2.5rem; flex-shrink: 0; cursor: default; outline: none;
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.3s ease;
        }
        .gs-logo img {
          width: 160px; height: 80px; object-fit: contain; opacity: 0.9;
          transition: opacity 0.3s ease, filter 0.3s ease;
        }
        .gs-logo:hover, .gs-logo:focus-visible { transform: scale(1.08); }
        .gs-logo:hover img, .gs-logo:focus-visible img { opacity: 1; filter: drop-shadow(0 0 10px rgba(22, 193, 56, 0.3)); }
        .gs-logo:focus-visible { outline: 2px solid var(--color-brand-glow); outline-offset: 4px; border-radius: 8px; }
        @media (prefers-reduced-motion: reduce) { .gs-track { animation: none !important; } }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 mb-12">
        <Reveal>
          <p className="font-mono text-brand-bright text-xs uppercase tracking-widest mb-4">Trusted By</p>
          <h2 className="font-display font-bold text-fg" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
            {clients.length}+ brands trust us
            <br />
            <span className="text-fg-muted">to tell their story.</span>
          </h2>
        </Reveal>
      </div>

      <div className="flex flex-col gap-8">
        {rows.map((row, r) => (
          <div
            key={r}
            className="relative overflow-hidden"
            style={{ maskImage: "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)" }}
          >
            <div className="gs-track" style={{ animation: `${r % 2 === 0 ? "gs-scroll-left 22s" : "gs-scroll-right 26s"} linear infinite` }}>
              {loopable(row).map((client, i) => (
                <div key={`${r}-${client.id}-${i}`} {...bind(client.name)} className="gs-logo">
                  <img src={client.logo} alt="" width={160} height={80} loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {tooltip}
    </section>
  );
}
