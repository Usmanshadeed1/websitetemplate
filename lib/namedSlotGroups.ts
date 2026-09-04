import type { SkinBucket } from "./categories";

export type NamedSlot = { key: string; label: string };

/**
 * Some sections need one *specific* photo per named item (e.g. each of the
 * "Our Expertise" cards) rather than a random pick from a shared pool — so
 * uploading is unambiguous: this exact box is Kitchen Remodeling's photo.
 * Only buckets/sections that need this are listed here; everything else
 * keeps using the shape-pool system in lib/images.ts.
 */
export const NAMED_SLOT_GROUPS: Partial<
  Record<SkinBucket, { group: string; groupLabel: string; slots: NamedSlot[] }>
> = {
  construction: {
    group: "services",
    groupLabel: "Our Expertise — one photo per service card",
    slots: [
      { key: "custom-home-builds", label: "Custom Home Builds" },
      { key: "kitchen-remodeling", label: "Kitchen Remodeling" },
      { key: "bathroom-renovation", label: "Bathroom Renovation" },
      { key: "home-additions", label: "Home Additions" },
      { key: "roofing-exteriors", label: "Roofing & Exteriors" },
      { key: "repairs-renovations", label: "Repairs & Renovations" },
    ],
  },
};
