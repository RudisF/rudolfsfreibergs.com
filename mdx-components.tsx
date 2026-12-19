import type { MDXComponents } from "mdx/types";
import BlogImage from "@/components/blog/BlogImage";
import Panorama from "@/components/blog/Panorama";

// Required by @next/mdx in the App Router.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    Panorama,
    img: ({ src, alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => (
      <BlogImage src={src ?? ""} alt={alt ?? ""} {...props} />
    ),
  };
}
