import Media from "./Media";

// One portrait photo, shown the same way as every other single photo in a post.
export default function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return <Media src={src} alt={alt} ratio={0.75} caption={caption} />;
}
