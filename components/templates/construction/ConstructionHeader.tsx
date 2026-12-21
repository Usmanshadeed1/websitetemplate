"use client";

import { useEffect, useState } from "react";
import { C, telHref } from "./theme";

type NavLink = { href: string; label: string };

// Sticky header: see-through over the hero photo, then a dark frosted bar
// with a brass hairline once the page is scrolled. Overlaps the hero via a
// negative bottom margin equal to its own height (104px).
export function ConstructionHeader({ title, phone, links }: { title: string; phone: string | null; links: NavLink[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <header
      className="sticky top-0 z-40 -mb-[104px] transition-[background-color,box-shadow] duration-500"
      style={{
        color: C.paper,
        backgroundColor: solid ? "rgba(31,36,40,0.92)" : "rgba(31,36,40,0)",
        boxShadow: solid ? "0 1px 0 rgba(184,147,90,0.35)" : "none",
        backdropFilter: solid ? "blur(14px)" : "none",
        WebkitBackdropFilter: solid ? "blur(14px)" : "none",
      }}
    >
      <div className="mx-auto flex h-[104px] max-w-[1240px] items-center justify-between gap-6 px-5 lg:px-12">
        <a href="#top" className="c-focus flex min-w-0 items-center gap-3.5" style={{ color: C.paper }}>
          <span
            className="font-wide grid h-10 w-10 shrink-0 place-items-center text-[15px] font-semibold"
            style={{ border: `1.5px solid ${C.brass}`, color: C.brassLight }}
            aria-hidden
          >
            {title.trim().charAt(0).toUpperCase()}
          </span>
          <span className="font-wide truncate text-[15px] font-semibold tracking-[0.02em]">{title}</span>
        </a>

        <nav className="font-ui hidden items-center gap-9 text-sm lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="c-focus transition-opacity hover:opacity-70" style={{ color: C.paper }}>
              {l.label}
            </a>
          ))}
        </nav>

        {phone && (
          <a
            href={telHref(phone)}
            className="c-focus font-ui hidden shrink-0 px-5 py-3 text-sm font-semibold transition-colors hover:bg-white/10 lg:inline-block"
            style={{ color: C.paper, border: "1px solid rgba(246,246,243,0.45)" }}
          >
            {phone}
          </a>
        )}

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="c-focus grid h-12 w-12 shrink-0 place-items-center lg:hidden"
          style={{ border: "1px solid rgba(246,246,243,0.45)", color: C.paper }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            {menuOpen ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M2 6h16M2 14h16" />}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="font-ui px-5 pb-6 text-xl lg:hidden" style={{ backgroundColor: C.basalt }}>
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3.5"
              style={{ color: C.paper, borderBottom: i < links.length - 1 ? `1px solid ${C.line}` : "none" }}
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
