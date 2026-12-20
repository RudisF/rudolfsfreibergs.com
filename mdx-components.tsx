import type { MDXComponents } from "mdx/types";
import BlogImage from "@/components/blog/BlogImage";
import Panorama from "@/components/blog/Panorama";
import PhotoRow from "@/components/blog/PhotoRow";
import BlogVideo from "@/components/blog/BlogVideo";

// Required by @next/mdx in the App Router.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    Panorama,
    PhotoRow,
    BlogVideo,
    img: ({ src, alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => (
      <BlogImage src={src ?? ""} alt={alt ?? ""} loading="lazy" className="mx-auto max-h-[640px] w-auto rounded-lg" {...props} />
    ),
  };
}
