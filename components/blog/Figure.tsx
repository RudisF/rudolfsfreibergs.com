import BlogImage from "./BlogImage";

interface FigureProps {
  src: string;
  alt: string;
  caption?: string;
}

// One portrait photo at its natural 3:4 ratio (no cropping). Click opens it full size.
export default function Figure({ src, alt, caption }: FigureProps) {
  return (
    <figure className="not-prose my-6 md:float-left md:mb-4 md:mr-7 md:mt-2 md:w-[44%] xl:clear-left xl:-ml-[16.5rem] xl:mr-0 xl:mt-1.5 xl:w-[14rem]">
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
