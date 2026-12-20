"use client";

import { useEffect, useState } from "react";

interface Item {
  id: string;
  text: string;
  level: 1 | 2; // 1 = section heading, 2 = question under a section
  parent?: string;
}

const OFFSET = 130; // sticky site header + breathing room

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

function scan(root: HTMLElement): Item[] {
  const items: Item[] = [];
  const used = new Set<string>();
  root.querySelectorAll<HTMLElement>("h2").forEach((h) => {
    let id = h.id || slugify(h.textContent || "section");
    while (used.has(id)) id += "-2";
    used.add(id);
    h.id = id;
    h.style.scrollMarginTop = `${OFFSET - 10}px`;
    items.push({ id, text: h.textContent || "", level: 1 });

    // A numbered list of questions that follows this heading becomes sub-items.
    let el = h.nextElementSibling;
    while (el && el.tagName !== "H2") {
      if (el.tagName === "OL") {
        const lis = Array.from(el.querySelectorAll<HTMLElement>(":scope > li"));
        if (lis.length >= 3 && lis.every((li) => (li.textContent || "").includes("?"))) {
          lis.forEach((li, i) => {
            const qid = `${id}-q${i + 1}`;
            li.id = qid;
            li.style.scrollMarginTop = `${OFFSET}px`;
            const t = (li.textContent || "").trim();
            items.push({ id: qid, text: t.slice(0, t.indexOf("?") + 1), level: 2, parent: id });
          });
        }
      }
      el = el.nextElementSibling;
    }
  });
  return items;
}

export default function PostToc({
  variant,
  title = "Table of contents",
}: {
  variant: "sidebar" | "inline";
  title?: string;
}) {
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-post-body]");
    if (root) setItems(scan(root));
  }, []);

  useEffect(() => {
    if (!items.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      let cur = items[0].id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= OFFSET) cur = it.id;
      }
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items]);

  if (!items.length) return null;

  const activeItem = items.find((i) => i.id === active);
  const activeSection = activeItem?.parent ?? activeItem?.id;

  const jump = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
    if (el.tagName === "LI" && !reduce) {
      el.animate(
        [{ backgroundColor: "rgba(201,165,92,0.35)" }, { backgroundColor: "rgba(201,165,92,0)" }],
        { duration: 1600, easing: "ease-out" }
      );
    }
    const d = (e.currentTarget as HTMLElement).closest("details");
    if (d) d.removeAttribute("open");
  };

  const list = (
    <ul className="m-0 list-none border-l border-ink/15 p-0">
      {items.map((it) => {
        if (it.level === 2 && it.parent !== activeSection) return null;
        const isActive = it.id === active;
        return (
          <li key={it.id} className="m-0 p-0">
            <a
              href={`#${it.id}`}
              onClick={(e) => jump(e, it.id)}
              aria-current={isActive ? "location" : undefined}
              className={[
                "-ml-px block border-l-2 transition-colors",
                it.level === 1 ? "py-2 pl-4 text-[0.95rem] leading-snug" : "py-1 pl-8 text-[0.82rem] leading-snug",
                isActive
                  ? "border-gold font-semibold text-ink"
                  : "border-transparent text-stone hover:text-ink",
              ].join(" ")}
            >
              {it.text}
            </a>
          </li>
        );
      })}
    </ul>
  );

  if (variant === "inline") {
    return (
      <details className="group mb-8 rounded-sm border border-ink/25 bg-white/50 xl:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-4 text-[0.95rem] font-bold text-stone [&::-webkit-details-marker]:hidden">
          <span>{title}</span>
          <svg
            aria-hidden
            viewBox="0 0 20 20"
            className="h-5 w-5 text-navy transition-transform group-open:rotate-180"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          >
            <path d="M5 8l5 5 5-5" />
          </svg>
        </summary>
        <nav aria-label="Table of contents" className="px-4 pb-4">
          {list}
        </nav>
      </details>
    );
  }

  return (
    <nav aria-label="Table of contents">
      <p className="mb-3 text-[0.95rem] font-bold text-stone">{title}</p>
      {list}
    </nav>
  );
}
