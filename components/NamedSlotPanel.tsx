"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { SkinBucket } from "@/lib/categories";
import type { NamedSlot } from "@/lib/namedSlotGroups";

export function NamedSlotPanel({
  bucket,
  group,
  groupLabel,
  slots,
  images,
}: {
  bucket: SkinBucket;
  group: string;
  groupLabel: string;
  slots: NamedSlot[];
  images: Record<string, string | null>;
}) {
  const router = useRouter();
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  async function upload(slotKey: string, file: File) {
    setBusyKey(slotKey);
    const formData = new FormData();
    formData.append("bucket", bucket);
    formData.append("group", group);
    formData.append("slotKey", slotKey);
    formData.append("file", file);
    await fetch("/api/named-slot-image", { method: "POST", body: formData });
    setBusyKey(null);
    router.refresh();
  }

  async function remove(slotKey: string) {
    setBusyKey(slotKey);
    await fetch("/api/named-slot-image", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bucket, group, slotKey }),
    });
    setBusyKey(null);
    router.refresh();
  }

  return (
    <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-5">
      <p className="text-sm font-semibold text-slate-800">{groupLabel}</p>
      <p className="mt-0.5 text-xs text-slate-500">
        Each box below is a specific card on the live page — upload directly onto the one you want, no guessing.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {slots.map((slot) => {
          const src = images[slot.key];
          const busy = busyKey === slot.key;
          return (
            <div key={slot.key} className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="truncate text-xs font-semibold text-slate-700">{slot.label}</p>
              <div className="relative mt-2 aspect-[4/3] w-full overflow-hidden rounded-md bg-slate-100">
                {src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={src} alt="" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-center text-[11px] italic text-slate-400">
                    No photo yet
                  </div>
                )}
              </div>

              <input
                ref={(el) => {
                  inputRefs.current[slot.key] = el;
                }}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) upload(slot.key, file);
                  e.target.value = "";
                }}
              />

              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => inputRefs.current[slot.key]?.click()}
                  disabled={busy}
                  className="flex-1 rounded-md border border-slate-300 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60"
                >
                  {busy ? "…" : src ? "Replace" : "Upload"}
                </button>
                {src && (
                  <button
                    type="button"
                    onClick={() => remove(slot.key)}
                    disabled={busy}
                    className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
