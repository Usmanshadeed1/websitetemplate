import Link from "next/link";
import { listLeads } from "@/lib/store";
import { SKINS } from "@/lib/skins";

// Read the database on every visit so "Recently generated" reflects new
// uploads and deleted batches (otherwise it is frozen at build time).
export const dynamic = "force-dynamic";

export default async function Home() {
  const allLeads = await listLeads();
  const leads = allLeads.slice().reverse().slice(0, 8);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-14 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Internal tool</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">Website Preview Generator</h1>
        <p className="mt-3 max-w-xl text-slate-600">
          Turn a CSV of no-website leads into a set of sample website links you can send out.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link
            href="/admin"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <span className="text-2xl">📤</span>
            <h2 className="mt-3 text-lg font-semibold text-slate-900">Upload a CSV</h2>
            <p className="mt-1 text-sm text-slate-500">
              Generate links for your leads and download the CSV back.
            </p>
            <span className="mt-4 inline-block text-sm font-medium text-blue-600 group-hover:underline">
              Go to Admin →
            </span>
          </Link>

          <Link
            href="/preview-harness"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <span className="text-2xl">🎨</span>
            <h2 className="mt-3 text-lg font-semibold text-slate-900">Template Gallery</h2>
            <p className="mt-1 text-sm text-slate-500">
              See one example preview site per business category.
            </p>
            <span className="mt-4 inline-block text-sm font-medium text-blue-600 group-hover:underline">
              Browse Templates →
            </span>
          </Link>

          <Link
            href="/images"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <span className="text-2xl">🖼️</span>
            <h2 className="mt-3 text-lg font-semibold text-slate-900">Manage Images</h2>
            <p className="mt-1 text-sm text-slate-500">
              Upload photos per category — banner, landscape, portrait, square.
            </p>
            <span className="mt-4 inline-block text-sm font-medium text-blue-600 group-hover:underline">
              Manage Images →
            </span>
          </Link>
        </div>

        <div className="mt-12">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Recently generated {leads.length > 0 && <span className="text-slate-400">({leads.length})</span>}
          </h2>

          {leads.length === 0 ? (
            <p className="mt-3 rounded-xl border border-dashed border-slate-300 bg-white px-5 py-8 text-center text-sm text-slate-500">
              Nothing generated yet — upload a CSV from the Admin page to get started.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {leads.map((lead) => (
                <li key={lead.slug} className="flex items-center justify-between gap-4 px-5 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-800">{lead.title}</p>
                    <p className="truncate text-xs text-slate-400">{SKINS[lead.bucket].label}</p>
                  </div>
                  <Link href={`/site/${lead.slug}`} target="_blank" className="shrink-0 text-sm font-medium text-blue-600 hover:underline">
                    View →
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}
