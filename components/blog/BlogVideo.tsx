/** A single video in a blog post: plays inline, loads only when tapped. */
export default function BlogVideo({ src, poster, alt }: { src: string; poster?: string; alt: string }) {
  return (
    <div className="not-prose my-8 flex justify-center">
      <video
        src={src}
        poster={poster}
        controls
        playsInline
        preload="none"
        aria-label={alt}
        className="max-h-[560px] w-auto max-w-full rounded-lg bg-navy/10"
      />
    </div>
  );
}
