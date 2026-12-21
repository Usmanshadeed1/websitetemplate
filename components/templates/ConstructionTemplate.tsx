import Image from "next/image";
import { SKINS } from "@/lib/skins";
import { getCopy } from "@/lib/copy";
import { pickImages } from "@/lib/images";
import { getNamedSlotImage } from "@/lib/namedSlots";
import { SlotImage } from "../SlotImage";
import { ConstructionContactForm } from "./ConstructionContactForm";
import { ConstructionHeader } from "./construction/ConstructionHeader";
import { ServiceCollage, type CollageService } from "./construction/ServiceCollage";
import { StagesStrip, type Stage } from "./construction/StagesStrip";
import { C, telHref } from "./construction/theme";
import type { PreviewLeadData } from "@/lib/leadTypes";

// "Dusk and brass": dark slate, cool off-white and a brass accent, a wide
// architectural grotesk for headings and a text serif for body copy. One
// orchestrated moment on load (the hero photo comes up from dusk), plus
// motion that answers the visitor (collage slideshow, stage panels).

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

// Each service's collage: its own named-slot photo first, then two others.
const SERVICES: { key: string; title: string; short: string; desc: string; alt: string; others: [string, string] }[] = [
  {
    key: "kitchen-remodeling",
    title: "Kitchen remodeling",
    short: "a kitchen",
    desc: "New layouts, custom cabinetry and stone tops, with the plumbing and electrical done to code behind them.",
    alt: "Remodeled kitchen",
    others: ["bathroom-renovation", "repairs-renovations"],
  },
  {
    key: "bathroom-renovation",
    title: "Bathroom renovation",
    short: "a bathroom",
    desc: "Tile, fixtures and proper waterproofing, including the parts you never see once the walls close.",
    alt: "Renovated bathroom",
    others: ["kitchen-remodeling", "home-additions"],
  },
  {
    key: "home-additions",
    title: "Home additions",
    short: "an addition",
    desc: "Extra rooms tied into the existing house so the roofline, floors and finishes match.",
    alt: "Bright living space in a home addition",
    others: ["custom-home-builds", "kitchen-remodeling"],
  },
  {
    key: "custom-home-builds",
    title: "Custom homes",
    short: "a new home",
    desc: "Ground-up builds managed by one team, from permits and foundations to the final coat of paint.",
    alt: "Newly built home",
    others: ["roofing-exteriors", "home-additions"],
  },
  {
    key: "roofing-exteriors",
    title: "Roofing and exteriors",
    short: "roofing",
    desc: "Roofs, siding, gutters and windows that keep the weather out of everything underneath.",
    alt: "New roof",
    others: ["custom-home-builds", "repairs-renovations"],
  },
  {
    key: "repairs-renovations",
    title: "Repairs and renovations",
    short: "a repair",
    desc: "Smaller jobs, done with the same care as the big ones and finished when we said they would be.",
    alt: "Carpenter working on a renovation",
    others: ["kitchen-remodeling", "bathroom-renovation"],
  },
];

const PROCESS = [
  {
    title: "Walkthrough and written estimate",
    desc: "We visit, measure and listen, then send a fixed price and a schedule you can hold us to.",
  },
  {
    title: "The build, with weekly updates",
    desc: "One project lead from start to finish, and a short update every week on what was done and what comes next.",
  },
  {
    title: "Final walkthrough",
    desc: "We go room by room with you. Anything that isn't right gets fixed before we leave.",
  },
];

/** "Concord, NC" from "654 Woodend Dr SE, Concord, NC 28025"; null when the address doesn't say. */
function cityState(address?: string | null): string | null {
  const parts = address?.split(",").map((p) => p.trim()).filter(Boolean) ?? [];
  if (parts.length < 3) return null;
  const city = parts[parts.length - 2];
  const state = parts[parts.length - 1].split(/\s+/)[0];
  return city && state ? `${city}, ${state}` : null;
}

function Stars({ rating }: { rating: number }) {
  const full = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span aria-hidden className="tracking-[2px]" style={{ color: C.brassLight }}>
      {"★".repeat(full)}
      <span className="opacity-30">{"★".repeat(5 - full)}</span>
    </span>
  );
}

export function ConstructionTemplate({ lead }: { lead: PreviewLeadData }) {
  const skin = SKINS.construction;
  const copy = getCopy("construction", lead);
  const seed = lead.slug ?? lead.title;
  const place = cityState(lead.address);
  const area = place ?? (lead.location ? `the ${lead.location} area` : "your area");
  const category = lead.category || "General contractor";
  const ratingNum = lead.rating ? parseFloat(lead.rating) : null;
  const rating = ratingNum && !Number.isNaN(ratingNum) ? ratingNum : null;
  const reviewCount = lead.reviews ? parseInt(lead.reviews, 10) : null;
  const reviewsText = reviewCount ? `${reviewCount} ${reviewCount === 1 ? "review" : "reviews"}` : null;
  const googleUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    [lead.title, lead.address ?? lead.location].filter(Boolean).join(" ")
  )}`;

  const heroImage = pickImages("construction", "banner", seed, 1)[0] ?? null;
  const workImages = pickImages("construction", "landscape", `${seed}-work`, 4);
  const processImage = pickImages("construction", "portrait", `${seed}-process`, 1)[0] ?? null;
  const slot = (key: string) => getNamedSlotImage("construction", "services", key);
  const services: CollageService[] = SERVICES.map((s) => ({
    title: s.title,
    short: s.short,
    desc: s.desc,
    alt: s.alt,
    images: [slot(s.key), slot(s.others[0]), slot(s.others[1])],
  }));
  const stage = (key: string) => getNamedSlotImage("construction", "stages", key);
  const stages: Stage[] = [
    {
      step: "Stage 1",
      title: "Stripped back",
      desc: "The old room comes out, and we check what is behind the walls before anything new goes in.",
      img: stage("stripped-back"),
      alt: "Empty room, stripped back and ready for a new kitchen",
    },
    {
      step: "Stage 2",
      title: "Built out",
      desc: "Plumbing, wiring and cabinetry go in, with a short update from your project lead every week.",
      img: stage("built-out"),
      alt: "Project lead reviewing plans with a homeowner on site",
    },
    {
      step: "Stage 3",
      title: "Handed over",
      desc: "We walk the finished kitchen with you, and fix anything that is not right before we leave.",
      img: stage("handed-over"),
      alt: "Finished white kitchen with an island",
    },
  ];

  const wrap = "mx-auto max-w-[1240px] px-5 lg:px-12";
  const h2 = "font-wide text-[30px] font-medium leading-[1.1] lg:text-[44px]";
  const primaryBtn = "c-focus font-ui inline-block px-[30px] py-[18px] text-[15px] font-semibold transition-[filter] hover:brightness-110";

  return (
    <div className="font-text min-h-screen overflow-x-clip" style={{ backgroundColor: C.paper, color: C.basalt }}>
      <ConstructionHeader title={lead.title} phone={lead.phone ?? null} links={NAV_LINKS} />

      {/* Hero — the photo comes up from dusk, then the headline rises in */}
      <section id="top" className="relative h-[760px] overflow-hidden lg:h-[880px]" style={{ backgroundColor: C.basalt, color: C.paper }}>
        <div className="c-dusk absolute inset-0">
          {heroImage ? (
            <Image src={heroImage} alt="" fill priority sizes="100vw" className="object-cover [object-position:50%_60%]" />
          ) : (
            <SlotImage bucket="construction" shape="banner" src={null} />
          )}
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(20,24,27,0.6) 0%, rgba(20,24,27,0) 24%, rgba(20,24,27,0.35) 44%, rgba(20,24,27,0.94) 100%)",
          }}
        />
        <div className={`${wrap} absolute inset-x-0 bottom-0 pb-14 lg:pb-[72px]`}>
          <p
            className="c-rise font-ui text-[15px] font-medium"
            style={{ color: C.brassLight, animationDelay: "0.15s", textShadow: "0 1px 12px rgba(0,0,0,0.6)" }}
          >
            {category} in {area}
          </p>
          <h1
            className="c-rise font-wide mt-5 max-w-[1000px] text-[40px] font-medium leading-[1.04] tracking-[-0.01em] sm:text-[56px] lg:text-[76px] lg:leading-[1.02]"
            style={{ animationDelay: "0.3s" }}
          >
            Kitchens, additions and whole homes, built to last for decades.
          </h1>
          <div className="c-rise mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mt-10" style={{ animationDelay: "0.5s" }}>
            <a href="#contact" className={primaryBtn} style={{ backgroundColor: C.brass, color: C.basalt }}>
              Request an estimate
            </a>
            {lead.phone && (
              <a href={telHref(lead.phone)} className="c-focus font-ui py-[18px] text-[15px] font-medium hover:opacity-80" style={{ color: C.paper }}>
                Or call {lead.phone}
              </a>
            )}
            {rating && (
              <span className="font-ui flex items-center gap-3 text-sm lg:ml-auto" style={{ color: "#D4D6D3" }}>
                <Stars rating={rating} />
                {rating.toFixed(1)} on Google{reviewsText ? `, ${reviewsText}` : ""}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Intro statement + what every job gets */}
      <section className="py-20 lg:pb-[120px] lg:pt-[140px]">
        <div className={`${wrap} grid grid-cols-1 items-end gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-[72px]`}>
          <p className="text-[25px] font-light leading-[1.35] lg:text-[38px] lg:leading-[1.32]">{copy.about}</p>
          <div>
            <div className="relative mb-4 h-3.5" aria-hidden>
              <span className="c-draw absolute inset-x-0 top-[7px] h-px" style={{ backgroundColor: C.brass }} />
              <span className="absolute left-0 top-0 h-3.5 w-px" style={{ backgroundColor: C.brass }} />
              <span className="absolute right-0 top-0 h-3.5 w-px" style={{ backgroundColor: C.brass }} />
            </div>
            <ul className="font-ui text-base">
              {skin.features.map((f, i) => (
                <li key={f} className="py-4" style={{ borderBottom: i < skin.features.length - 1 ? `1px solid ${C.rule}` : "none" }}>
                  {f.replace("{location}", area)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ServiceCollage services={services} />

      {/* How a project runs */}
      <section id="process" className="scroll-mt-24 py-20 lg:py-36">
        <div className={`${wrap} grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20`}>
          <div className="relative aspect-[4/5] w-full overflow-hidden" style={{ backgroundColor: C.fog }}>
            <SlotImage bucket="construction" shape="portrait" src={processImage} alt="" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
          <div>
            <h2 className={`${h2} mb-10 lg:mb-12`}>How a project runs</h2>
            <ol>
              {PROCESS.map((step, i) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[64px_minmax(0,1fr)] py-7"
                  style={{ borderTop: `1px solid ${C.rule}`, borderBottom: i === PROCESS.length - 1 ? `1px solid ${C.rule}` : "none" }}
                >
                  <span className="font-wide pt-1.5 text-[15px]" style={{ color: C.bronze }}>
                    Step {i + 1}
                  </span>
                  <div>
                    <h3 className="font-wide text-[19px] font-medium lg:text-[22px]">{step.title}</h3>
                    <p className="mt-2.5 text-lg leading-relaxed" style={{ color: C.stone }}>
                      {step.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Recent work — magazine-style gallery */}
      <section id="work" className="scroll-mt-24 py-20 lg:py-36" style={{ backgroundColor: C.basalt, color: C.paper }}>
        <div className={wrap}>
          <div className="mb-12 grid grid-cols-1 items-end gap-6 lg:mb-14 lg:grid-cols-2 lg:gap-12">
            <h2 className={h2}>Recent work</h2>
            <p className="max-w-[460px] text-lg leading-relaxed lg:text-[19px]" style={{ color: C.mist }}>
              Kitchens, bathrooms, additions and new builds for homeowners in and around {place ?? "the area"}.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:auto-rows-[260px] lg:grid-cols-12">
            {[0, 1, 2, 3].map((i) => {
              const span = ["lg:col-span-7 lg:row-span-2", "lg:col-span-5 lg:row-span-2", "lg:col-span-4", "lg:col-span-8"][i];
              return (
                <div key={i} className={`group relative h-[280px] overflow-hidden lg:h-auto ${span}`} style={{ backgroundColor: C.line }}>
                  <SlotImage
                    bucket="construction"
                    shape="landscape"
                    src={workImages[i] ?? null}
                    alt=""
                    className="transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.6,.2,1)] group-hover:scale-105"
                    sizes="(min-width: 1024px) 60vw, 100vw"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* One kitchen, start to finish */}
      <section className="py-20 lg:py-36">
        <div className={wrap}>
          <div className="mb-12 grid grid-cols-1 items-end gap-6 lg:mb-14 lg:grid-cols-2 lg:gap-12">
            <h2 className={h2}>One kitchen, start to finish</h2>
            <p className="max-w-[460px] text-lg leading-relaxed lg:text-[19px]" style={{ color: C.stone }}>
              Every job goes through the same three stages, with one project lead from the first visit to the day we hand it back.
            </p>
          </div>
          <StagesStrip stages={stages} />
        </div>
      </section>

      {/* Google rating — only when there is one */}
      {rating && (
        <section className="py-20 lg:py-[120px]" style={{ backgroundColor: C.fog }}>
          <div className={`${wrap} grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12`}>
            <div className="flex items-baseline gap-5">
              <span className="font-wide text-[96px] font-normal leading-[0.9] tracking-[-0.03em] lg:text-[150px]">{rating.toFixed(1)}</span>
              <span className="font-ui text-base" style={{ color: C.stone }}>
                out of 5
              </span>
            </div>
            <div>
              <p className="text-[22px] font-light leading-snug lg:text-[26px]">
                Rated {rating.toFixed(1)} on Google{reviewCount ? ` by ${reviewCount} ${reviewCount === 1 ? "homeowner" : "homeowners"}` : ""}. Ask us
                for references from jobs near you.
              </p>
              <a
                href={googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${primaryBtn} mt-7`}
                style={{ backgroundColor: C.basalt, color: C.paper }}
              >
                Read the reviews on Google
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 py-20 lg:py-36" style={{ backgroundColor: C.basalt, color: C.paper }}>
        <div className={`${wrap} grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20`}>
          <div>
            <h2 className={h2}>Tell us about your project</h2>
            <p className="mt-6 max-w-[420px] text-lg leading-relaxed lg:text-[19px]" style={{ color: C.mist }}>
              Send a few details and we&apos;ll arrange a visit to measure up and give you a written estimate. There&apos;s no charge for it.
            </p>
            <div className="font-ui mt-12 text-base leading-[1.9]">
              {lead.phone && (
                <a href={telHref(lead.phone)} className="c-focus font-wide block text-[26px]" style={{ color: C.brassLight }}>
                  {lead.phone}
                </a>
              )}
              <p className="mt-3" style={{ color: C.mist }}>
                {lead.address ?? `Serving ${area}`}
              </p>
            </div>
          </div>
          <div className="flex items-start">
            <ConstructionContactForm businessName={lead.title} />
          </div>
        </div>
      </section>

      <footer className="font-ui text-sm" style={{ backgroundColor: C.basaltDeep, color: "#9EA3A6" }}>
        <div className={`${wrap} flex flex-wrap justify-between gap-3 py-8`}>
          <span>
            © {new Date().getFullYear()} {lead.title}
            {place ? `, ${place}` : ""}
          </span>
          <span>{category}</span>
        </div>
      </footer>

      {/* Phone: call / estimate bar pinned to the bottom of the screen */}
      <div className="font-ui sticky bottom-0 z-30 grid grid-cols-2 text-[15px] font-semibold lg:hidden">
        {lead.phone ? (
          <a href={telHref(lead.phone)} className="py-[18px] text-center" style={{ backgroundColor: C.basalt, color: C.paper }}>
            Call now
          </a>
        ) : (
          <a href="#services" className="py-[18px] text-center" style={{ backgroundColor: C.basalt, color: C.paper }}>
            Our services
          </a>
        )}
        <a href="#contact" className="py-[18px] text-center" style={{ backgroundColor: C.brass, color: C.basalt }}>
          Get an estimate
        </a>
      </div>
    </div>
  );
}
