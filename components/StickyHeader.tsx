"use client";

import { useEffect, useState } from "react";

/**
 * Sticky site header that reacts to scroll: once the page moves past the top,
 * it lifts off the content with a shadow and condenses slightly.
 *
 * Children can respond to the same state via Tailwind's group-data variants,
 * e.g. `group-data-[scrolled=true]:h-14`, since this sets `group` and a
 * `data-scrolled` attribute on the <header> itself.
 */
export function StickyHeader({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 8));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // handle a page loaded already scrolled (refresh mid-page, or a #anchor link)
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className={`group sticky top-0 z-40 transition-shadow duration-300 ${
        scrolled ? "shadow-[0_4px_20px_rgba(0,0,0,0.10)]" : "shadow-none"
      } ${className}`}
      style={style}
    >
      {children}
    </header>
  );
}
