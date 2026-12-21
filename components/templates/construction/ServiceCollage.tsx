"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { C } from "./theme";

export type CollageService = {
  title: string;
  short: string; // "a kitchen" — used in "Ask about a kitchen"
  desc: string;
  images: [string | null, string | null, string | null]; // large, top-right, bottom
  alt: string;
};

const DURATION = 5500;
const EASE = "cubic-bezier(.7,0,.2,1)";
// Each layer wipes in from a different side, staggered.
const HIDDEN_CLIP = ["inset(100% 0 0 0)", "inset(0 100% 0 0)", "inset(0 0 100% 0)"];
const LAYERS = [
  { box: "left-0 top-0 w-[64%] h-[76%]", sizes: "(min-width: 1024px) 45vw, 64vw", delay: 0 },
  { box: "right-0 top-[9%] w-[42%] h-[46%]", sizes: "(min-width: 1024px) 30vw, 42vw", delay: 0.18 },
  { box: "left-[34%] bottom-0 w-[46%] h-[42%]", sizes: "(min-width: 1024px) 32vw, 46vw", delay: 0.36 },
];

// "What we build": an auto-advancing collage. Three photos per service wipe in
// one after another; the old set fades out underneath. Pauses on hover/focus,
// only runs while on screen, and never autoplays with reduced motion on.
export function ServiceCollage({ services }: { services: CollageService[] }) {
  const n = services.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [cycle, setCycle] = useState(0); // bumps to restart the timer after a manual pick
  // Nothing shows until the section first scrolls into view, so the first
  // collage wipes in in front of the visitor instead of sitting there already.
  const [entered, setEntered] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduce(mq.matches);
      if (mq.matches) setEntered(true);
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setEntered(true);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = entered && visible && !paused && !reduce;

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setActive((a) => (a + 1) % n), DURATION);
    return () => clearInterval(t);
  }, [playing, n, cycle]);

  const go = useCallback(
    (i: number) => {
      setActive(((i % n) + n) % n);
      setCycle((c) => c + 1);
    },
    [n]
  );

  return (
    <section
      ref={rootRef}
      id="services"
      className="c-still scroll-mt-24 overflow-hidden py-20 lg:py-36"
      style={{ backgroundColor: C.basalt, color: C.paper }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1240px] px-5 lg:px-12">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-16">
          <h2 className="font-wide text-[30px] font-medium leading-[1.1] lg:text-[44px]">What we build</h2>
          <div className="font-ui flex items-center gap-5 text-sm" style={{ color: C.mist }}>
            <span aria-live="polite">
              {active + 1} of {n}
            </span>
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Previous service"
              className="c-focus grid h-[52px] w-[52px] place-items-center transition-colors hover:bg-white/5"
              style={{ border: "1px solid #4A5157", color: C.paper }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M11 3L5 9l6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Next service"
              className="c-focus grid h-[52px] w-[52px] place-items-center transition-[filter] hover:brightness-110"
              style={{ backgroundColor: C.brass, color: C.basalt }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M7 3l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-[72px]">
          {/* Collage — first on phones */}
          <div className="relative order-first h-[380px] lg:order-last lg:h-[640px]">
            {services.map((s, i) => {
              const on = entered && i === active;
              return (
                <div key={s.title} className="pointer-events-none absolute inset-0" style={{ zIndex: on ? 3 : 1 }} aria-hidden={!on}>
                  {LAYERS.map((layer, li) => {
                    const src = s.images[li];
                    return (
                      <div
                        key={li}
                        className={`absolute overflow-hidden ${layer.box}`}
                        style={{
                          border: `8px solid ${C.basalt}`,
                          backgroundColor: C.line,
                          clipPath: on ? "inset(0 0 0 0)" : HIDDEN_CLIP[li],
                          opacity: on ? 1 : 0,
                          transition: on
                            ? `clip-path 1.25s ${layer.delay}s ${EASE}, opacity 0s`
                            : "opacity .6s ease, clip-path 0s .7s",
                        }}
                      >
                        {src && (
                          <Image
                            src={src}
                            alt={li === 0 ? s.alt : ""}
                            fill
                            sizes={layer.sizes}
                            className="object-cover"
                            style={{
                              transform: `scale(${on ? 1 : 1.14})`,
                              transition: `transform 2.4s cubic-bezier(.2,.6,.2,1) ${li * 0.15}s`,
                            }}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
            {/* Architect's dimension mark */}
            <div className="absolute bottom-[6%] right-0 z-10 h-3.5 w-[18%]" aria-hidden>
              <span className="absolute inset-x-0 top-[7px] h-px" style={{ backgroundColor: C.brass }} />
              <span className="absolute left-0 top-0 h-3.5 w-px" style={{ backgroundColor: C.brass }} />
              <span className="absolute right-0 top-0 h-3.5 w-px" style={{ backgroundColor: C.brass }} />
            </div>
          </div>

          {/* Text + service list */}
          <div>
            <div className="grid">
              {services.map((s, i) => {
                const on = entered && i === active;
                return (
                  <div
                    key={s.title}
                    aria-hidden={!on}
                    className="[grid-area:1/1]"
                    style={{
                      opacity: on ? 1 : 0,
                      pointerEvents: on ? "auto" : "none",
                      transform: `translateY(${on ? 0 : 24}px)`,
                      transition: on
                        ? "opacity .7s .35s ease, transform .9s .35s cubic-bezier(.2,.6,.2,1)"
                        : "opacity .3s ease, transform .3s ease",
                    }}
                  >
                    <h3 className="font-wide text-[28px] font-medium leading-[1.08] lg:text-[40px]">{s.title}</h3>
                    <p className="font-text mt-5 text-lg leading-relaxed lg:text-[19px]" style={{ color: C.mist }}>
                      {s.desc}
                    </p>
                    <a
                      href="#contact"
                      tabIndex={on ? 0 : -1}
                      className="c-focus font-ui mt-7 inline-block pb-1.5 text-[15px] font-semibold"
                      style={{ color: C.brassLight, borderBottom: `1px solid ${C.brass}` }}
                    >
                      Ask about {s.short}
                    </a>
                  </div>
                );
              })}
            </div>

            {/* Desktop: named tabs with a filling progress line. Phone: six progress bars. */}
            <div role="tablist" aria-label="Services" className="mt-9 grid grid-cols-6 gap-1.5 lg:mt-14 lg:grid-cols-1 lg:gap-1">
              {services.map((s, i) => {
                const on = i === active;
                return (
                  <button
                    key={s.title}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-label={s.title}
                    onClick={() => go(i)}
                    className="c-focus font-ui flex min-h-11 flex-col justify-center py-2.5 text-left text-[15px] transition-colors duration-300"
                    style={{ color: on ? C.paper : "#8B9196" }}
                  >
                    <span className="hidden lg:block">{s.title}</span>
                    <span className="relative mt-2.5 block h-px overflow-hidden" style={{ backgroundColor: C.line }}>
                      <span
                        key={on ? `${i}-${cycle}-${playing}` : i}
                        className="absolute inset-y-0 left-0"
                        style={{
                          backgroundColor: C.brass,
                          width: on ? "100%" : "0%",
                          // Remounted (via key) on every slide, so the fill restarts from zero.
                          animation: on && playing ? `c-progress ${DURATION}ms linear both` : "none",
                        }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
