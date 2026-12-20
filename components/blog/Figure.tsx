import BlogImage from "./BlogImage";

interface FigureProps {
  src: string;
  alt: string;
  caption?: string;
}

// One portrait photo at its natural 3:4 ratio (no cropping). Click opens it full size.
export default function Figure({ src, alt, caption }: FigureProps) {
  return (
    <figure className="not-prose mx-auto my-10 max-w-[30rem] md:my-12">
      <BlogImage
        src={src}
        alt={alt}
        className="block w-full rounded-sm"
        style={{ aspectRatio: "3 / 4", objectFit: "cover" }}
      />
      {caption ? <figcaption className="mt-3 text-sm text-stone">{caption}</figcaption> : null}
    </figure>
  );
}
