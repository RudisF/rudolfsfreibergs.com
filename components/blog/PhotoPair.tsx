import BlogImage from "./BlogImage";

interface Photo {
  src: string;
  alt: string;
  caption?: string;
}

// Two portrait photos side by side at their natural 3:4 ratio, wider than the text column.
export default function PhotoPair({ left, right }: { left: Photo; right: Photo }) {
  return (
    <div className="not-prose my-10 grid grid-cols-2 gap-3 md:my-12 md:gap-4 clear-both xl:clear-none xl:-ml-[16.5rem]">
      {[left, right].map((p) => (
        <figure key={p.src}>
          <BlogImage
            src={p.src}
            alt={p.alt}
            className="block w-full rounded-sm"
            style={{ aspectRatio: "3 / 4", objectFit: "cover" }}
          />
          {p.caption ? <figcaption className="mt-3 text-sm text-stone">{p.caption}</figcaption> : null}
        </figure>
      ))}
    </div>
  );
}
