import Link from "next/link";

// End-of-post "keep reading" list. Plain and quiet, in the site's own reading style.
export default function RelatedLinks({ links }: { links: { label: string; href: string }[] }) {
  if (!links.length) return null;
  return (
    <aside aria-label="Keep reading" className="not-prose mt-14">
      <p className="meta text-stone">Keep reading</p>
      <ul className="m-0 mt-3 list-none divide-y divide-ink/10 border-y border-ink/10 p-0">
        {links.map((l) => (
          <li key={l.href} className="m-0 p-0">
            <Link
              href={l.href}
              className="group flex items-center justify-between gap-4 py-3.5 text-[1.05rem] font-semibold leading-snug text-ink transition-colors hover:text-gold-deep"
            >
              <span>{l.label}</span>
              <span aria-hidden className="text-gold transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
