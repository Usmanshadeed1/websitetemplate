import { listBatches } from "@/lib/store";
import { BatchList } from "./BatchList";

// Always read the database fresh — batches change on every upload and delete.
export const dynamic = "force-dynamic";

export default async function BatchesPage() {
  const batches = await listBatches();
  const total = batches.reduce((n, b) => n + b.leads.length, 0);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-14 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Internal tool</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">Batches</h1>
        <p className="mt-3 max-w-xl text-slate-600">
          Every CSV upload is one batch. Deleting a batch takes all of its links offline for good.
        </p>
        <p className="mt-6 text-sm text-slate-500">
          <span className="font-semibold text-slate-800">{total}</span> live links in{" "}
          <span className="font-semibold text-slate-800">{batches.length}</span>{" "}
          {batches.length === 1 ? "batch" : "batches"}
        </p>
        <BatchList batches={batches} />
      </div>
    </main>
  );
}
