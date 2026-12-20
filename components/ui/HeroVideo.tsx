"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";

// Portrait screens (phones) get a centre-cropped 608x1080 file: same sharpness as the
// full video where it's visible, about a third of the weight. H.264 MP4 plays with
// hardware decoding on every browser, including iPhone Safari (VP9 WebM did not).
const PORTRAIT = "(max-aspect-ratio: 1/1)";

export default function HeroVideo({
  src,
  srcMobile,
  poster,
  posterMobile,
}: {
  src: string;
  srcMobile?: string;
  poster: string;
  posterMobile?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
      return;
    }
    const want = srcMobile && window.matchMedia(PORTRAIT).matches ? srcMobile : src;
    if (!video.src.endsWith(want)) {
      video.src = want;
      video.load();
    }
    video.play().catch(() => {});
  }, [reducedMotion, src, srcMobile]);

  // Layer 1 of 3 in the hero stack: poster + video (z-0) → overlay (z-10) → text (z-20).
  // The poster is a real image, so it is the fast LCP element; the video fades in over it
  // once it actually plays, so a slow connection never shows a black or stuck frame.
  return (
    <div aria-hidden="true" className="absolute inset-0 z-0">
      <picture>
        {posterMobile ? <source media={PORTRAIT} srcSet={posterMobile} /> : null}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={poster}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      <video
        ref={ref}
        loop
        muted
        playsInline
        preload="none"
        onPlaying={() => setPlaying(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          playing ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
