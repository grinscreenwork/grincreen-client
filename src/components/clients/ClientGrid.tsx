"use client";

import { Reveal } from "@/components/ui/Reveal";
import { useLogoTip } from "./useLogoTip";
import type { Client } from "@/lib/content-types";

/** Logo wall for the portfolio and the Our Clients page. Hover (or tap) a logo to see the client's name. */
export function ClientGrid({ clients }: { clients: Client[] }) {
  const { bind, tooltip } = useLogoTip();

  return (
    <>
      <ul className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 sm:gap-6">
        {clients.map((client, i) => (
          <li key={client.id}>
            <Reveal delay={Math.min(i * 0.03, 0.4)}>
              <div
                {...bind(client.name)}
                className="group flex cursor-default items-center justify-center rounded-xl p-3 outline-none transition-transform duration-300 hover:scale-105 focus-visible:scale-105 focus-visible:ring-2 focus-visible:ring-brand-glow"
              >
                <div className="relative w-full" style={{ aspectRatio: "5/3" }}>
                  <img
                    src={client.logo}
                    alt=""
                    className="absolute inset-0 h-full w-full object-contain opacity-90 transition-all duration-300 group-hover:opacity-100 group-hover:[filter:drop-shadow(0_0_10px_rgba(22,193,56,0.3))]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      {tooltip}
    </>
  );
}
