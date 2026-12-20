import BlogImage from "./BlogImage";

/**
 * One photo or video in a post, always in line with the text it belongs to,
 * full width of the reading column. Nothing is cropped.
 *
 * Landscape: shown at its own shape.
 * Portrait: shown whole inside a frame (4:5 on phones, 4:3 on bigger screens),
 * with a soft blurred copy of the same photo filling the sides, so there is no
 * empty space and the page keeps one clean edge.
 */
export default function Media({
  src,
  alt,
  ratio = 0.75,
  video,
  poster,
  caption,
}: {
  src: string;
  alt: string;
  ratio?: number;
  video?: boolean;
  poster?: string;
  caption?: string;
}) {
  const portrait = ratio < 1;
  const backdrop = video ? poster : src;

  const inner = video ? (
    <video
      src={src}
      poster={poster}
      controls
      playsInline
      preload="none"
      aria-label={alt}
      className="relative block h-full w-full object-contain"
    />
  ) : (
    <BlogImage src={src} alt={alt} loading="lazy" className="relative block h-full w-full object-contain" />
  );

  return (
    <figure className="not-prose my-8 md:my-10">
      {portrait ? (
        <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-navy md:aspect-[4/3]">
          {backdrop ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={backdrop}
              alt=""
              aria-hidden
              loading="lazy"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
            />
          ) : null}
          {inner}
        </div>
      ) : (
        <div className="overflow-hidden rounded-md bg-navy/10" style={{ aspectRatio: String(ratio) }}>
          {inner}
        </div>
      )}
      {caption ? <figcaption className="mt-2.5 text-[0.92rem] italic leading-snug text-stone">{caption}</figcaption> : null}
    </figure>
  );
}
