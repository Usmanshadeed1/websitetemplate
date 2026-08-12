import type { SkinBucket } from "./categories";

export type PreviewLeadData = {
  slug?: string; // used to seed stable per-business image picks; falls back to title if absent
  title: string;
  category?: string | null;
  keyword?: string | null;
  bucket: SkinBucket;
  location?: string | null;
  address?: string | null;
  phone?: string | null;
  rating?: string | null;
  reviews?: string | null;
  photos?: string[];
};
