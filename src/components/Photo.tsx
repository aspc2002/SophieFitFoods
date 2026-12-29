import manifest from "@/content/image-manifest.json";
import { asset } from "@/lib/paths";

interface PhotoProps {
  name: string;
  alt: string;
  /** How wide the picture appears, so the browser can choose the right file. */
  sizes: string;
  className?: string;
  /** Use for the main picture at the top of a page only. */
  priority?: boolean;
}

export function Photo({ name, alt, sizes, className, priority }: PhotoProps) {
  const photo = (manifest as Record<string, { width: number; height: number; widths: number[] }>)[name];
  if (!photo) throw new Error(`Photo "${name}" not found. Add photos/${name}.jpg and run "npm run images".`);
  const file = (w: number) => asset(`/images/${name}-${w}.webp`);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={file(photo.widths[Math.min(1, photo.widths.length - 1)])}
      srcSet={photo.widths.map((w) => `${file(w)} ${w}w`).join(", ")}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

export const largestPhoto = (name: string) => {
  const p = (manifest as Record<string, { widths: number[] }>)[name];
  return `/images/${name}-${p.widths[p.widths.length - 1]}.webp`;
};
