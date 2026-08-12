import { NextRequest, NextResponse } from "next/server";
import { updateLeadBucket } from "@/lib/store";
import { SKIN_BUCKETS, type SkinBucket } from "@/lib/categories";

export async function POST(req: NextRequest) {
  const { placeId, bucket } = await req.json();

  if (typeof placeId !== "string" || typeof bucket !== "string" || !(SKIN_BUCKETS as readonly string[]).includes(bucket)) {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const lead = await updateLeadBucket(placeId, bucket as SkinBucket);
  if (!lead) return NextResponse.json({ ok: false, error: "Lead not found." }, { status: 404 });

  return NextResponse.json({ ok: true, lead });
}
