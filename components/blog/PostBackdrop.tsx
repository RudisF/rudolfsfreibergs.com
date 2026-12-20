"use client";

import { useEffect, useMemo, useRef } from "react";

export type PostTheme = "paper" | "desert" | "night";

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0.06  0 0 0 0.5 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

// Deterministic star field so server and client render the same.
function stars(count: number, seed: number, size: number, alpha: number) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const x = Math.round(rnd() * 2000);
    const y = Math.round(rnd() * 2400);
    const a = (alpha * (0.4 + rnd() * 0.6)).toFixed(2);
    out.push(`${x}px ${y}px 0 ${size}px rgba(255,255,255,${a})`);
  }
  return out.join(",");
}

const GLOWS: Record<PostTheme, string> = {
  paper:
    "radial-gradient(45% 30% at 25% 20%, rgba(201,165,92,0.35), transparent 70%), radial-gradient(40% 30% at 80% 75%, rgba(214,186,140,0.4), transparent 70%)",
  desert:
    "radial-gradient(60% 35% at 50% 10%, rgba(232,170,110,0.45), transparent 70%), radial-gradient(50% 35% at 20% 85%, rgba(201,165,92,0.4), transparent 70%)",
  night:
    "radial-gradient(45% 30% at 75% 20%, rgba(201,165,92,0.16), transparent 70%), radial-gradient(55% 35% at 15% 80%, rgba(40,70,140,0.4), transparent 70%)",
};

const BASE: Record<PostTheme, string> = {
  paper: "#F3EFE4",
  desert: "#F3EFE4",
  night: "#0B1328",
};

export default function PostBackdrop({ theme }: { theme: PostTheme }) {
  const root = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const far = useRef<HTMLDivElement>(null);
  const near = useRef<HTMLDivElement>(null);

  const starFar = useMemo(() => stars(420, 7, 0, 0.7), []);
  const starNear = useMemo(() => stars(140, 13, 1, 0.9), []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const k = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (glow.current) glow.current.style.transform = `translate3d(0, ${-25 * k}%, 0)`;
      if (far.current) far.current.style.transform = `translate3d(0, ${-160 * k}px, 0)`;
      if (near.current) near.current.style.transform = `translate3d(0, ${-420 * k}px, 0)`;
      if (theme === "desert" && root.current) {
        const a = [243, 239, 228];
        const b = [232, 196, 160];
        root.current.style.backgroundColor = `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(",")})`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    if (reduce) return;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [theme]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [clip-path:inset(0)]">
      <div ref={root} className="post-backdrop fixed inset-x-0 top-0 overflow-hidden" style={{ backgroundColor: BASE[theme] }}>
        <div
          ref={glow}
          className="absolute inset-x-0 -top-[10%] h-[150%] will-change-transform"
          style={{ background: GLOWS[theme] }}
        />
        {theme === "night" ? (
          <>
            <div ref={far} className="absolute left-0 top-0 h-px w-px will-change-transform" style={{ boxShadow: starFar }} />
            <div ref={near} className="absolute left-0 top-0 h-px w-px will-change-transform" style={{ boxShadow: starNear }} />
          </>
        ) : null}
        <div
          className="post-grain absolute -inset-[8%]"
          style={{ backgroundImage: GRAIN, opacity: theme === "night" ? 0.45 : 0.8 }}
        />
      </div>
    </div>
  );
}
