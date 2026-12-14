"use client";

import { useEffect, useState } from "react";

const chip =
  "min-h-[36px] border border-ink/40 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-stone transition-colors hover:border-ink hover:text-ink";

type Platform = "x" | "threads" | "facebook";

export default function ShareRow({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const [showNativeShare, setShowNativeShare] = useState(false);

  const currentUrl = () => (typeof window !== "undefined" ? window.location.href : "");

  // Phone-only "More" button: touch screen + the phone's own share menu available.
  // Set after mount so server and client HTML match.
  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    setShowNativeShare(isTouch && typeof navigator.share === "function");
  }, []);

  function openShare(platform: Platform) {
    const u = encodeURIComponent(currentUrl());
    const t = encodeURIComponent(title);
    const links: Record<Platform, string> = {
      x: `https://x.com/intent/tweet?text=${t}&url=${u}`,
      threads: `https://www.threads.com/intent/post?text=${t}&url=${u}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    };
    window.open(links[platform], "_blank", "noopener,noreferrer");
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(currentUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable - no-op */
    }
  }

  async function nativeShare() {
    try {
      await navigator.share({ title, url: currentUrl() });
    } catch {
      /* reader closed the share menu - no-op */
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="meta text-stone">Share</span>
      <button type="button" onClick={() => openShare("x")} className={chip}>
        X
      </button>
      <button type="button" onClick={() => openShare("threads")} className={chip}>
        Threads
      </button>
      <button type="button" onClick={() => openShare("facebook")} className={chip}>
        Facebook
      </button>
      <button type="button" onClick={copyLink} className={chip}>
        {copied ? "Copied ✓" : "Copy link"}
      </button>
      {showNativeShare && (
        <button type="button" onClick={nativeShare} className={chip}>
          More
        </button>
      )}
    </div>
  );
}
