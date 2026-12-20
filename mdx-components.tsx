import type { MDXComponents } from "mdx/types";
import BlogImage from "@/components/blog/BlogImage";
import Figure from "@/components/blog/Figure";

// Required by @next/mdx in the App Router.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    Figure,
    img: ({ src, alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => (
      <BlogImage src={src ?? ""} alt={alt ?? ""} {...props} />
    ),
  };
}
