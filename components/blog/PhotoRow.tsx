"use client";

import { useCallback, useEffect, useState } from "react";

export type PhotoItem = {
  src: string;
  alt: string;
  /** Set for videos: the poster image shown before play. */
  poster?: string;
  video?: boolean;
  /** Width / height of the file. Each photo keeps its own shape, nothing is cropped. */
  ratio?: number;
};

/**
 * Several photos or videos in one row.
 * Desktop: one justified row, every photo at its natural shape and the same height.
 * Phones: a swipeable strip, same height, natural shape. Nothing is cropped.
 * Click a photo to open it full screen; click again, press Esc or ✕ to close.
 * Arrow keys move between photos while open.
 */
export default function PhotoRow({ items, caption }: { items: PhotoItem[]; caption?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const photos = items.map((it, i) => ({ ...it, i })).filter((it) => !it.video);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: 1 | -1) => {
      if (open === null) return;
      const pos = photos.findIndex((p) => p.i === open);
      const next = photos[(pos + dir + photos.length) % photos.length];
      setOpen(next.i);
    },
    [open, photos]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close, step]);

  return (
    <div className="not-prose my-8 clear-both xl:clear-none">
      <div className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:overflow-visible md:px-0 md:pb-0">
        {items.map((it, i) => {
          const r = it.ratio ?? 0.75;
          return (
            <div
              key={it.src}
              className="h-[420px] flex-none snap-center overflow-hidden rounded-sm bg-navy/10 md:h-auto md:[flex:var(--r)_var(--r)_0%]"
              style={{ aspectRatio: String(r), ["--r" as string]: r } as React.CSSProperties}
            >
              {it.video ? (
                <video
                  src={it.src}
                  poster={it.poster}
                  controls
                  playsInline
                  preload="none"
                  aria-label={it.alt}
                  className="block h-full w-full object-contain"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={it.src}
                  alt={it.alt}
                  loading="lazy"
                  onClick={() => setOpen(i)}
                  className="block h-full w-full cursor-zoom-in object-contain"
                />
              )}
            </div>
          );
        })}
      </div>
      {caption ? <p className="mt-2.5 text-[0.92rem] italic leading-snug text-stone">{caption}</p> : null}
      {items.length > 1 && (
        <p className="mt-2 text-center text-xs text-ink/50 md:hidden">Swipe for more</p>
      )}

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded photo"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={close}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={items[open].src}
            alt={items[open].alt}
            className="max-h-[90vh] max-w-full rounded-lg object-contain shadow-2xl"
          />
          {photos.length > 1 && (
            <>
              <button
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
              >
                ‹
              </button>
              <button
                aria-label="Next photo"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
              >
                ›
              </button>
            </>
          )}
          <button
            aria-label="Close"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={close}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
