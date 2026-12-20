import BlogImage from "./BlogImage";

interface FigureProps {
  src: string;
  alt: string;
  caption?: string;
  /** CSS object-position, e.g. "50% 60%" - which part of the photo stays visible. */
  pos?: string;
  /** CSS aspect ratio of the visible frame. */
  ratio?: string;
}

// Wide photo that breaks out of the text column. Click opens the full photo.
export default function Figure({ src, alt, caption, pos = "50% 50%", ratio = "4 / 3" }: FigureProps) {
  return (
    <figure className="not-prose my-10 md:my-12 lg:-mx-24 xl:-mx-[11.5rem]">
      <BlogImage
        src={src}
        alt={alt}
        className="block w-full rounded-sm object-cover"
        style={{ aspectRatio: ratio, objectPosition: pos }}
      />
      {caption ? <figcaption className="mt-3 text-sm text-stone">{caption}</figcaption> : null}
    </figure>
  );
}
