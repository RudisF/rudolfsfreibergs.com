import BlogImage from "./BlogImage";

/**
 * One photo or video in a post, placed by its shape. Nothing is cropped.
 *
 * Portrait (ratio < 1):
 *   phone: full width
 *   tablet: floats left inside the text, text wraps beside it
 *   wide screens (xl): sits in the left media rail, next to the text it belongs to
 * Landscape: spans the media rail and the text column together.
 */
export default function Media({
  src,
  alt,
  ratio = 0.75,
  video,
  poster,
}: {
  src: string;
  alt: string;
  ratio?: number;
  video?: boolean;
  poster?: string;
}) {
  const portrait = ratio < 1;
  const place = portrait
    ? "my-6 md:float-left md:mb-4 md:mr-7 md:mt-2 md:w-[44%] xl:clear-left xl:-ml-[16.5rem] xl:mr-0 xl:mt-1.5 xl:w-[14rem]"
    : "my-8 xl:-ml-[16.5rem] xl:w-[calc(100%+16.5rem)]";

  return (
    <figure className={`not-prose ${place}`}>
      <div className="overflow-hidden rounded-sm bg-navy/10" style={{ aspectRatio: String(ratio) }}>
        {video ? (
          <video
            src={src}
            poster={poster}
            controls
            playsInline
            preload="none"
            aria-label={alt}
            className="block h-full w-full object-contain"
          />
        ) : (
          <BlogImage src={src} alt={alt} loading="lazy" className="block h-full w-full object-contain" />
        )}
      </div>
    </figure>
  );
}
