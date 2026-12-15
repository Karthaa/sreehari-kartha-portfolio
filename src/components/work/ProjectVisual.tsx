import Image from "next/image";
import type { Media } from "@/content/projects";

/** A real screenshot, shown as it is. No drawn browser around it. */
export function Screen({ media, sizes, priority, className = "" }: { media: Media; sizes: string; priority?: boolean; className?: string }) {
  return (
    <Image
      src={media.src}
      alt={media.alt}
      width={media.width}
      height={media.height}
      sizes={sizes}
      priority={priority}
      className={`block h-auto max-w-full ${className}`}
    />
  );
}
