import { SKINS } from "@/lib/skins";
import { getCopy } from "@/lib/copy";
import { pickImages } from "@/lib/images";
import { Reveal } from "../ScrollFx";
import { ConstructionContactForm } from "./ConstructionContactForm";
import { MobileNav } from "../MobileNav";
import { SlotImage } from "../SlotImage";
import { PhoneIcon, PinIcon, FacebookIcon, InstagramIcon } from "../icons";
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
  { href: "#specialties", label: "Specialties" },
  { href: "#work", label: "Our Work" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

const SPECIALTIES = [
  {
    label: "Residential Construction",
    desc: "New builds and full-scale residential projects, managed start to finish.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
        <path d="M3 11.5 12 4l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 10v9.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 20.5V14h4v6.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Renovations & Additions",
    desc: "Kitchens, additions, and remodels done without cutting corners.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
        <path d="M14.5 6.5 18 3l3 3-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 5 5.5 15.5a2 2 0 0 0-.5.8L4 20l3.7-1a2 2 0 0 0 .8-.5L19 8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Estimates & Planning",
    desc: "Clear, itemized estimates before a single hammer swings.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
        <rect x="5" y="4" width="14" height="17" rx="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 3.5h6a1 1 0 0 1 1 1V6H8V4.5a1 1 0 0 1 1-1Z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8.5 11h7M8.5 14.5h7M8.5 18h4" strokeLinecap="round" />
      </svg>
    ),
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

  return (
    <div
      className="min-h-screen overflow-x-hidden"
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

      {/* Header */}
      <header className="sticky top-0 z-20 border-b" style={{ borderColor: borderSoft, backgroundColor: "var(--surface)" }}>
        <div className={`${container} flex h-[68px] items-center justify-between gap-4`}>
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-sm font-bold"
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
              <a key={l.href} href={l.href} className="transition-colors hover:opacity-60" style={{ color: "var(--ink)" }}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {lead.phone && (
              <a
                href={telHref(lead.phone)}
                className="hidden rounded-md px-4 py-2.5 text-xs font-bold uppercase tracking-wide shadow-sm transition-transform hover:scale-105 sm:inline-block"
                style={{ backgroundColor: "var(--accent)", color: "var(--ink)" }}
              >
                Book a Consultation
              </a>
            )}
            <div className="lg:hidden">
              <MobileNav links={NAV_LINKS} phone={lead.phone} accent={skin.accent} ink={skin.ink} />
            </div>
          </div>
        </div>
      </header>

      {/* Hero — full-bleed photo, two-tone headline, floating rating card */}
      <section className="relative">
        <div className="relative h-[78vh] min-h-[560px] w-full sm:h-[88vh]">
          <SlotImage bucket="construction" shape="banner" seed={lead.slug ?? lead.title} priority sizes="100vw" />
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(11,31,77,0.62)" }} />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(0deg, rgba(11,31,77,0.85) 0%, rgba(11,31,77,0.3) 55%, rgba(11,31,77,0.15) 100%)" }}
          />

          <div className="absolute inset-x-0 bottom-0">
            <div className={`${container} pb-16 pt-10 sm:pb-24`}>
              <span
                className="inline-block text-xs font-bold uppercase tracking-[0.15em]"
                style={{ color: "var(--accent)" }}
              >
                {lead.category || "Construction & Renovations"} — {lead.location ?? "Local"}
              </span>
              <h1
                className="mt-4 max-w-2xl text-4xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                Construction work that
                <br />
                <span style={{ color: "var(--accent)" }}>gets finished right.</span>
              </h1>
              <p className="mt-5 max-w-lg text-base text-white/85 sm:text-lg">{copy.subhead}</p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="rounded-md px-6 py-3 text-sm font-bold uppercase tracking-wide shadow-lg transition-transform hover:scale-[1.03]"
                  style={{ backgroundColor: "var(--accent)", color: "var(--ink)" }}
                >
                  Book a Consultation
                </a>
                {lead.phone && (
                  <a
                    href={telHref(lead.phone)}
                    className="rounded-md border-2 border-white/80 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-[var(--ink)]"
                  >
                    Call {lead.phone}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who we are / mission / values — editorial 3-column row */}
      <Reveal className={`${container} pt-16 sm:pt-24 pb-16 sm:pb-24`}>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--accent-deep)" }}>
              Who We Are
            </p>
            <p className="mt-3 text-lg leading-snug" style={{ fontFamily: "var(--font-grotesk)" }}>
              {copy.about}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--accent-deep)" }}>
              Our Approach
            </p>
            <p className="mt-3 text-lg leading-snug" style={{ fontFamily: "var(--font-grotesk)" }}>
              {copy.subhead}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--accent-deep)" }}>
              Core Values
            </p>
            <p className="mt-3 text-lg leading-snug" style={{ fontFamily: "var(--font-grotesk)" }}>
              Honesty. Craftsmanship. Punctuality. Fair pricing.
            </p>
          </div>
        </div>
      </Reveal>

      {/* Specialties */}
      <Reveal>
        <section id="specialties" className="scroll-mt-16 border-y" style={{ borderColor: borderSoft, backgroundColor: "var(--surface)" }}>
          <div className={`${container} py-16 sm:py-24`}>
            <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--accent-deep)" }}>
              What We Do
            </p>
            <h2 className="mt-2 max-w-xl text-2xl font-semibold sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)" }}>
              Areas we typically work in
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {SPECIALTIES.map((s) => (
                <div key={s.label}>
                  <span style={{ color: "var(--accent-deep)" }}>{s.icon}</span>
                  <h3 className="mt-4 text-lg font-semibold">{s.label}</h3>
                  <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* About — landscape photo left, value prop + checklist + dual CTA right */}
      <Reveal>
        <section id="about" className="scroll-mt-16">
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

              <ul className="mt-6 space-y-3">
                {[
                  "Fair, transparent pricing — no surprise costs",
                  "Licensed crews, not day-labor subcontractors",
                  "Free on-site estimate for every project",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base" style={{ color: "var(--ink)" }}>
                    <span className="mt-0.5 font-bold" style={{ color: "var(--accent-deep)" }} aria-hidden>
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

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
        <section id="work" className="scroll-mt-16 border-y" style={{ borderColor: borderSoft, backgroundColor: "var(--surface)" }}>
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

      {/* Services — dark numbered band */}
      <Reveal>
        <section id="services" className="scroll-mt-16 py-16 sm:py-24" style={{ backgroundColor: "var(--ink)", color: "var(--bg)" }}>
          <div className={`${container} grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--accent)" }}>
                Services
              </p>
              <h2 className="mt-3 max-w-md text-2xl font-semibold sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)" }}>
                Providing exceptional {(lead.category || "construction").toLowerCase()} services from the start.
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
        <section id="reviews" className="scroll-mt-16 border-y py-16 sm:py-24" style={{ borderColor: borderSoft, backgroundColor: "var(--surface)" }}>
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
        <section id="contact" className="scroll-mt-16 relative">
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

