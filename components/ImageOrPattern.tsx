import Image from "next/image";
import type { SkinBucket } from "@/lib/categories";
import { SKINS } from "@/lib/skins";
import { SkinPattern } from "./patterns";

/**
 * Client-safe sibling of SlotImage: takes an already-resolved image URL (or
 * null) instead of looking it up itself, so it never pulls Node's `fs` into
 * a client bundle. Use this inside client components; resolve the URL
 * server-side first (via lib/images.ts's pickImage/pickImages) and pass it
 * down as a prop.
 */
export function ImageOrPattern({
  bucket,
  src,
  alt = "",
  className = "",
  sizes = "100vw",
  priority = false,
}: {
  bucket: SkinBucket;
  src: string | null;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (src) {
    return <Image src={src} alt={alt} fill priority={priority} className={`object-cover ${className}`} sizes={sizes} />;
  }

  const skin = SKINS[bucket];
  return (
    <div
      className={`h-full w-full ${className}`}
      style={{ background: `linear-gradient(135deg, ${skin.accent} 0%, ${skin.accentDeep} 100%)` }}
    >
      <div className="h-full w-full opacity-30">
        <SkinPattern kind={skin.pattern} color="#ffffff" className="h-full w-full" />
      </div>
    </div>
  );
}
