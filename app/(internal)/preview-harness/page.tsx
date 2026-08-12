import Link from "next/link";
import { SKIN_BUCKETS } from "@/lib/categories";
import { SKINS } from "@/lib/skins";

export default function HarnessIndex() {
  return (
    <main className="min-h-screen bg-slate-50 p-8 sm:p-12">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Template Gallery</h1>
            <p className="mt-2 text-slate-600">
              One example business per category skin. Open each, then resize your browser (or check
              on your phone) to confirm it holds up responsively.
            </p>
          </div>
          <Link
            href="/images"
            className="shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            🖼️ Manage Images
          </Link>
        </div>
        <ul className="mt-8 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
          {SKIN_BUCKETS.map((bucket) => (
            <li key={bucket}>
              <Link
                href={`/preview-harness/${bucket}`}
                className="flex items-center justify-between px-5 py-4 hover:bg-slate-50"
              >
                <span className="font-medium">{SKINS[bucket].label}</span>
                <span
                  className="h-4 w-4 rounded-full"
                  style={{ backgroundColor: SKINS[bucket].accent }}
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
