"use client";

import { useEffect, useState } from "react";

/**
 * Hamburger menu + dropdown. Visibility is controlled by the parent (each
 * template decides at which breakpoint its desktop nav takes over), so this
 * component deliberately sets no breakpoint classes of its own.
 *
 * The dropdown is positioned with `top-full` against the sticky <header>
 * rather than a hardcoded pixel offset, so it always sits flush below the
 * header — including while the header condenses on scroll.
 */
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

  // Close on Escape, and don't leave the menu hanging open if the viewport
  // grows to a width where the desktop nav takes over.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="relative flex h-9 w-9 flex-col items-center justify-center gap-1.5"
      >
        <span
          className="block h-0.5 w-6 rounded-full transition-transform duration-200"
          style={{ backgroundColor: ink, transform: open ? "translateY(4px) rotate(45deg)" : "none" }}
        />
        <span
          className="block h-0.5 w-6 rounded-full transition-opacity duration-200"
          style={{ backgroundColor: ink, opacity: open ? 0 : 1 }}
        />
        <span
          className="block h-0.5 w-6 rounded-full transition-transform duration-200"
          style={{ backgroundColor: ink, transform: open ? "translateY(-4px) rotate(-45deg)" : "none" }}
        />
      </button>

      {open && (
        <div
          className="absolute inset-x-0 top-full border-t px-6 py-6 shadow-lg"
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
              onClick={() => setOpen(false)}
              className="mt-6 block rounded-full px-5 py-3 text-center text-sm font-semibold"
              style={{ backgroundColor: accent, color: "#fff" }}
            >
              Call {phone}
            </a>
          )}
        </div>
      )}
    </>
  );
}
