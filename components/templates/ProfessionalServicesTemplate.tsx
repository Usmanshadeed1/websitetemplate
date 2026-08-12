import { SKINS } from "@/lib/skins";
import { getCopy, fillFeature } from "@/lib/copy";
import { Reveal } from "../ScrollFx";
import { MobileNav } from "../MobileNav";
import { SlotImage } from "../SlotImage";
import { PhoneIcon, PinIcon } from "../icons";
import { ProfessionalConsultForm } from "./ProfessionalConsultForm";
import type { PreviewLeadData } from "@/lib/leadTypes";

function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function Stars({ rating, size = "text-base" }: { rating: number; size?: string }) {
  const full = Math.round(rating);
  return (
    <span aria-hidden className={`tracking-tight ${size}`} style={{ color: "var(--accent-deep)" }}>
      {"★".repeat(Math.min(5, full))}
      <span style={{ color: "var(--muted)" }}>{"★".repeat(Math.max(0, 5 - full))}</span>
    </span>
  );
}

const NAV_LINKS = [
  { href: "#why-us", label: "Why Us" },
  { href: "#process", label: "Our Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const PROCESS_STEPS = [
  { title: "Initial Consultation", desc: "We listen first — no assumptions, no pressure, just a real conversation about your situation." },
  { title: "Clear Assessment", desc: "You get a straightforward read on where things stand and what your options actually are." },
  { title: "A Written Plan", desc: "No vague promises — a concrete plan with clear next steps and honest pricing." },
  { title: "Ongoing Support", desc: "We stay reachable throughout, not just at the start and the invoice." },
];

export function ProfessionalServicesTemplate({ lead }: { lead: PreviewLeadData }) {
  const skin = SKINS["professional-services"];
  const copy = getCopy("professional-services", lead);
  const ratingNum = lead.rating ? parseFloat(lead.rating) : null;
  const borderSoft = "color-mix(in srgb, var(--ink) 12%, transparent)";
  const container = "mx-auto max-w-6xl px-6";
  const seedBase = lead.slug ?? lead.title;
  const category = lead.category || "professional service";
  const place = lead.location ?? "your area";
  const serifFont = "var(--font-serif)";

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
      {/* Header */}
      <header className="sticky top-0 z-20 border-b" style={{ borderColor: borderSoft, backgroundColor: "color-mix(in srgb, var(--surface) 94%, transparent)" }}>
        <div className={`${container} flex h-[68px] items-center justify-between gap-4 backdrop-blur`}>
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center text-sm font-semibold"
              style={{ backgroundColor: "var(--ink)", color: "var(--accent)", fontFamily: serifFont }}
              aria-hidden
            >
              {lead.title.trim().charAt(0).toUpperCase()}
            </span>
            <span className="truncate text-base font-semibold" style={{ fontFamily: serifFont, color: "var(--ink)" }}>
              {lead.title}
            </span>
          </div>

          <nav className="hidden items-center gap-8 text-sm lg:flex" style={{ color: "var(--ink)" }}>
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="transition-opacity hover:opacity-60">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              className="hidden border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors hover:text-white sm:inline-block"
              style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
            >
              Schedule a Consultation
            </a>
            <div className="lg:hidden">
              <MobileNav links={NAV_LINKS} phone={lead.phone} accent={skin.accent} ink={skin.ink} />
            </div>
          </div>
        </div>
      </header>

      {/* Hero — editorial split, restrained */}
      <section className="border-b" style={{ borderColor: borderSoft }}>
        <div className={`${container} grid grid-cols-1 items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: "var(--accent-deep)" }}>
              {copy.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl leading-[1.1] sm:text-5xl" style={{ fontFamily: serifFont, color: "var(--ink)" }}>
              {copy.headline}.
            </h1>
            <p className="mt-5 max-w-md text-base sm:text-lg" style={{ color: "var(--muted)" }}>
              {copy.subhead}
            </p>

            {ratingNum && (
              <div className="mt-6 flex items-center gap-2 text-sm">
                <Stars rating={ratingNum} />
                <span className="font-medium" style={{ color: "var(--ink)" }}>{lead.rating}</span>
                {lead.reviews && <span style={{ color: "var(--muted)" }}>({lead.reviews} reviews)</span>}
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="px-6 py-3 text-sm font-semibold shadow-sm transition-transform hover:scale-[1.02]"
                style={{ backgroundColor: "var(--ink)", color: "#fff" }}
              >
                Schedule a Consultation
              </a>
              {lead.phone && (
                <a
                  href={telHref(lead.phone)}
                  className="border px-6 py-3 text-sm font-semibold transition-colors"
                  style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
                >
                  Call {lead.phone}
                </a>
              )}
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden shadow-sm">
            <SlotImage bucket="professional-services" shape="landscape" seed={seedBase} priority sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      {/* Stats strip — real data only, ledger-style rules instead of cards */}
      <div className="border-b" style={{ borderColor: borderSoft, backgroundColor: "var(--surface)" }}>
        <div className={`${container} grid grid-cols-2 divide-x sm:grid-cols-4`} style={{ borderColor: borderSoft }}>
          {[
            { label: "Rating", value: lead.rating ? `${lead.rating} ★` : "New" },
            { label: "Reviews", value: lead.reviews ?? "—" },
            { label: "Focus", value: category },
            { label: "Serving", value: place },
          ].map((stat, idx) => (
            <div key={stat.label} className={`px-4 py-6 sm:px-6 ${idx > 0 ? "border-l" : ""}`} style={{ borderColor: borderSoft }}>
              <p className="truncate text-lg font-semibold sm:text-xl" style={{ fontFamily: serifFont, color: "var(--ink)" }}>
                {stat.value}
              </p>
              <p className="text-xs uppercase tracking-wide" style={{ color: "var(--muted)" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Practice areas — numbered, no icons, ledger-line list */}
      <Reveal>
        <section id="why-us" className="scroll-mt-16">
          <div className={`${container} py-16 sm:py-24`}>
            <p className="text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: "var(--accent-deep)" }}>
              Why Work With Us
            </p>
            <h2 className="mt-2 max-w-lg text-2xl sm:text-3xl" style={{ fontFamily: serifFont, color: "var(--ink)" }}>
              What sets the engagement apart
            </h2>
            <ul className="mt-8 divide-y" style={{ borderColor: borderSoft }}>
              {skin.features.map((f, idx) => (
                <li key={f} className="flex items-baseline gap-6 border-t py-5" style={{ borderColor: borderSoft }}>
                  <span className="text-sm font-semibold" style={{ color: "var(--accent-deep)", fontFamily: serifFont }}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base sm:text-lg" style={{ color: "var(--ink)" }}>
                    {fillFeature(f, lead)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* Our process — dark navy band, real sequential steps */}
      <Reveal>
        <section id="process" className="scroll-mt-16 py-16 sm:py-24" style={{ backgroundColor: "var(--ink)", color: "#fff" }}>
          <div className={container}>
            <p className="text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: "var(--accent)" }}>
              Our Process
            </p>
            <h2 className="mt-2 max-w-lg text-2xl sm:text-3xl" style={{ fontFamily: serifFont }}>
              How an engagement actually works
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step, idx) => (
                <div key={step.title} className="border-t pt-4" style={{ borderColor: "rgba(255,255,255,0.2)" }}>
                  <span className="text-xs font-semibold" style={{ color: "var(--accent)" }}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 text-base font-semibold" style={{ fontFamily: serifFont }}>
                    {step.title}
                  </p>
                  <p className="mt-2 text-sm opacity-75">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* About — text left, photo right */}
      <Reveal>
        <section id="about" className="scroll-mt-16 border-b" style={{ borderColor: borderSoft, backgroundColor: "var(--surface)" }}>
          <div className={`${container} grid grid-cols-1 items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: "var(--accent-deep)" }}>
                About {lead.title}
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl" style={{ fontFamily: serifFont, color: "var(--ink)" }}>
                Advice you can actually act on.
              </h2>
              <p className="mt-4 max-w-md text-base sm:text-lg" style={{ color: "var(--muted)" }}>
                {copy.about}
              </p>
              {lead.address && (
                <p className="mt-6 text-sm" style={{ color: "var(--muted)" }}>
                  📍 {lead.address}
                </p>
              )}
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden shadow-sm">
              <SlotImage bucket="professional-services" shape="landscape" seed={`${seedBase}-about`} sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
          </div>
        </section>
      </Reveal>

      {/* Reviews — real data only, no invented testimonials */}
      <Reveal>
        <section className={`${container} py-16 sm:py-24`}>
          <p className="text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: "var(--accent-deep)" }}>
            Reviews
          </p>
          {ratingNum ? (
            <div className="mt-4 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
              <span className="text-6xl sm:text-7xl" style={{ fontFamily: serifFont, color: "var(--ink)" }}>
                {lead.rating}
              </span>
              <div>
                <Stars rating={ratingNum} size="text-2xl" />
                <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                  Based on {lead.reviews ?? "several"} Google reviews
                </p>
              </div>
            </div>
          ) : (
            <p className="mt-4 max-w-md text-lg" style={{ color: "var(--muted)" }}>
              New to Google — reach out and see the difference for yourself.
            </p>
          )}
        </section>
      </Reveal>

      {/* Contact */}
      <Reveal>
        <section id="contact" className="scroll-mt-16 border-t" style={{ borderColor: borderSoft, backgroundColor: "var(--surface)" }}>
          <div className={`${container} grid grid-cols-1 gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: "var(--accent-deep)" }}>
                Contact
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl" style={{ fontFamily: serifFont, color: "var(--ink)" }}>
                Get in Touch
              </h2>
              <p className="mt-4 max-w-sm text-base" style={{ color: "var(--muted)" }}>
                Every engagement starts with a conversation. Reach out and we&apos;ll go from there.
              </p>
              <div className="mt-6 space-y-2 text-sm">
                {lead.phone && (
                  <a href={telHref(lead.phone)} className="flex items-center gap-2.5 font-medium hover:opacity-70" style={{ color: "var(--ink)" }}>
                    <PhoneIcon style={{ color: "var(--accent-deep)" }} />
                    {lead.phone}
                  </a>
                )}
                {lead.address && (
                  <div className="flex items-center gap-2.5" style={{ color: "var(--ink)" }}>
                    <PinIcon style={{ color: "var(--accent-deep)" }} />
                    {lead.address}
                  </div>
                )}
              </div>
            </div>
            <ProfessionalConsultForm />
          </div>
        </section>
      </Reveal>

      {/* Footer */}
      <footer style={{ backgroundColor: "var(--ink)", color: "#fff" }}>
        <div className={`${container} py-10 sm:py-12`}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-base font-semibold" style={{ fontFamily: serifFont }}>
              {lead.title}
            </span>
            <nav className="flex flex-wrap gap-5 text-sm opacity-90">
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} className="hover:opacity-70">
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="mt-8 flex flex-col gap-2 border-t pt-6 text-xs opacity-60 sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
            <p>© {new Date().getFullYear()} {lead.title}. All rights reserved.</p>
            <p>{category} — {place}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
