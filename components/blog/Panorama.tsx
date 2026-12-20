"use client";

import { useEffect, useRef } from "react";
import "pannellum/build/pannellum.css";

interface PanoramaProps {
  /** Equirectangular 360 image, e.g. /images/blog/eye-of-the-sahara-360.jpg */
  src: string;
  /** Read by screen readers and shown under the viewer. */
  alt: string;
  caption?: string;
  /** Starting direction in degrees (0 = image centre). */
  yaw?: number;
}

type PannellumViewer = { destroy: () => void };
type PannellumGlobal = { viewer: (el: HTMLElement, cfg: Record<string, unknown>) => PannellumViewer };

// Drag-to-look-around 360 viewer for blog posts. Use in .mdx:
// <Panorama src="/images/blog/eye-of-the-sahara-360.jpg" alt="..." caption="..." />
export default function Panorama({ src, alt, caption, yaw = 0 }: PanoramaProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let viewer: PannellumViewer | null = null;
    let cancelled = false;

    (async () => {
      // pannellum.js attaches itself to window; load it only in the browser.
      await import("pannellum/build/pannellum.js");
      const p = (window as unknown as { pannellum?: PannellumGlobal }).pannellum;
      if (cancelled || !p || !ref.current) return;
      viewer = p.viewer(ref.current, {
        type: "equirectangular",
        panorama: src,
        autoLoad: true,
        yaw,
        hfov: 100,
        showZoomCtrl: false,
        compass: false,
        mouseZoom: false, // page scroll should keep scrolling the page
        autoRotate: -2,
        autoRotateInactivityDelay: 4000,
      });
    })();

    return () => {
      cancelled = true;
      viewer?.destroy();
    };
  }, [src, yaw]);

  return (
    <figure className="not-prose my-8 clear-both xl:clear-none xl:-ml-[16.5rem]">
      {/* pannellum sets its own container to height:100%, so the fixed height lives on a wrapper */}
      <div className="h-[320px] w-full overflow-hidden rounded-lg bg-navy md:h-[420px]">
        <div ref={ref} role="img" aria-label={alt} className="h-full w-full" />
      </div>
      <figcaption className="meta mt-2 text-stone">
        {caption ? `${caption} - ` : ""}drag to look around
      </figcaption>
    </figure>
  );
}
