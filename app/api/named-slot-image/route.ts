import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { SKIN_BUCKETS, type SkinBucket } from "@/lib/categories";
import { NAMED_SLOT_GROUPS } from "@/lib/namedSlotGroups";

function isValidBucket(v: string | null): v is SkinBucket {
  return !!v && (SKIN_BUCKETS as readonly string[]).includes(v);
}

function isValidSlot(bucket: SkinBucket, group: string, slotKey: string): boolean {
  const def = NAMED_SLOT_GROUPS[bucket];
  return !!def && def.group === group && def.slots.some((s) => s.key === slotKey);
}

const VALID_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const MAX_BYTES = 8 * 1024 * 1024;

function slotDir(bucket: SkinBucket, group: string) {
  return path.join(process.cwd(), "public", "images", bucket, "_slots", group);
}

/** Removes any existing file for this slot key, regardless of extension — a named slot always holds exactly one image. */
function clearSlot(dir: string, slotKey: string) {
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir)) {
    const ext = path.extname(f).toLowerCase();
    if (path.basename(f, ext) === slotKey) fs.unlinkSync(path.join(dir, f));
  }
}

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const bucket = formData.get("bucket") as string | null;
  const group = formData.get("group") as string | null;
  const slotKey = formData.get("slotKey") as string | null;
  const file = formData.get("file");

  if (!isValidBucket(bucket) || !group || !slotKey || !isValidSlot(bucket, group, slotKey)) {
    return NextResponse.json({ ok: false, error: "Invalid slot." }, { status: 400 });
  }
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ ok: false, error: "No file uploaded." }, { status: 400 });
  }
  const ext = path.extname(file.name).toLowerCase();
  if (!VALID_EXT.has(ext) || file.size > MAX_BYTES) {
    return NextResponse.json({ ok: false, error: "Use a JPG, PNG, or WEBP under 8MB." }, { status: 400 });
  }

  const dir = slotDir(bucket, group);
  fs.mkdirSync(dir, { recursive: true });
  clearSlot(dir, slotKey);

  const filename = `${slotKey}${ext}`;
  const buf = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(path.join(dir, filename), buf);

  return NextResponse.json({ ok: true, url: `/images/${bucket}/_slots/${group}/${filename}` });
}

export async function DELETE(req: NextRequest) {
  const { bucket, group, slotKey } = await req.json();

  if (!isValidBucket(bucket) || !group || !slotKey || !isValidSlot(bucket, group, slotKey)) {
    return NextResponse.json({ ok: false, error: "Invalid slot." }, { status: 400 });
  }

  clearSlot(slotDir(bucket, group), slotKey);
  return NextResponse.json({ ok: true });
}
