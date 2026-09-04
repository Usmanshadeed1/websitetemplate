import { SKINS } from "@/lib/skins";
import { getCopy } from "@/lib/copy";
import { pickImages } from "@/lib/images";
import { getNamedSlotImage } from "@/lib/namedSlots";
import { Reveal, RevealItem } from "../ScrollFx";
import { ConstructionContactForm } from "./ConstructionContactForm";
import { MobileNav } from "../MobileNav";
import { StickyHeader } from "../StickyHeader";
import { KenBurnsBackground } from "../KenBurnsBackground";
import { SlotImage } from "../SlotImage";
import { PhoneIcon, PinIcon, FacebookIcon, InstagramIcon, HomeIcon, TargetIcon, HeartIcon } from "../icons";
import type { PreviewLeadData } from "@/lib/leadTypes";

function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function Stars({ rating, size = "text-base" }: { rating: number; size?: string }) {
  const full = Math.round(rating);
  return (
    <span aria-hidden className={`tracking-tight ${size}`}>
      {"★".repeat(Math.min(5, full))}
      <span className="opacity-30">{"★".repeat(Math.max(0, 5 - full))}</span>
    </span>
  );
}

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#specialties", label: "Expertise" },
  { href: "#work", label: "Our Work" },
  { href: "#services", label: "Our Standards" },
  { href: "#contact", label: "Contact" },
];

const PROCESS_STEPS = [
  {
    title: "Book a Free Estimate",
    desc: "Call, text, or send the form — we'll walk the project with you and give you a real number, not a guess.",
  },
  {
    title: "We Get to Work",
    desc: "Licensed crews, a clear timeline, and updates as we go — no disappearing for three weeks mid-project.",
  },
  {
    title: "Final Walkthrough",
    desc: "We walk it with you before we call it done. If something's off, we fix it before we leave.",
  },
];

const EXPERTISE = [
  {
    slotKey: "custom-home-builds",
    title: "Custom Home Builds",
    desc: "From concept to keys — we manage the whole build, so you get the home you actually planned for.",
  },
  {
    slotKey: "kitchen-remodeling",
    title: "Kitchen Remodeling",
    desc: "Custom cabinetry, better layouts, and finishes that hold up to daily use for years.",
  },
  {
    slotKey: "bathroom-renovation",
    title: "Bathroom Renovation",
    desc: "Tile, fixtures, and waterproofing done properly — the parts you can see and the parts you can't.",
  },
  {
    slotKey: "home-additions",
    title: "Home Additions",
    desc: "Add the room you need without leaving the home you love, tied in so it never looks bolted on.",
  },
  {
    slotKey: "roofing-exteriors",
    title: "Roofing & Exteriors",
    desc: "Weather-ready roofing, siding, and exterior work that protects everything underneath it.",
  },
  {
    slotKey: "repairs-renovations",
    title: "Repairs & Renovations",
    desc: "Smaller jobs handled with the same care as the big ones — and actually finished on schedule.",
  },
];

export function ConstructionTemplate({ lead }: { lead: PreviewLeadData }) {
  const skin = SKINS.construction;
  const copy = getCopy("construction", lead);
  const ratingNum = lead.rating ? parseFloat(lead.rating) : null;
  const borderSoft = "color-mix(in srgb, var(--ink) 10%, transparent)";
  const container = "mx-auto max-w-6xl px-6";
  const projectLabels = ["New Construction", "Kitchen Remodel", "Home Renovation"];
  const workImages = pickImages("construction", "landscape", lead.slug ?? lead.title, 3);
  // Up to 3 banner photos for the hero to crossfade between (resolved here on
  // the server; the client component only ever receives plain URLs).
  const heroImages = pickImages("construction", "banner", lead.slug ?? lead.title, 3);
  // Distinct seed so the process band shows different photos than the hero.
  const processImages = pickImages("construction", "banner", `${lead.slug ?? lead.title}-process`, 3);

  // Marquee items — mix of real business data and honest, non-specific
  // claims. No invented numbers ("350+ happy clients") since we don't
  // actually have that data for any given business.
  const marqueeItems = [
    "Licensed & Insured",
    ratingNum ? `${lead.rating}★ Rated on Google` : "Locally Trusted",
    "Free Estimates",
    lead.category || "General Contractor",
    `Serving ${lead.location ?? "the area"}`,
    "On-Time & On-Budget",
    ratingNum && lead.reviews ? `${lead.reviews}+ Google Reviews` : "Quality Craftsmanship",
    "No Subcontracting Games",
  ];

  return (
    <div
      className="min-h-screen overflow-x-clip"
      style={
        {
          "--ink": skin.ink,
          "--bg": skin.bg,
          "--surface": skin.surface,
          "--accent": skin.accent,
          "--accent-deep": skin.accentDeep,
          "--muted": skin.muted,
          backgroundColor: skin.bg,
          color: skin.ink,
          fontFamily: "var(--font-body)",
        } as React.CSSProperties
      }
    >
      {/* Top bar */}
      <div className="hidden sm:block" style={{ backgroundColor: "var(--ink)" }}>
        <div className={`${container} flex items-center justify-between gap-4 py-2 text-xs font-medium text-white/85`}>
          <span className="truncate">
            {lead.category || "Construction & renovations"} · Serving {lead.location ?? "your area"}
          </span>
          {lead.phone && (
            <a href={telHref(lead.phone)} className="shrink-0 font-bold" style={{ color: "var(--accent)" }}>
              {lead.phone}
            </a>
          )}
        </div>
      </div>

      {/* Header — sticky, condenses and lifts off the page once scrolled */}
      <StickyHeader
        className="border-b backdrop-blur"
        style={{ borderColor: borderSoft, backgroundColor: "color-mix(in srgb, var(--surface) 92%, transparent)" }}
      >
        <div
          className={`${container} flex h-[68px] items-center justify-between gap-4 transition-[height] duration-300 group-data-[scrolled=true]:h-[56px]`}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-sm font-bold transition-all duration-300 group-data-[scrolled=true]:h-8 group-data-[scrolled=true]:w-8"
              style={{ backgroundColor: "var(--ink)", color: "var(--accent)" }}
              aria-hidden
            >
              {lead.title.trim().charAt(0).toUpperCase()}
            </span>
            <span className="truncate text-sm font-bold uppercase tracking-wide sm:text-base" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
              {lead.title}
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-xs font-bold uppercase tracking-wide lg:flex" style={{ color: "var(--ink)" }}>
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="transition-opacity hover:opacity-60" style={{ color: "var(--ink)" }}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden rounded-md px-4 py-2.5 text-xs font-bold uppercase tracking-wide shadow-sm transition-transform hover:scale-105 sm:inline-block"
              style={{ backgroundColor: "var(--accent)", color: "var(--ink)" }}
            >
              Book a Consultation
            </a>
            <div className="lg:hidden">
              <MobileNav links={NAV_LINKS} phone={lead.phone} accent={skin.accent} ink={skin.ink} />
            </div>
          </div>
        </div>
      </StickyHeader>
      {/* Hero — split composition: solid navy panel with the copy, clean
          unobstructed photograph beside it. No scrim over the image, so the
          photo stays sharp and the type keeps full contrast. */}
      <section className="relative" style={{ backgroundColor: "var(--ink)" }}>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Photo — first on mobile so the page opens on an image. A soft
              bottom feather blends it into the navy panel below instead of a
              hard cut; desktop's clean vertical seam is untouched. */}
          <div className="animate-fade-in relative order-last aspect-[4/3] w-full overflow-hidden sm:aspect-[2/1] lg:aspect-auto lg:min-h-[660px]">
            <KenBurnsBackground
              images={heroImages}
              fallback={
                <div className="absolute inset-0">
                  <SlotImage bucket="construction" shape="banner" seed={lead.slug ?? lead.title} priority sizes="(min-width: 1024px) 50vw, 100vw" />
                </div>
              }
            />
            {/* Feathers the seam where the photo meets the navy panel above
                it on mobile/tablet — top edge now, since the photo sits below
                the copy in that layout. Desktop's clean vertical cut is
                untouched (lg:hidden). */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-24 lg:hidden"
              style={{ background: "linear-gradient(180deg, var(--ink) 0%, rgba(11,31,77,0.5) 50%, transparent 100%)" }}
              aria-hidden
            />
          </div>

          {/* Copy panel — padded so its left edge lines up with the page container */}
          <div className="flex items-center px-6 py-16 sm:py-20 lg:py-24 lg:pl-[max(1.5rem,calc((100vw-72rem)/2))] lg:pr-14">
            <div className="w-full max-w-xl">
              <span
                className="animate-fade-up inline-flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.24em]"
                style={{ color: "var(--accent)", animationDelay: "80ms" }}
              >
                <span className="h-px w-10" style={{ backgroundColor: "var(--accent)" }} aria-hidden />
                {lead.category || "Construction & Renovations"} — {lead.location ?? "Local"}
              </span>

              <h1
                className="animate-fade-up mt-6 text-[2.6rem] font-bold leading-[1.0] tracking-[-0.02em] text-white sm:text-[3.4rem] lg:text-[4rem]"
                style={{ fontFamily: "var(--font-grotesk)", animationDelay: "180ms" }}
              >
                <span className="block">Construction work that</span>
                <span className="block" style={{ color: "var(--accent)" }}>
                  gets finished right.
                </span>
              </h1>

              <p
                className="animate-fade-up mt-6 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg"
                style={{ animationDelay: "300ms" }}
              >
                {copy.subhead}
              </p>

              <div className="animate-fade-up mt-9 flex flex-wrap items-center gap-3.5" style={{ animationDelay: "420ms" }}>
                <a
                  href="#contact"
                  className="rounded-lg px-7 py-3.5 text-sm font-bold uppercase tracking-wide shadow-lg transition-all duration-300 hover:shadow-xl hover:brightness-105"
                  style={{ backgroundColor: "var(--accent)", color: "var(--ink)", fontFamily: "var(--font-grotesk)" }}
                >
                  Book a Consultation
                </a>
                {lead.phone && (
                  <a
                    href={telHref(lead.phone)}
                    className="rounded-lg border border-white/30 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-all duration-300 hover:border-white/70 hover:bg-white/10"
                    style={{ fontFamily: "var(--font-grotesk)" }}
                  >
                    Call {lead.phone}
                  </a>
                )}
              </div>

              {ratingNum && (
                <div className="animate-fade-up mt-8 flex items-center gap-2.5 text-sm" style={{ animationDelay: "520ms" }}>
                  <span style={{ color: "var(--accent)" }}>
                    <Stars rating={ratingNum} />
                  </span>
                  <span className="font-bold text-white">{lead.rating}</span>
                  {lead.reviews && <span className="text-white/50">· {lead.reviews} Google reviews</span>}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Trust marquee — infinite scroll strip, right below the hero */}
      <div className="overflow-hidden border-b" style={{ backgroundColor: "var(--accent)", borderColor: "var(--accent-deep)" }}>
        <div className="flex w-max animate-marquee items-center py-3.5">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span
              key={idx}
              className="flex shrink-0 items-center gap-8 whitespace-nowrap px-4 text-sm font-bold uppercase tracking-wide sm:text-base"
              style={{ color: "var(--ink)" }}
            >
              {item}
              <span aria-hidden className="text-xs opacity-60">
                &#10022;
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Why Choose Us — bold navy icon cards, business name in the headline */}
      <section className="border-y" style={{ borderColor: borderSoft, backgroundColor: "var(--surface)" }}>
        <div className={`${container} py-16 sm:py-20`}>
          <div className="max-w-2xl">
            <span
              className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{ color: "var(--accent-deep)" }}
            >
              <span className="h-px w-8" style={{ backgroundColor: "var(--accent-deep)" }} aria-hidden />
              Why Choose Us
            </span>
            <h2
              className="mt-4 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl"
              style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}
            >
              {lead.title}, done the right way
            </h2>
            <p className="mt-3 text-base leading-relaxed" style={{ color: "var(--muted)" }}>
              {ratingNum
                ? `Rated ${lead.rating}★ by homeowners in ${lead.location ?? "the area"} — here's what that's built on.`
                : `Here's what homeowners in ${lead.location ?? "the area"} can expect, every project.`}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { icon: HomeIcon, label: "Who We Are", body: copy.about },
              { icon: TargetIcon, label: "Our Approach", body: copy.subhead },
            ].map((item, idx) => (
              <RevealItem key={item.label} index={idx}>
                <div
                  className="group relative h-full overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5"
                  style={{ backgroundColor: "var(--ink)", boxShadow: "0 8px 24px -12px rgba(11,31,77,0.45)" }}
                >
                  <span
                    className="absolute right-6 top-6 text-4xl font-bold opacity-[0.18]"
                    style={{ fontFamily: "var(--font-grotesk)", color: "#fff" }}
                    aria-hidden
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  <span
                    className="relative flex h-14 w-14 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: "rgba(255,255,255,0.12)", color: "#fff" }}
                    aria-hidden
                  >
                    <item.icon className="h-7 w-7" />
                  </span>

                  <p className="relative mt-6 text-sm font-bold uppercase tracking-wide" style={{ color: "var(--accent)" }}>
                    {item.label}
                  </p>
                  <p className="relative mt-2.5 text-base leading-relaxed text-white/85">
                    {item.body}
                  </p>

                  <span
                    className="absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 ease-out group-hover:w-full"
                    style={{ backgroundColor: "var(--accent)" }}
                    aria-hidden
                  />
                </div>
              </RevealItem>
            ))}

            <RevealItem index={2}>
              <div
                className="group relative h-full overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5"
                style={{ backgroundColor: "var(--ink)", boxShadow: "0 8px 24px -12px rgba(11,31,77,0.45)" }}
              >
                <span
                  className="absolute right-6 top-6 text-4xl font-bold opacity-[0.18]"
                  style={{ fontFamily: "var(--font-grotesk)", color: "#fff" }}
                  aria-hidden
                >
                  03
                </span>

                <span
                  className="relative flex h-14 w-14 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundColor: "rgba(255,255,255,0.12)", color: "#fff" }}
                  aria-hidden
                >
                  <HeartIcon className="h-7 w-7" />
                </span>

                <p className="relative mt-6 text-sm font-bold uppercase tracking-wide" style={{ color: "var(--accent)" }}>
                  Core Values
                </p>
                <div className="relative mt-3 flex flex-wrap gap-2">
                  {["Honesty", "Craftsmanship", "Punctuality", "Fair pricing"].map((value) => (
                    <span
                      key={value}
                      className="rounded-full border px-3 py-1 text-sm font-medium text-white"
                      style={{ borderColor: "rgba(255,255,255,0.25)", backgroundColor: "rgba(255,255,255,0.06)" }}
                    >
                      {value}
                    </span>
                  ))}
                </div>

                <span
                  className="absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 ease-out group-hover:w-full"
                  style={{ backgroundColor: "var(--accent)" }}
                  aria-hidden
                />
              </div>
            </RevealItem>
          </div>
        </div>
      </section>
      {/* Our Expertise — 6 service cards, photo on top, 3 across on desktop */}
      <Reveal>
        <section id="specialties" className="scroll-mt-20 border-y" style={{ borderColor: borderSoft, backgroundColor: "var(--bg)" }}>
          <div className={`${container} py-16 sm:py-24`}>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <h2
                  className="text-3xl font-semibold tracking-tight sm:text-4xl"
                  style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}
                >
                  Our Expertise
                </h2>
                <p className="mt-4 text-base leading-relaxed" style={{ color: "var(--muted)" }}>
                  A full range of {(lead.category || "construction").toLowerCase()} services for homeowners in{" "}
                  {lead.location ?? "the area"} — handled by our own crews, start to finish.
                </p>
              </div>
              <a
                href="#contact"
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-lg px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-sm transition-all duration-300 hover:shadow-md"
                style={{ backgroundColor: "var(--ink)", color: "#fff" }}
              >
                Get a Free Estimate
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  &rarr;
                </span>
              </a>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {EXPERTISE.map((service, idx) => (
                <RevealItem key={service.title} index={idx} className="h-full">
                  <a
                    href="#contact"
                    className="group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-1.5"
                    style={{
                      backgroundColor: "var(--surface)",
                      boxShadow: "0 1px 2px rgba(11,31,77,0.06), 0 8px 24px -12px rgba(11,31,77,0.14)",
                    }}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <SlotImage
                        bucket="construction"
                        shape="landscape"
                        src={getNamedSlotImage("construction", "services", service.slotKey)}
                        className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      />
                      {/* gold sweep that wipes across the photo on hover */}
                      <div
                        className="pointer-events-none absolute inset-0 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0"
                        style={{ background: "linear-gradient(0deg, rgba(11,31,77,0.55) 0%, transparent 70%)" }}
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3
                        className="text-lg font-bold tracking-tight transition-colors duration-300 group-hover:text-[var(--accent-deep)]"
                        style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}
                      >
                        {service.title}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                        {service.desc}
                      </p>

                      <span
                        className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
                        style={{ color: "var(--accent-deep)" }}
                      >
                        Learn More
                        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1.5">
                          &rarr;
                        </span>
                      </span>

                      {/* thin gold rule that grows out from the left on hover */}
                      <span
                        className="mt-4 block h-[2px] w-0 transition-all duration-500 ease-out group-hover:w-14"
                        style={{ backgroundColor: "var(--accent)" }}
                        aria-hidden
                      />
                    </div>
                  </a>
                </RevealItem>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* How It Works — full-bleed photo band, numbered process, connecting rules on desktop */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          <KenBurnsBackground
            images={processImages}
            fallback={
              <div className="absolute inset-0">
                <SlotImage bucket="construction" shape="landscape" seed={`${lead.slug ?? lead.title}-process`} sizes="100vw" />
              </div>
            }
          />
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(9,24,60,0.82)" }} />
        </div>

        <div className={`${container} relative py-16 sm:py-24`}>
          <div className="max-w-2xl">
            <span
              className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{ color: "var(--accent)" }}
            >
              <span className="h-px w-8 bg-current" aria-hidden />
              How It Works
            </span>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)" }}>
              From first call to final walkthrough
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <RevealItem key={step.title} index={idx}>
                <div className="flex items-center gap-4 lg:block">
                  <div className="flex items-center gap-4 lg:mb-6">
                    <span
                      className="shrink-0 text-4xl font-bold sm:text-5xl"
                      style={{ fontFamily: "var(--font-grotesk)", color: "var(--accent)" }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {idx < PROCESS_STEPS.length - 1 && (
                      <div
                        className="hidden h-px flex-1 lg:block"
                        style={{
                          background: "linear-gradient(90deg, var(--accent) 0%, rgba(255,255,255,0.25) 100%)",
                        }}
                        aria-hidden
                      />
                    )}
                    {idx === PROCESS_STEPS.length - 1 && (
                      <span className="hidden text-xl lg:inline" style={{ color: "var(--accent)" }} aria-hidden>
                        &rarr;
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white sm:text-xl">{step.title}</h3>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/70 sm:text-base">{step.desc}</p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </div>
        </div>
      </section>

      {/* About — landscape photo left, story + real rating + dual CTA right */}
      <Reveal>
        <section id="about" className="scroll-mt-20">
          <div className={`${container} grid grid-cols-1 items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16`}>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl">
              <SlotImage bucket="construction" shape="landscape" seed={`${lead.slug ?? lead.title}-about`} sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="h-px w-6" style={{ backgroundColor: "var(--accent-deep)" }} aria-hidden />
                <p className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "var(--accent-deep)" }}>
                  Why {lead.title}
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
                Built on trust,
                <br />
                <span style={{ color: "var(--accent-deep)" }}>not just tools.</span>
              </h2>
              <p className="mt-4 max-w-md text-base sm:text-lg" style={{ color: "var(--muted)" }}>
                {copy.about}
              </p>

              {ratingNum ? (
                <div className="mt-6 flex items-center gap-4 rounded-xl p-4" style={{ backgroundColor: "var(--bg)" }}>
                  <span className="text-3xl font-bold" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
                    {lead.rating}
                  </span>
                  <div>
                    <Stars rating={ratingNum} />
                    <p className="mt-0.5 text-xs" style={{ color: "var(--muted)" }}>
                      {lead.reviews ? `From ${lead.reviews} Google reviews` : "Google rating"} — real homeowners, real projects.
                    </p>
                  </div>
                </div>
              ) : (
                <p className="mt-6 text-sm font-medium" style={{ color: "var(--accent-deep)" }}>
                  New to Google — ask us about recent work in {lead.location ?? "your area"}.
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#contact"
                  className="rounded-md px-6 py-3 text-sm font-bold uppercase tracking-wide shadow-sm transition-transform hover:scale-[1.03]"
                  style={{ backgroundColor: "var(--ink)", color: "#fff" }}
                >
                  Talk to Our Team
                </a>
                {lead.phone && (
                  <a href={telHref(lead.phone)} className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--accent-deep)" }}>
                    <PhoneIcon />
                    {lead.phone}
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Our Work — real photo project grid */}
      <Reveal>
        <section id="work" className="scroll-mt-20 border-y" style={{ borderColor: borderSoft, backgroundColor: "var(--surface)" }}>
          <div className={`${container} py-16 sm:py-24`}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--accent-deep)" }}>
                  Projects
                </p>
                <h2 className="mt-2 max-w-xl text-2xl font-semibold sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)" }}>
                  A track record you can walk through
                </h2>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {projectLabels.map((label, idx) => (
                <div key={label} className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
                  <SlotImage
                    bucket="construction"
                    shape="landscape"
                    src={workImages[idx] ?? null}
                    className="transition-transform duration-500 group-hover:scale-105"
                    sizes="(min-width: 640px) 33vw, 100vw"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.55) 0%, transparent 45%)" }} />
                  <span
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-lg font-semibold"
                    style={{ backgroundColor: "rgba(255,255,255,0.9)", color: "var(--ink)" }}
                    aria-hidden
                  >
                    +
                  </span>
                  <span className="absolute bottom-3 left-3 text-sm font-semibold text-white">{projectLabels[idx]}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Our Standards — dark numbered band, distinct from Expertise above */}
      <Reveal>
        <section id="services" className="scroll-mt-20 py-16 sm:py-24" style={{ backgroundColor: "var(--ink)", color: "var(--bg)" }}>
          <div className={`${container} grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--accent)" }}>
                Our Standards
              </p>
              <h2 className="mt-3 max-w-md text-2xl font-semibold sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)" }}>
                What every {(lead.category || "construction").toLowerCase()} project gets, no exceptions.
              </h2>
            </div>
            <ul className="divide-y" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
              {skin.features.map((f, idx) => (
                <li key={f} className="flex items-center gap-5 py-4" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
                  <span className="text-xs font-semibold" style={{ color: "var(--accent)" }}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base sm:text-lg">{f.replace("{location}", lead.location ?? "your area")}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* Reviews — bold full-width band */}
      <Reveal>
        <section id="reviews" className="scroll-mt-20 border-y py-16 sm:py-24" style={{ borderColor: borderSoft, backgroundColor: "var(--surface)" }}>
          <div className={`${container} flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--accent-deep)" }}>
                Reviews
              </p>
              {ratingNum ? (
                <>
                  <div className="mt-3 flex items-baseline gap-3">
                    <span className="text-6xl font-semibold sm:text-7xl" style={{ fontFamily: "var(--font-grotesk)" }}>
                      {lead.rating}
                    </span>
                    <span className="text-xl" style={{ color: "var(--muted)" }}>/ 5</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <Stars rating={ratingNum} size="text-2xl" />
                    <span style={{ color: "var(--muted)" }}>{lead.reviews ?? "several"} Google reviews</span>
                  </div>
                </>
              ) : (
                <p className="mt-3 max-w-md text-lg" style={{ color: "var(--muted)" }}>
                  New to Google — ask us about recent work in {lead.location ?? "your area"}.
                </p>
              )}
            </div>
            {lead.phone && (
              <a
                href={telHref(lead.phone)}
                className="rounded-md px-6 py-3 text-sm font-bold uppercase tracking-wide shadow-lg transition-transform hover:scale-[1.03]"
                style={{ backgroundColor: "var(--accent)", color: "var(--ink)" }}
              >
                Call {lead.phone}
              </a>
            )}
          </div>
        </section>
      </Reveal>

      {/* Contact — full-bleed dark photo, text + contact details left, form card right */}
      <Reveal>
        <section id="contact" className="scroll-mt-20 relative">
          <div className="absolute inset-0">
            <SlotImage bucket="construction" shape="landscape" seed={`${lead.slug ?? lead.title}-contact`} sizes="100vw" />
            <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,0,0,0.4)" }} />
          </div>

          <div className={`${container} relative grid grid-cols-1 gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16`}>
            <div className="text-white" style={{ textShadow: "0 2px 16px rgba(0,0,0,0.55)" }}>
              <p className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "var(--accent)" }}>
                Book a Consultation
              </p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-grotesk)" }}>
                Let&apos;s Discuss Your Project
              </h2>
              <p className="mt-4 max-w-md text-white/80">
                Tell us about your space and we&apos;ll schedule an in-home visit — precise measurements, a real
                estimate, and an honest quote. No pressure, no obligation.
              </p>

              <div className="mt-8 max-w-md border-t pt-8" style={{ borderColor: "rgba(255,255,255,0.2)" }}>
                <p className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "var(--accent)" }}>
                  Contact
                </p>
                <div className="mt-4 space-y-3 text-sm">
                  {lead.phone && (
                    <a href={telHref(lead.phone)} className="flex items-center gap-3 font-semibold hover:opacity-80">
                      <PhoneIcon style={{ color: "var(--accent)" }} />
                      {lead.phone}
                    </a>
                  )}
                  {lead.address && (
                    <div className="flex items-center gap-3">
                      <PinIcon style={{ color: "var(--accent)" }} />
                      {lead.address}
                    </div>
                  )}
                  {!lead.address && lead.location && (
                    <div className="flex items-center gap-3">
                      <PinIcon style={{ color: "var(--accent)" }} />
                      Serving {lead.location}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center">
              <ConstructionContactForm />
            </div>
          </div>
        </section>
      </Reveal>

      {/* Footer */}
      <footer style={{ backgroundColor: "var(--ink)", color: "var(--bg)" }}>
        <div className={`${container} py-10 sm:py-12`}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-sm font-bold"
                style={{ backgroundColor: "var(--accent)", color: "var(--ink)" }}
                aria-hidden
              >
                {lead.title.trim().charAt(0).toUpperCase()}
              </span>
              <span className="text-base font-bold uppercase tracking-wide" style={{ fontFamily: "var(--font-grotesk)" }}>
                {lead.title}
              </span>
            </div>
            <nav className="flex flex-wrap gap-5 text-sm opacity-90">
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} className="hover:opacity-70">
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3 opacity-80" aria-hidden>
              <FacebookIcon />
              <InstagramIcon />
            </div>
          </div>
          <div
            className="mt-8 flex flex-col gap-2 border-t pt-6 text-xs opacity-70 sm:flex-row sm:items-center sm:justify-between"
            style={{ borderColor: "rgba(255,255,255,0.15)" }}
          >
            <p>© {new Date().getFullYear()} {lead.title}. All rights reserved.</p>
            <p>
              {lead.category || "Construction & renovations"} — {lead.location ?? "local area"}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

