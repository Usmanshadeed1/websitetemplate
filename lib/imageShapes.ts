// Client-safe constants — no Node APIs here, so this can be imported from
// both server and client components. Filesystem access lives in lib/images.ts.

export const IMAGE_SHAPES = ["banner", "landscape", "portrait", "square"] as const;
export type ImageShape = (typeof IMAGE_SHAPES)[number];

export const SHAPE_INFO: Record<ImageShape, { label: string; ratio: string; usedFor: string }> = {
  banner: { label: "Banner", ratio: "16:9 or wider", usedFor: "Full-width hero background" },
  landscape: { label: "Landscape", ratio: "4:3", usedFor: "About section, work/gallery grid, contact panel" },
  portrait: { label: "Portrait", ratio: "4:5", usedFor: "Reserved for future use" },
  square: { label: "Square", ratio: "1:1", usedFor: "Reserved for future use (e.g. icons, avatars)" },
};
