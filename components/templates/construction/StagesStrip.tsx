"use client";

import Image from "next/image";
import { useState } from "react";
import { C } from "./theme";

export type Stage = { step: string; title: string; desc: string; img: string | null; alt: string };

// "One kitchen, start to finish": three photo panels. The one you point at
// widens, comes into full colour and shows its text; on phones they stack
// and all show at once.
export function StagesStrip({ stages }: { stages: Stage[] }) {
  const [active, setActive] = useState(stages.length - 1);

  return (
    <div className="c-still flex flex-col gap-3 lg:h-[580px] lg:flex-row">
      {stages.map((s, i) => {
        const on = i === active;
        return (
          <button
            key={s.title}
            type="button"
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            aria-pressed={on}
            // Grow ratio only applies on desktop (row layout); stacked on phones each panel is a fixed 320px.
            className="c-focus group relative h-[320px] min-w-0 shrink-0 overflow-hidden text-left lg:h-auto lg:shrink lg:[flex:var(--grow)_1_0]"
            style={
              {
                "--grow": on ? 2.6 : 1,
                backgroundColor: C.basalt,
                transition: "flex-grow .9s cubic-bezier(.2,.6,.2,1)",
              } as React.CSSProperties
            }
          >
            {s.img && (
              <Image
                src={s.img}
                alt={s.alt}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className={`object-cover transition-[filter,transform] duration-[1800ms] ease-[cubic-bezier(.2,.6,.2,1)] ${
                  on ? "lg:scale-100 lg:saturate-100" : "lg:scale-[1.08] lg:brightness-[0.7] lg:saturate-[0.2]"
                }`}
              />
            )}
            <span
              className="absolute inset-x-0 bottom-0 h-[85%] lg:h-[65%]"
              style={{ background: "linear-gradient(0deg, rgba(20,24,27,0.92), rgba(20,24,27,0))" }}
            />
            <span
              className="absolute left-0 top-0 h-[3px] transition-[width] duration-[900ms] ease-[cubic-bezier(.2,.6,.2,1)]"
              style={{ backgroundColor: C.brass, width: on ? "100%" : "0%" }}
            />
            <span className="absolute inset-x-7 bottom-7" style={{ color: C.paper }}>
              <span className="font-ui block text-sm font-semibold" style={{ color: C.brassLight }}>
                {s.step}
              </span>
              <span className="font-wide mt-2.5 block whitespace-nowrap text-[22px] font-medium leading-tight lg:text-[26px]">
                {s.title}
              </span>
              <span
                className={`font-text mt-3 block max-w-[440px] text-[17px] leading-normal transition-[opacity,transform] delay-200 duration-500 lg:text-lg ${
                  on ? "lg:translate-y-0 lg:opacity-100" : "lg:translate-y-3.5 lg:opacity-0"
                }`}
                style={{ color: "#D4D6D3" }}
              >
                {s.desc}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
