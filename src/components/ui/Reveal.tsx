"use client";

import { useLayoutEffect, useRef } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "none";
}

/** Fade/slide in on scroll, in plain CSS + one IntersectionObserver (no animation library). */
export function Reveal({ children, className, delay = 0, direction = "up" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          // let the hidden state paint first, so the transition runs
          requestAnimationFrame(() => el.classList.add("gs-revealed"));
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -80px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style = {
    "--gs-y": direction === "up" ? "24px" : "0px",
    "--gs-x": direction === "left" ? "-24px" : "0px",
    "--gs-delay": `${delay}s`,
  } as React.CSSProperties;

  return (
    <div ref={ref} className={`gs-reveal-hidden ${className ?? ""}`} style={style}>
      {children}
    </div>
  );
}
