import { SKIN_BUCKETS } from "@/lib/categories";
import { IMAGE_SHAPES, listBucketShapeImages } from "@/lib/images";
import { listNamedSlotImages } from "@/lib/namedSlots";
import { NAMED_SLOT_GROUPS } from "@/lib/namedSlotGroups";
import { SKINS } from "@/lib/skins";
import { BucketImagePanel } from "@/components/BucketImagePanel";
import { NamedSlotPanel } from "@/components/NamedSlotPanel";

export default function ImagesPage() {
  // Vercel sets this automatically in every deployed environment (production
  // and preview) but not on your local machine — so this banner only shows
  // up where the limitation actually applies.
  const isDeployed = process.env.VERCEL === "1";

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-semibold text-slate-900">Manage Template Images</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Upload photos per category and shape. Every business in that category gets one picked
          automatically and consistently — the same business always sees the same photo, different
          businesses in the same category get variety if you upload more than one. Categories with no
          images yet fall back to the placeholder gradient design.
        </p>

        {isDeployed && (
          <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm text-amber-900">
            <p className="font-semibold">Uploads and removals don&apos;t save here yet</p>
            <p className="mt-1">
              This is the live site, and it can&apos;t write new files to itself. For now, manage images on
              your local machine instead (<code className="rounded bg-amber-100 px-1">localhost:3000/images</code>
              via <code className="rounded bg-amber-100 px-1">start.bat</code>), then commit and push to
              GitHub — the images you change locally will appear here after the next deploy.
            </p>
          </div>
        )}

        <div className="mt-8 space-y-3">
          {SKIN_BUCKETS.map((bucket) => {
            const images = Object.fromEntries(
              IMAGE_SHAPES.map((shape) => [shape, listBucketShapeImages(bucket, shape)])
            ) as Record<(typeof IMAGE_SHAPES)[number], string[]>;
            const total = Object.values(images).reduce((sum, arr) => sum + arr.length, 0);

            const namedGroup = NAMED_SLOT_GROUPS[bucket];
            const namedImages = namedGroup
              ? listNamedSlotImages(bucket, namedGroup.group, namedGroup.slots.map((s) => s.key))
              : null;

            return (
              <details key={bucket} className="group rounded-xl border border-slate-200 bg-white open:shadow-sm" open={bucket === "construction"}>
                <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: SKINS[bucket].accent }} aria-hidden />
                    <span className="font-semibold text-slate-800">{SKINS[bucket].label}</span>
                    <span className="text-xs text-slate-400">{total} image{total === 1 ? "" : "s"}</span>
                  </div>
                  <span className="text-slate-400 transition-transform group-open:rotate-180">⌄</span>
                </summary>
                <div className="space-y-5 border-t border-slate-100 px-5 py-5">
                  {namedGroup && namedImages && (
                    <NamedSlotPanel
                      bucket={bucket}
                      group={namedGroup.group}
                      groupLabel={namedGroup.groupLabel}
                      slots={namedGroup.slots}
                      images={namedImages}
                    />
                  )}
                  <BucketImagePanel bucket={bucket} images={images} />
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </main>
  );
}
