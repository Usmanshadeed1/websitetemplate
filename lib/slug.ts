import slugify from "slugify";
import { customAlphabet } from "nanoid";

// Short, URL-safe, unambiguous (no 0/O/1/l confusion) suffix so links stay readable.
const nanoid = customAlphabet("23456789abcdefghjkmnpqrstuvwxyz", 6);

export function generateSlug(businessName: string): string {
  const base = slugify(businessName || "business", {
    lower: true,
    strict: true,
  }).slice(0, 40);
  return `${base || "business"}-${nanoid()}`;
}
