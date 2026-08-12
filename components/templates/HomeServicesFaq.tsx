"use client";

import { useState } from "react";
import { ChevronDownIcon } from "../icons";

export function HomeServicesFaq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y" style={{ borderColor: "color-mix(in srgb, var(--ink) 12%, transparent)" }}>
      {items.map((item, idx) => {
        const isOpen = open === idx;
        return (
          <div key={item.q} className="border-t first:border-t-0" style={{ borderColor: "color-mix(in srgb, var(--ink) 12%, transparent)" }}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold sm:text-base"
              style={{ color: "var(--ink)" }}
              aria-expanded={isOpen}
            >
              {idx + 1}. {item.q}
              <ChevronDownIcon className={`h-5 w-5 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>
            {isOpen && (
              <p className="pb-4 pr-8 text-sm" style={{ color: "var(--muted)" }}>
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
