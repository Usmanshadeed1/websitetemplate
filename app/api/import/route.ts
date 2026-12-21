import { NextRequest, NextResponse } from "next/server";
import { importLeadsFromCsv } from "@/lib/importLeads";
import type { ImportActionResult } from "@/lib/importActionTypes";

export async function POST(req: NextRequest): Promise<NextResponse<ImportActionResult>> {
  const formData = await req.formData();
  const file = formData.get("csv");

  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ ok: false, error: "No file selected." });
  }
  if (!file.name.toLowerCase().endsWith(".csv")) {
    return NextResponse.json({ ok: false, error: "That doesn't look like a CSV file." });
  }

  const text = await file.text();
  if (!text.trim()) {
    return NextResponse.json({ ok: false, error: "That file is empty." });
  }

  // Base URL is derived from the actual request, so generated links always
  // match wherever this admin page is being opened from (localhost:3000,
  // 3001 if that port was taken, or the real domain once deployed).
  const proto = req.headers.get("x-forwarded-proto") ?? "http";
  const host = req.headers.get("host") ?? "localhost:3000";
  const baseUrl = `${proto}://${host}`;

  try {
    const result = await importLeadsFromCsv(text, baseUrl, file.name);
    return NextResponse.json({ ok: true, fileName: file.name, ...result });
  } catch {
    return NextResponse.json({
      ok: false,
      error: "Couldn't parse that CSV. Make sure it's the export from your scraper, unedited.",
    });
  }
}
