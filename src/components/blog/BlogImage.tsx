import Image from "next/image";

type Props = { src: string; alt: string | null; sizes: string; priority?: boolean; className?: string };

/**
 * Fills its (aspect-ratio) parent. Local uploads (/uploads/...) go through next/image for resizing
 * and WebP/AVIF; remote URLs (e.g. images still on the old WordPress host) are shown as-is.
 */
export default function BlogImage({ src, alt, sizes, priority, className }: Props) {
  if (src.startsWith("/")) {
    return <Image src={src} alt={alt ?? ""} fill sizes={sizes} priority={priority} className={className} />;
  }
  // eslint-disable-next-line @next/next/no-img-element -- remote host not configured for next/image
  return <img src={src} alt={alt ?? ""} className={className} loading={priority ? "eager" : "lazy"} decoding="async" />;
}
