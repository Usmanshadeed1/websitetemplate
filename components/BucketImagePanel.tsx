"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { SkinBucket } from "@/lib/categories";
import { IMAGE_SHAPES, SHAPE_INFO, type ImageShape } from "@/lib/imageShapes";

export function BucketImagePanel({
  bucket,
  images,
}: {
  bucket: SkinBucket;
  images: Record<ImageShape, string[]>;
}) {
  const router = useRouter();
  const [busyShape, setBusyShape] = useState<ImageShape | null>(null);
  const inputRefs = useRef<Partial<Record<ImageShape, HTMLInputElement | null>>>({});

  async function upload(shape: ImageShape, files: FileList) {
    if (files.length === 0) return;
    setBusyShape(shape);
    const formData = new FormData();
    formData.append("bucket", bucket);
    formData.append("shape", shape);
    Array.from(files).forEach((f) => formData.append("files", f));
    await fetch("/api/images", { method: "POST", body: formData });
    setBusyShape(null);
    router.refresh();
  }

  async function remove(shape: ImageShape, filename: string) {
    setBusyShape(shape);
    await fetch("/api/images", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bucket, shape, filename }),
    });
    setBusyShape(null);
    router.refresh();
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {IMAGE_SHAPES.map((shape) => {
        const files = images[shape] ?? [];
        return (
          <div key={shape} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-slate-800">{SHAPE_INFO[shape].label}</p>
            <p className="text-xs text-slate-400">{SHAPE_INFO[shape].ratio}</p>
            <p className="mt-1 text-xs text-slate-500">{SHAPE_INFO[shape].usedFor}</p>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {files.map((f) => (
                <div key={f} className="group relative aspect-square overflow-hidden rounded-md bg-slate-100">
                  {/* Plain <img> is fine here — this is a small local admin thumbnail, not a page image needing next/image optimization. */}
                  <img src={`/images/${bucket}/${shape}/${f}`} alt="" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => remove(shape, f)}
                    disabled={busyShape === shape}
                    aria-label={`Remove ${f}`}
                    className="absolute inset-0 flex items-center justify-center bg-black/50 text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 disabled:opacity-60"
                  >
                    Remove
                  </button>
                </div>
              ))}
              {files.length === 0 && (
                <p className="col-span-3 text-xs italic text-slate-400">No images yet — using placeholder art.</p>
              )}
            </div>

            <input
              ref={(el) => {
                inputRefs.current[shape] = el;
              }}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files) upload(shape, e.target.files);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              onClick={() => inputRefs.current[shape]?.click()}
              disabled={busyShape === shape}
              className="mt-3 w-full rounded-lg border border-dashed border-slate-300 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-slate-400 hover:bg-slate-50 disabled:opacity-60"
            >
              {busyShape === shape ? "Uploading…" : "+ Add images"}
            </button>
          </div>
        );
      })}
    </div>
  );
}
