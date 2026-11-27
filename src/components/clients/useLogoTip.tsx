"use client";

import { useCallback, useEffect, useState } from "react";

type Tip = { name: string; x: number; y: number; below: boolean };

/**
 * Hover (or keyboard focus, or tap) popup showing a client's name above their logo.
 * Rendered with fixed positioning so it is never clipped by the scrolling marquee.
 *
 *   const { bind, tooltip } = useLogoTip();
 *   <div {...bind(client.name)}>…logo…</div>
 *   {tooltip}
 */
export function useLogoTip() {
  const [tip, setTip] = useState<Tip | null>(null);

  const show = useCallback((el: HTMLElement, name: string) => {
    const r = el.getBoundingClientRect();
    const below = r.top < 56; // not enough room above: flip underneath
    const x = Math.min(Math.max(r.left + r.width / 2, 80), window.innerWidth - 80);
    setTip({ name, x, y: below ? r.bottom + 8 : r.top - 8, below });
  }, []);
  const hide = useCallback(() => setTip(null), []);

  // A fixed popup would drift away from its logo if the page scrolls, so just close it.
  useEffect(() => {
    if (!tip) return;
    const close = () => setTip(null);
    window.addEventListener("scroll", close, { passive: true });
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", close);
      window.removeEventListener("resize", close);
    };
  }, [tip]);

  const bind = (name: string) => ({
    tabIndex: 0,
    "aria-label": name,
    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => show(e.currentTarget, name),
    onMouseLeave: hide,
    onFocus: (e: React.FocusEvent<HTMLElement>) => show(e.currentTarget, name),
    onBlur: hide,
    // touch screens have no hover: a tap toggles the name
    onClick: (e: React.MouseEvent<HTMLElement>) => (tip?.name === name ? hide() : show(e.currentTarget, name)),
  });

  const tooltip = tip ? (
    <div
      role="tooltip"
      className="gs-tip pointer-events-none fixed z-[60] whitespace-nowrap rounded-lg border border-brand-bright/40 bg-surface-2 px-3 py-1.5 font-mono text-xs text-fg shadow-[0_10px_30px_-10px_rgba(0,0,0,0.9),0_0_18px_-6px_var(--color-brand-glow)]"
      style={{ left: tip.x, top: tip.y, transform: tip.below ? "translate(-50%, 0)" : "translate(-50%, -100%)" }}
    >
      {tip.name}
    </div>
  ) : null;

  return { bind, tooltip };
}
