import Link from "next/link";

export default function RelatedLinks({ links }: { links: { label: string; href: string }[] }) {
  if (!links.length) return null;
  return (
    <aside aria-label="Related" className="rounded-sm bg-navy p-5 text-cream">
      <p className="mb-3 text-[0.95rem] font-bold text-cream">Related</p>
      <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
        {links.map((l) => (
          <li key={l.href} className="m-0 p-0">
            <Link
              href={l.href}
              className="group inline-flex items-start gap-2.5 text-[0.95rem] font-semibold leading-snug text-gold underline decoration-gold/50 underline-offset-4 transition-colors hover:text-cream hover:decoration-cream"
            >
              <svg
                aria-hidden
                viewBox="0 0 16 16"
                className="mt-[3px] h-3.5 w-3.5 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7.5 8.5" />
              </svg>
              <span>{l.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
