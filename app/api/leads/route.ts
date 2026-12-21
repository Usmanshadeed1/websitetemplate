import { NextRequest, NextResponse } from "next/server";
import { deleteLead } from "@/lib/store";

// Permanently deletes a single lead (one preview link).
export async function DELETE(req: NextRequest) {
  const { slug } = await req.json().catch(() => ({}));
  if (typeof slug !== "string" || !slug) {
    return NextResponse.json({ ok: false, error: "Invalid link." }, { status: 400 });
  }
  const deleted = await deleteLead(slug);
  if (!deleted) return NextResponse.json({ ok: false, error: "Link not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
