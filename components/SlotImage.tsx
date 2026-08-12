import Image from "next/image";
import type { SkinBucket } from "@/lib/categories";
import { SKINS } from "@/lib/skins";
import { pickImage, type ImageShape } from "@/lib/images";
import { SkinPattern } from "./patterns";

/**
 * Renders an uploaded image for this bucket/shape if one exists (stable per
 * business via `seed`), or an abstract gradient+pattern panel if nothing has
 * been uploaded yet — so a template never looks broken while its image pool
 * is still empty. Must be placed inside a `relative` positioned parent.
 */
export function SlotImage({
  bucket,
  shape,
  seed,
  src,
  alt = "",
  className = "",
  sizes = "100vw",
  priority = false,
}: {
  bucket: SkinBucket;
  shape: ImageShape;
  seed?: string;
  /** Pass a specific URL (e.g. pre-picked via pickImages for a gallery) to skip the lookup. Pass null explicitly to force the fallback. */
  src?: string | null;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const resolved = src !== undefined ? src : seed ? pickImage(bucket, shape, seed) : null;

  if (resolved) {
    return <Image src={resolved} alt={alt} fill priority={priority} className={`object-cover ${className}`} sizes={sizes} />;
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
