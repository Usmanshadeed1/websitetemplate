import fs from "fs";
import path from "path";
import type { SkinBucket } from "./categories";

const VALID_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);

function slotDir(bucket: SkinBucket, group: string) {
  return path.join(process.cwd(), "public", "images", bucket, "_slots", group);
}

/** The uploaded image for one named slot, or null if nothing's there yet — callers fall back to the pattern art. */
export function getNamedSlotImage(bucket: SkinBucket, group: string, slotKey: string): string | null {
  const dir = slotDir(bucket, group);
  if (!fs.existsSync(dir)) return null;
  const match = fs.readdirSync(dir).find((f) => {
    const ext = path.extname(f).toLowerCase();
    return VALID_EXT.has(ext) && path.basename(f, ext) === slotKey;
  });
  return match ? `/images/${bucket}/_slots/${group}/${match}` : null;
}

export function listNamedSlotImages(bucket: SkinBucket, group: string, slotKeys: string[]): Record<string, string | null> {
  const result: Record<string, string | null> = {};
  for (const key of slotKeys) result[key] = getNamedSlotImage(bucket, group, key);
  return result;
}
