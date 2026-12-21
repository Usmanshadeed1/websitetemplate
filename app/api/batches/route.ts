import { NextRequest, NextResponse } from "next/server";
import { deleteBatch } from "@/lib/store";

// Permanently deletes every lead in one upload batch.
export async function DELETE(req: NextRequest) {
  const { batchId } = await req.json().catch(() => ({}));
  if (typeof batchId !== "string" || !batchId) {
    return NextResponse.json({ ok: false, error: "Invalid batch." }, { status: 400 });
  }
  const deleted = await deleteBatch(batchId);
  return NextResponse.json({ ok: true, deleted });
}
