// A YouTube video in line with the text, with a caption under it.
export default function YouTube({ id, title, caption }: { id: string; title: string; caption?: string }) {
  return (
    <figure className="not-prose my-8 md:my-10">
      <div className="aspect-video w-full overflow-hidden rounded-md bg-navy">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      {caption ? <figcaption className="mt-2.5 text-[0.92rem] italic leading-snug text-stone">{caption}</figcaption> : null}
    </figure>
  );
}
