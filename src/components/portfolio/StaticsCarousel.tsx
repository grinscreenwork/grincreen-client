"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useMemo } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import type { Poster } from "@/lib/content-types";

const AUTO_DELAY = 2200;

export function StaticsCarousel({ posters }: { posters: Poster[] }) {
  const prefersReduced = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    dragFree: false,
    duration: 30,
  });

  // Every image of every poster becomes a slide; repeated so the loop looks endless.
  const base = useMemo(
    () =>
      posters.flatMap((p) =>
        p.images.map((src, i) => ({
          src,
          alt: p.images.length > 1 ? `${p.title}, design ${i + 1} of ${p.images.length}` : p.title,
        })),
      ),
    [posters],
  );
  const slides = useMemo(
    () => (base.length < 4 ? [...base, ...base, ...base, ...base] : [...base, ...base, ...base]),
    [base],
  );

  useEffect(() => {
    if (!emblaApi || prefersReduced || base.length < 2) return;
    const timer = setInterval(() => emblaApi.scrollNext(), AUTO_DELAY);
    return () => clearInterval(timer);
  }, [emblaApi, prefersReduced, base.length]);

  if (base.length === 0) return null;

  return (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex gap-3">
        {slides.map((slide, i) => (
          <div key={`${slide.src}-${i}`} className="flex-none w-[60%] sm:w-[30%] md:w-[22%]">
            <div className="relative rounded-lg overflow-hidden" style={{ aspectRatio: "3/4" }}>
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 60vw, (max-width: 1024px) 30vw, 22vw"
                loading={i < 5 ? "eager" : "lazy"}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
