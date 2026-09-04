"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Slow-zooming, crossfading photo backdrop for hero sections.
 *
 * Image URLs are resolved server-side and passed in, so this stays free of
 * any filesystem imports. With one image it simply renders a single still
 * (still zooming); with several it cycles through them.
 *
 * Motion is skipped entirely for anyone with prefers-reduced-motion set —
 * they get the first photo, static and fully visible.
 */
export function KenBurnsBackground({
  images,
  intervalMs = 6500,
  fallback,
}: {
  images: string[];
  intervalMs?: number;
  /** Rendered instead of photos when none have been uploaded for this business yet. */
  fallback?: React.ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [motionOk, setMotionOk] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMotionOk(!reduced);
    if (reduced || images.length < 2) return;

    const id = setInterval(() => setIndex((i) => (i + 1) % images.length), intervalMs);
    return () => clearInterval(id);
  }, [images.length, intervalMs]);

  if (images.length === 0) {
    return <>{fallback ?? null}</>;
  }

  return (
    <div className="absolute inset-0 overflow-hidden">
      {images.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-[1600ms] ease-in-out"
          style={{ opacity: i === index ? 1 : 0 }}
          aria-hidden={i !== index}
        >
          {/* keyed on index so the zoom restarts each time a photo comes back around */}
          <div key={`${src}-${index === i}`} className={`h-full w-full ${motionOk ? "animate-kenburns" : ""}`}>
            <Image
              src={src}
              alt=""
              fill
              priority={i === 0}
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
