import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { SKIN_BUCKETS, type SkinBucket } from "@/lib/categories";
import { IMAGE_SHAPES, type ImageShape } from "@/lib/imageShapes";

function isValidBucket(v: string | null): v is SkinBucket {
  return !!v && (SKIN_BUCKETS as readonly string[]).includes(v);
}
function isValidShape(v: string | null): v is ImageShape {
  return !!v && (IMAGE_SHAPES as readonly string[]).includes(v);
}

const VALID_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const MAX_BYTES = 8 * 1024 * 1024; // 8MB per file, plenty for a web photo

function safeName(original: string): string {
  const ext = path.extname(original).toLowerCase();
  const base = path
    .basename(original, ext)
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .slice(0, 40);
  return `${base || "image"}-${Date.now().toString(36)}${ext}`;
}

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const bucket = formData.get("bucket") as string | null;
  const shape = formData.get("shape") as string | null;
  const files = formData.getAll("files");

  if (!isValidBucket(bucket)) return NextResponse.json({ ok: false, error: "Invalid category." }, { status: 400 });
  if (!isValidShape(shape)) return NextResponse.json({ ok: false, error: "Invalid image shape." }, { status: 400 });
  if (files.length === 0) return NextResponse.json({ ok: false, error: "No files uploaded." }, { status: 400 });

  const dir = path.join(process.cwd(), "public", "images", bucket, shape);
  fs.mkdirSync(dir, { recursive: true });

  const saved: string[] = [];
  const skipped: string[] = [];

  for (const f of files) {
    if (!(f instanceof File)) continue;
    const ext = path.extname(f.name).toLowerCase();
    if (!VALID_EXT.has(ext) || f.size > MAX_BYTES) {
      skipped.push(f.name);
      continue;
    }
    const filename = safeName(f.name);
    const buf = Buffer.from(await f.arrayBuffer());
    fs.writeFileSync(path.join(dir, filename), buf);
    saved.push(filename);
  }

  return NextResponse.json({ ok: true, saved, skipped });
}

export async function DELETE(req: NextRequest) {
  const { bucket, shape, filename } = await req.json();

  if (!isValidBucket(bucket)) return NextResponse.json({ ok: false, error: "Invalid category." }, { status: 400 });
  if (!isValidShape(shape)) return NextResponse.json({ ok: false, error: "Invalid image shape." }, { status: 400 });
  if (typeof filename !== "string" || filename.includes("/") || filename.includes("..")) {
    return NextResponse.json({ ok: false, error: "Invalid filename." }, { status: 400 });
  }

  const filePath = path.join(process.cwd(), "public", "images", bucket, shape, filename);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

  return NextResponse.json({ ok: true });
}
