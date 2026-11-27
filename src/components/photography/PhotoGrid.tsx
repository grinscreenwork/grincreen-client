"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import type { Photo } from "@/lib/content-types";

const ratio = (p: Photo) => (p.width && p.height ? `${p.width} / ${p.height}` : "4 / 5");

/** Masonry gallery. Click a photo to open it full size; arrow keys move between photos, Esc closes. */
export function PhotoGrid({ photos, eagerCount = 0 }: { photos: Photo[]; eagerCount?: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    openerRef.current?.focus();
  }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  const current = open === null ? null : photos[open];

  return (
    <>
      <ul className="columns-2 gap-3 md:columns-3 lg:columns-4 [&>li]:mb-3">
        {photos.map((photo, i) => (
          <li key={photo.id} className="break-inside-avoid">
            <Reveal delay={Math.min((i % 8) * 0.04, 0.3)}>
              <button
                type="button"
                onClick={(e) => {
                  openerRef.current = e.currentTarget;
                  setOpen(i);
                }}
                aria-label={photo.title ? `Open photo: ${photo.title}` : `Open photo ${i + 1}`}
                className="group relative block w-full overflow-hidden rounded-lg bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-glow"
                style={{ aspectRatio: ratio(photo) }}
              >
                <img
                  src={photo.src}
                  alt={photo.title ?? ""}
                  width={photo.width}
                  height={photo.height}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  loading={i < eagerCount ? "eager" : "lazy"}
                  decoding="async"
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.title ?? "Photo"} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 sm:p-8" onClick={close}>
          <button ref={closeRef} type="button" onClick={close} aria-label="Close photo" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          {photos.length > 1 && (
            <>
              <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-xl text-white backdrop-blur transition-colors hover:bg-white/20 sm:left-6">
                ←
              </button>
              <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-xl text-white backdrop-blur transition-colors hover:bg-white/20 sm:right-6">
                →
              </button>
            </>
          )}
          <figure className="flex max-h-full max-w-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.title ?? ""} className="max-h-[80vh] max-w-full rounded-lg object-contain" decoding="async" />
            {current.title && <figcaption className="mt-3 text-center text-sm text-white/80">{current.title}</figcaption>}
          </figure>
        </div>
      )}
    </>
  );
}
