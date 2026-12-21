"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Batch } from "@/lib/store";

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function BatchList({ batches }: { batches: Batch[] }) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onDeleteLead(lead: { slug: string; title: string }) {
    const ok = window.confirm(`Delete the link for "${lead.title}"?\n\nIt will stop working. This cannot be undone.`);
    if (!ok) return;

    setDeletingId(lead.slug);
    setError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: lead.slug }),
      }).then((r) => r.json());
      if (!res.ok) throw new Error(res.error);
      router.refresh();
    } catch {
      setError(`Couldn't delete "${lead.title}". Please try again.`);
    } finally {
      setDeletingId(null);
    }
  }

  async function onDelete(batch: Batch) {
    const count = batch.leads.length;
    const ok = window.confirm(
      `Delete this batch (uploaded ${formatDate(batch.createdAt)})?\n\n` +
        `All ${count} ${count === 1 ? "link" : "links"} in it will stop working. This cannot be undone.`
    );
    if (!ok) return;

    setDeletingId(batch.batchId);
    setError(null);
    try {
      const res = await fetch("/api/batches", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ batchId: batch.batchId }),
      }).then((r) => r.json());
      if (!res.ok) throw new Error(res.error);
      router.refresh();
    } catch {
      setError("Couldn't delete that batch. Please try again.");
    } finally {
      setDeletingId(null);
    }
  }

  if (batches.length === 0) {
    return (
      <p className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white px-5 py-8 text-center text-sm text-slate-500">
        No batches yet. Upload a CSV to create one.
      </p>
    );
  }

  return (
    <>
      {error && (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">{error}</p>
      )}
      <ul className="mt-4 space-y-3">
        {batches.map((batch) => {
          const deleting = deletingId === batch.batchId;
          return (
            <li key={batch.batchId} className="rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900" suppressHydrationWarning>
                    {batch.batchName ?? `Upload on ${formatDate(batch.createdAt)}`}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500" suppressHydrationWarning>
                    {batch.leads.length} {batch.leads.length === 1 ? "link" : "links"}
                    {batch.batchName && ` · uploaded ${formatDate(batch.createdAt)}`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDelete(batch)}
                  disabled={deletingId !== null}
                  className="shrink-0 rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                >
                  {deleting ? "Deleting…" : "Delete batch"}
                </button>
              </div>
              <details className="border-t border-slate-100 px-5 py-3">
                <summary className="cursor-pointer text-sm text-slate-600 hover:text-slate-900">
                  Show businesses
                </summary>
                <ul className="mt-3 max-h-80 divide-y divide-slate-100 overflow-y-auto">
                  {batch.leads.map((lead) => (
                    <li key={lead.slug} className="flex items-center justify-between gap-4 py-2">
                      <span className="truncate text-sm text-slate-800">{lead.title}</span>
                      <span className="flex shrink-0 items-center gap-3">
                        <Link
                          href={`/site/${lead.slug}`}
                          target="_blank"
                          className="text-sm font-medium text-blue-600 hover:underline"
                        >
                          View →
                        </Link>
                        <button
                          type="button"
                          onClick={() => onDeleteLead(lead)}
                          disabled={deletingId !== null}
                          title={`Delete the link for ${lead.title}`}
                          aria-label={`Delete the link for ${lead.title}`}
                          className="flex h-7 w-7 items-center justify-center rounded-md text-base leading-none text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                        >
                          {deletingId === lead.slug ? "…" : "✕"}
                        </button>
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          );
        })}
      </ul>
    </>
  );
}
