"use client";

import { useRef, useState, useTransition } from "react";
import type { ImportActionResult } from "@/lib/importActionTypes";
import { SKIN_BUCKETS, type SkinBucket } from "@/lib/categories";
import { SKINS } from "@/lib/skins";
import type { GeneratedLead } from "@/lib/importLeads";

export default function AdminPage() {
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [result, setResult] = useState<ImportActionResult | null>(null);
  const [pending, startTransition] = useTransition();
  const [leads, setLeads] = useState<GeneratedLead[]>([]);
  const [savingId, setSavingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File) {
    setFileName(file.name);
    setResult(null);
    setLeads([]);
    const formData = new FormData();
    formData.append("csv", file);
    startTransition(async () => {
      const res: ImportActionResult = await fetch("/api/import", { method: "POST", body: formData }).then((r) => r.json());
      setResult(res);
      if (res.ok) setLeads(res.leads);
    });
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }

  function onFilePicked(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  function downloadCsv() {
    if (!result || !result.ok) return;
    const blob = new Blob([result.outputCsv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const base = (fileName ?? "leads").replace(/\.csv$/i, "");
    a.href = url;
    a.download = `${base}_with_links.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function changeBucket(placeId: string, bucket: SkinBucket) {
    setSavingId(placeId);
    setLeads((prev) => prev.map((l) => (l.placeId === placeId ? { ...l, bucket } : l)));
    await fetch("/api/leads/bucket", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ placeId, bucket }),
    });
    setSavingId(null);
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-semibold text-slate-900">Generate Website Previews</h1>
        <p className="mt-2 text-slate-600">
          Upload your leads CSV. No-website businesses get a sample site + a link, added back into the CSV
          you download.
        </p>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
          className="mt-8 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-14 text-center transition-colors"
          style={{
            borderColor: dragOver ? "#4C5FD5" : "#CBD5E1",
            backgroundColor: dragOver ? "#EEF0FD" : "#FFFFFF",
          }}
        >
          <input ref={fileInputRef} type="file" accept=".csv" onChange={onFilePicked} className="hidden" />
          <p className="text-base font-medium text-slate-700">
            {fileName ? fileName : "Drop your CSV here, or click to browse"}
          </p>
          <p className="mt-1 text-sm text-slate-500">Same format as your scraper's export — nothing to configure.</p>
        </div>

        {pending && (
          <div className="mt-6 flex items-center gap-3 text-slate-600">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-slate-600" />
            Processing your CSV…
          </div>
        )}

        {result && !result.ok && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {result.error}
          </div>
        )}

        {result && result.ok && (
          <div className="mt-8">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Total rows", value: result.totalRows },
                { label: "No-website leads", value: result.eligibleRows },
                { label: "New links created", value: result.newlyAdded },
                { label: "Already had a link", value: result.alreadyImported },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                  <p className="text-2xl font-semibold text-slate-900">{s.value}</p>
                  <p className="text-xs text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={downloadCsv}
              className="mt-6 w-full rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.01] sm:w-auto"
            >
              Download CSV with links
            </button>

            {leads.length > 0 && (
              <div className="mt-8">
                <p className="text-sm font-medium text-slate-700">
                  Generated leads — template was auto-picked from category; change it if it's wrong.
                </p>
                <div className="mt-3 max-h-[28rem] overflow-y-auto rounded-lg border border-slate-200 bg-white">
                  <table className="w-full text-sm">
                    <thead className="sticky top-0 border-b border-slate-200 bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                      <tr>
                        <th className="px-4 py-2 font-medium">Business</th>
                        <th className="px-4 py-2 font-medium">Template</th>
                        <th className="px-4 py-2 font-medium">Link</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {leads.map((lead) => (
                        <tr key={lead.placeId}>
                          <td className="max-w-[10rem] truncate px-4 py-2 font-medium text-slate-800">{lead.title}</td>
                          <td className="px-4 py-2">
                            <select
                              value={lead.bucket}
                              onChange={(e) => changeBucket(lead.placeId, e.target.value as SkinBucket)}
                              disabled={savingId === lead.placeId}
                              className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs disabled:opacity-60"
                            >
                              {SKIN_BUCKETS.map((b) => (
                                <option key={b} value={b}>
                                  {SKINS[b].label}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="max-w-[12rem] truncate px-4 py-2">
                            <a href={lead.link} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
                              {lead.link}
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
