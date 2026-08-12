"use client";

import { useState } from "react";

export function MobileNav({
  links,
  phone,
  accent,
  ink,
}: {
  links: { href: string; label: string }[];
  phone?: string | null;
  accent: string;
  ink: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="sm:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="relative flex h-9 w-9 flex-col items-center justify-center gap-1.5"
      >
        <span
          className="block h-0.5 w-6 rounded-full transition-transform"
          style={{ backgroundColor: ink, transform: open ? "translateY(4px) rotate(45deg)" : "none" }}
        />
        <span
          className="block h-0.5 w-6 rounded-full transition-opacity"
          style={{ backgroundColor: ink, opacity: open ? 0 : 1 }}
        />
        <span
          className="block h-0.5 w-6 rounded-full transition-transform"
          style={{ backgroundColor: ink, transform: open ? "translateY(-4px) rotate(-45deg)" : "none" }}
        />
      </button>

      {open && (
        <div
          className="fixed inset-x-0 top-[57px] z-30 border-t px-6 py-6 shadow-lg"
          style={{ backgroundColor: "var(--surface)", borderColor: "color-mix(in srgb, var(--ink) 10%, transparent)" }}
        >
          <nav className="flex flex-col gap-4 text-base font-medium">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ color: ink }}>
                {l.label}
              </a>
            ))}
          </nav>
          {phone && (
            <a
              href={`tel:${phone.replace(/[^\d+]/g, "")}`}
              className="mt-6 block rounded-full px-5 py-3 text-center text-sm font-semibold"
              style={{ backgroundColor: accent, color: "#fff" }}
            >
              Call {phone}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
