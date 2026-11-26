/** Unsplash photo with a small credit, served from /public/images via next/image (AVIF/WebP, responsive). */
import Image from "next/image";
import type { Photo as PhotoData } from "@/content/problems";

export function Photo({
  photo,
  sizes,
  priority = false,
  className = "",
  rounded = "rounded-[1.75rem]",
  showCredit = true,
}: {
  photo: PhotoData;
  sizes: string;
  priority?: boolean;
  className?: string;
  rounded?: string;
  showCredit?: boolean;
}) {
  return (
    <figure className={`relative overflow-hidden ${rounded} ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} quality={60} className="object-cover" />
      {showCredit && (
        <figcaption className="absolute bottom-2 right-3 rounded-full bg-ink/55 px-2.5 py-0.5 text-[11px] text-paper backdrop-blur-sm">
          Photo:{" "}
          <a href={photo.creditUrl} className="underline underline-offset-2" rel="noopener" target="_blank">
            {photo.credit}
          </a>{" "}
          / Unsplash
        </figcaption>
      )}
    </figure>
  );
}
