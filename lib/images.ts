import fs from "fs";
import path from "path";
import type { SkinBucket } from "./categories";
import { type ImageShape } from "./imageShapes";

export { IMAGE_SHAPES, SHAPE_INFO, type ImageShape } from "./imageShapes";

const VALID_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);

function dirFor(bucket: SkinBucket, shape: ImageShape) {
  return path.join(process.cwd(), "public", "images", bucket, shape);
}

export function listBucketShapeImages(bucket: SkinBucket, shape: ImageShape): string[] {
  const dir = dirFor(bucket, shape);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => VALID_EXT.has(path.extname(f).toLowerCase()))
    .sort();
}

export function imageUrl(bucket: SkinBucket, shape: ImageShape, filename: string): string {
  return `/images/${bucket}/${shape}/${filename}`;
}

/** Simple deterministic string hash, used to seed stable "random" picks per business. */
function hashSeed(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/** Picks `count` distinct filenames from the pool, stable per seed (same business always gets the same picks). */
function stablePick(seed: string, pool: string[], count: number): string[] {
  if (pool.length === 0) return [];
  const items = [...pool];
  let h = hashSeed(seed);
  const picked: string[] = [];
  while (items.length > 0 && picked.length < count) {
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    const idx = h % items.length;
    picked.push(items.splice(idx, 1)[0]);
  }
  return picked;
}

/**
 * Returns a stable-per-business image URL for a shape, or null if nothing has
 * been uploaded for that bucket/shape yet — callers should fall back to the
 * abstract pattern graphic in that case, never break.
 */
export function pickImage(bucket: SkinBucket, shape: ImageShape, seed: string): string | null {
  const pool = listBucketShapeImages(bucket, shape);
  const [pick] = stablePick(seed, pool, 1);
  return pick ? imageUrl(bucket, shape, pick) : null;
}

/** Same idea, but returns up to `count` distinct images — for galleries. */
export function pickImages(bucket: SkinBucket, shape: ImageShape, seed: string, count: number): string[] {
  const pool = listBucketShapeImages(bucket, shape);
  return stablePick(seed, pool, count).map((f) => imageUrl(bucket, shape, f));
}
