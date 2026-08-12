import { SKINS } from "@/lib/skins";
import { getCopy } from "@/lib/copy";
import { pickImages } from "@/lib/images";
import { Reveal } from "../ScrollFx";
import { MobileNav } from "../MobileNav";
import { SlotImage } from "../SlotImage";
import { PhoneIcon, PinIcon, ShieldIcon, ClockIcon, TagIcon, SearchIcon, WrenchIcon, CalendarCheckIcon, PlusBoxIcon, AlertIcon } from "../icons";
import { ContactForm } from "../ContactForm";
import { HomeServicesFaq } from "./HomeServicesFaq";
import type { PreviewLeadData } from "@/lib/leadTypes";

type ServiceTab = { tabLabel: string; eyebrow: string; heading: string; body: string };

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
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#faq", label: "Help" },
  { href: "#contact", label: "Contact" },
];

const TRUST_CARDS = [
  { icon: ShieldIcon, title: "Licensed & Insured", desc: "Fully licensed, bonded, and insured on every job." },
  { icon: ClockIcon, title: "Fast Response", desc: "Same-week appointments, with emergency calls always welcome." },
  { icon: TagIcon, title: "Upfront Pricing", desc: "Clear, flat-rate quotes before any work begins — no surprises." },
];

const SERVICES_GRID = [
  { icon: SearchIcon, title: "Inspection & Diagnosis", desc: "Pinpointing the real problem before recommending a fix." },
  { icon: WrenchIcon, title: "Repairs", desc: "Fast, reliable repairs for everyday issues." },
  { icon: CalendarCheckIcon, title: "Maintenance Plans", desc: "Regular upkeep to avoid costly surprises down the road." },
  { icon: PlusBoxIcon, title: "New Installation", desc: "Professional installation done right, every time." },
  { icon: ShieldIcon, title: "Safety Checks", desc: "Making sure your home meets current safety standards." },
  { icon: AlertIcon, title: "Emergency Service", desc: "Rapid response when something can't wait." },
];

export function HomeServicesTemplate({ lead }: { lead: PreviewLeadData }) {
  const skin = SKINS["home-services"];
  const copy = getCopy("home-services", lead);
  const ratingNum = lead.rating ? parseFloat(lead.rating) : null;
  const borderSoft = "color-mix(in srgb, var(--ink) 10%, transparent)";
  const container = "mx-auto max-w-6xl px-6";
  const category = lead.category || "home service";
  const place = lead.location ?? "your area";
  const seedBase = lead.slug ?? lead.title;
  const workImages = pickImages("home-services", "landscape", seedBase, 3);
  const tabImages = pickImages("home-services", "landscape", `${seedBase}-tabs`, 3);
  const workLabels = ["Residential Repair", "Commercial Service Call", "New Installation"];

  const tabs: ServiceTab[] = [
    {
      tabLabel: "Residential",
      eyebrow: "Residential Service",
      heading: "Comprehensive home service, done right",
      body: `From minor repairs to full installs, ${lead.title} handles residential ${category.toLowerCase()} work in ${place} with care and precision.`,
    },
    {
      tabLabel: "Commercial",
      eyebrow: "Commercial Solutions",
      heading: "Reliable service for your business",
      body: `We keep businesses in ${place} running smoothly with dependable ${category.toLowerCase()} service and minimal disruption.`,
    },
    {
      tabLabel: "Emergency Service",
      eyebrow: "Emergency & Same-Day",
      heading: "Help when you need it most",
      body: `Unexpected issue? ${lead.title} offers emergency and same-day service so small problems don't become big ones.`,
    },
  ];

  const faqItems = [
    { q: "What areas do you serve?", a: `We proudly serve ${place} and the surrounding area.` },
    { q: "Are you licensed and insured?", a: "Yes — we're fully licensed and insured on every job we take on." },
    { q: "Do you offer upfront pricing?", a: "Always. You'll get a clear quote before any work begins, no surprises." },
    { q: "Do you offer emergency or same-day service?", a: "Yes, we offer emergency and same-day appointments whenever possible." },
    {
      q: "How do I schedule a service?",
      a: lead.phone ? `Call or text us at ${lead.phone} and we'll get you on the schedule.` : "Reach out through the contact form and we'll get you on the schedule.",
    },
  ];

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
      <header className="sticky top-0 z-20 border-b" style={{ borderColor: borderSoft, backgroundColor: "var(--surface)" }}>
        <div className={`${container} flex h-[64px] items-center justify-between gap-4`}>
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
              style={{ backgroundColor: "var(--accent)", color: "#fff" }}
              aria-hidden
            >
              {lead.title.trim().charAt(0).toUpperCase()}
            </span>
            <span className="truncate text-sm font-bold sm:text-base" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
              {lead.title}
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-medium lg:flex" style={{ color: "var(--ink)" }}>
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="transition-opacity hover:opacity-60">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {lead.phone && (
              <a
                href={telHref(lead.phone)}
                className="hidden items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-semibold sm:flex"
                style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
              >
                Call {lead.phone}
              </a>
            )}
            <a
              href="#contact"
              className="hidden rounded-md px-4 py-2.5 text-xs font-bold shadow-sm transition-transform hover:scale-105 sm:inline-block"
              style={{ backgroundColor: "var(--ink)", color: "#fff" }}
            >
              Appointment
            </a>
            <div className="lg:hidden">
              <MobileNav links={NAV_LINKS} phone={lead.phone} accent={skin.accent} ink={skin.ink} />
            </div>
          </div>
        </div>
      </header>

      {/* Hero — matches the Generic template's hero structure exactly, home-services color theme */}
      <section className="border-b" style={{ borderColor: borderSoft }}>
        <div className={`${container} grid grid-cols-1 items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <span
              className="inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide"
              style={{ backgroundColor: "color-mix(in srgb, var(--accent) 15%, transparent)", color: "var(--accent-deep)" }}
            >
              {copy.eyebrow}
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] sm:text-5xl" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
              {copy.headline}
            </h1>
            <p className="mt-5 max-w-md text-base sm:text-lg" style={{ color: "var(--muted)" }}>
              {copy.subhead}
            </p>

            {ratingNum && (
              <div className="mt-5 flex items-center gap-2 text-sm">
                <Stars rating={ratingNum} />
                <span className="font-medium" style={{ color: "var(--ink)" }}>{lead.rating}</span>
                {lead.reviews && <span style={{ color: "var(--muted)" }}>({lead.reviews} reviews)</span>}
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-lg px-6 py-3 text-sm font-semibold shadow-lg transition-transform hover:scale-[1.03]"
                style={{ backgroundColor: "var(--accent)", color: "#fff" }}
              >
                Get in Touch
              </a>
              {lead.phone && (
                <a
                  href={telHref(lead.phone)}
                  className="rounded-lg border-2 px-6 py-3 text-sm font-semibold transition-colors"
                  style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
                >
                  Call {lead.phone}
                </a>
              )}
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl">
            <SlotImage bucket="home-services" shape="landscape" seed={seedBase} priority sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      {/* Why choose us — dark navy trust band */}
      <Reveal>
        <section className="py-16 sm:py-20" style={{ backgroundColor: "var(--ink)", color: "#fff" }}>
          <div className={container}>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "var(--accent)" }}>
                  Why choose us
                </p>
                <h2 className="mt-2 max-w-lg text-2xl font-bold sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)" }}>
                  Trust in our expertise and customer experience
                </h2>
              </div>
              <a
                href="#about"
                className="shrink-0 rounded-md px-5 py-2.5 text-xs font-bold uppercase tracking-wide"
                style={{ backgroundColor: "var(--accent)", color: "#fff" }}
              >
                About our company
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {TRUST_CARDS.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="rounded-xl p-5" style={{ backgroundColor: "var(--surface)", color: "var(--ink)" }}>
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-lg"
                    style={{ backgroundColor: "color-mix(in srgb, var(--accent) 16%, transparent)", color: "var(--accent-deep)" }}
                    aria-hidden
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-sm font-bold">{title}</p>
                  <p className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Service categories — three stacked panels, image right */}
      <section id="services" className="scroll-mt-16 border-b" style={{ borderColor: borderSoft }}>
        <div className={`${container} flex flex-col items-center gap-5 border-b py-8 text-center`} style={{ borderColor: borderSoft }}>
          <p className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "var(--accent-deep)" }}>
            What We Offer
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {tabs.map((t, idx) => (
              <a
                key={t.tabLabel}
                href={`#${t.tabLabel.toLowerCase().replace(/\s+/g, "-")}`}
                className="flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wide transition-opacity hover:opacity-70"
                style={{ borderColor: borderSoft, color: "var(--ink)" }}
              >
                <span
                  className="flex h-5 w-5 items-center justify-center rounded-full text-[10px]"
                  style={{ backgroundColor: "color-mix(in srgb, var(--accent) 18%, transparent)", color: "var(--accent-deep)" }}
                  aria-hidden
                >
                  {idx + 1}
                </span>
                {t.tabLabel}
              </a>
            ))}
          </div>
        </div>

        {tabs.map((t, idx) => (
          <Reveal key={t.tabLabel}>
            <div
              id={t.tabLabel.toLowerCase().replace(/\s+/g, "-")}
              className={`scroll-mt-16 ${idx < tabs.length - 1 ? "border-b" : ""}`}
              style={{ borderColor: borderSoft }}
            >
              <div className={`${container} grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16`}>
                <div className={idx % 2 === 1 ? "lg:order-last" : ""}>
                  <p className="text-xs font-bold uppercase tracking-[0.12em]" style={{ color: "var(--accent-deep)" }}>
                    {t.eyebrow}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
                    {t.heading}
                  </h3>
                  <p className="mt-4 max-w-md text-base" style={{ color: "var(--muted)" }}>
                    {t.body}
                  </p>
                  <a
                    href="#contact"
                    className="mt-6 inline-block rounded-md px-6 py-3 text-sm font-bold uppercase tracking-wide shadow-sm transition-transform hover:scale-[1.03]"
                    style={{ backgroundColor: "var(--accent)", color: "#fff" }}
                  >
                    Learn more
                  </a>
                </div>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg">
                  <SlotImage bucket="home-services" shape="landscape" src={tabImages[idx] ?? null} sizes="(min-width: 1024px) 45vw, 100vw" />
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Services grid */}
      <Reveal>
        <section style={{ backgroundColor: "var(--bg)" }}>
          <div className={`${container} py-16 sm:py-24`}>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "var(--accent-deep)" }}>
                  Services package
                </p>
                <h2 className="mt-2 max-w-lg text-2xl font-bold sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
                  We provide a wide range of {category.toLowerCase()} services
                </h2>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES_GRID.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="rounded-xl p-5 shadow-sm" style={{ backgroundColor: "var(--surface)" }}>
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-lg"
                    style={{ backgroundColor: "color-mix(in srgb, var(--accent) 16%, transparent)", color: "var(--accent-deep)" }}
                    aria-hidden
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-sm font-bold" style={{ color: "var(--ink)" }}>
                    {title}
                  </p>
                  <p className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Recent work — dark band */}
      <Reveal>
        <section className="py-16 sm:py-24" style={{ backgroundColor: "var(--ink)", color: "#fff" }}>
          <div className={container}>
            <p className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "var(--accent)" }}>
              Completed projects
            </p>
            <h2 className="mt-2 max-w-lg text-2xl font-bold sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)" }}>
              Recent {category.toLowerCase()} work and successful visits
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {workLabels.map((label, idx) => (
                <div key={label}>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                    <SlotImage bucket="home-services" shape="landscape" src={workImages[idx] ?? null} sizes="(min-width: 640px) 33vw, 100vw" />
                  </div>
                  <p className="mt-3 text-sm font-bold">{label}</p>
                  <p className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
                    {idx === 0 && `Handled with the same care we bring to every home in ${place}.`}
                    {idx === 1 && "Minimal disruption, maximum reliability for local businesses."}
                    {idx === 2 && "Installed to code, tested, and ready to go."}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Reviews — real data only, no invented testimonials */}
      <Reveal>
        <section id="about" className="scroll-mt-16">
          <div className={`${container} grid grid-cols-1 items-center gap-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-16`}>
            <div className="relative aspect-square w-full max-w-sm overflow-hidden rounded-2xl shadow-xl">
              <SlotImage bucket="home-services" shape="portrait" seed={`${seedBase}-about`} sizes="(min-width: 1024px) 380px, 100vw" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "var(--accent-deep)" }}>
                Client feedback
              </p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
                Trusted by homeowners in {place}
              </h2>
              <p className="mt-4 max-w-md text-base" style={{ color: "var(--muted)" }}>
                {copy.about}
              </p>

              {ratingNum ? (
                <div className="mt-6 flex items-center gap-4">
                  <span className="text-4xl font-bold" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
                    {lead.rating}
                  </span>
                  <div>
                    <Stars rating={ratingNum} size="text-lg" />
                    <p className="text-xs" style={{ color: "var(--muted)" }}>
                      {lead.reviews ?? "Several"} Google reviews
                    </p>
                  </div>
                </div>
              ) : (
                <p className="mt-6 text-sm" style={{ color: "var(--muted)" }}>
                  New to Google — ask us about recent work in {place}.
                </p>
              )}

              {lead.phone && (
                <a
                  href={telHref(lead.phone)}
                  className="mt-6 inline-block rounded-md px-6 py-3 text-sm font-bold shadow-sm transition-transform hover:scale-[1.03]"
                  style={{ backgroundColor: "var(--accent)", color: "#fff" }}
                >
                  Call {lead.phone}
                </a>
              )}
            </div>
          </div>
        </section>
      </Reveal>

      {/* FAQ */}
      <Reveal>
        <section id="faq" className="scroll-mt-16 border-y" style={{ borderColor: borderSoft, backgroundColor: "var(--bg)" }}>
          <div className={`${container} grid grid-cols-1 gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "var(--accent-deep)" }}>
                Help center
              </p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
                Got a question? Get your answer.
              </h2>
              <p className="mt-4 max-w-sm text-base" style={{ color: "var(--muted)" }}>
                Quick answers to questions you may have. Can&apos;t find what you&apos;re looking for? Get in touch with us.
              </p>
              <a
                href="#contact"
                className="mt-6 inline-block rounded-md px-6 py-3 text-sm font-bold"
                style={{ backgroundColor: "var(--ink)", color: "#fff" }}
              >
                Get in touch
              </a>
            </div>
            <HomeServicesFaq items={faqItems} />
          </div>
        </section>
      </Reveal>

      {/* CTA band */}
      <Reveal>
        <section className="py-14" style={{ backgroundColor: "var(--accent)" }}>
          <div className={`${container} flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between`}>
            <h2 className="text-2xl font-bold text-white sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)" }}>
              Schedule your service appointment now
            </h2>
            {lead.phone && (
              <a
                href={telHref(lead.phone)}
                className="shrink-0 rounded-md px-6 py-3 text-sm font-bold shadow-lg transition-transform hover:scale-[1.03]"
                style={{ backgroundColor: "#fff", color: "var(--accent-deep)" }}
              >
                Call us {lead.phone}
              </a>
            )}
          </div>
        </section>
      </Reveal>

      {/* Contact — matches the Generic template's contact structure exactly, home-services color theme */}
      <Reveal>
        <section id="contact" className="scroll-mt-16">
          <div className={`${container} grid grid-cols-1 gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--accent-deep)" }}>
                Contact
              </p>
              <h2 className="mt-2 text-2xl font-semibold sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
                Get in Touch
              </h2>
              <p className="mt-3 max-w-sm text-base" style={{ color: "var(--muted)" }}>
                Questions or ready to get started? Send a message or reach out directly.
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
              <ContactForm borderColor={borderSoft} />
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl lg:aspect-auto lg:h-full">
              <SlotImage bucket="home-services" shape="landscape" seed={`${seedBase}-contact`} sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
          </div>
        </section>
      </Reveal>

      {/* Footer */}
      <footer style={{ backgroundColor: "var(--ink)", color: "#fff" }}>
        <div className={`${container} py-12 sm:py-14`}>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
            <div>
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                  style={{ backgroundColor: "var(--accent)", color: "#fff" }}
                  aria-hidden
                >
                  {lead.title.trim().charAt(0).toUpperCase()}
                </span>
                <span className="text-base font-bold" style={{ fontFamily: "var(--font-grotesk)" }}>
                  {lead.title}
                </span>
              </div>
              <p className="mt-3 max-w-xs text-sm opacity-70">{copy.eyebrow}</p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wide opacity-60">Quick Links</p>
              <nav className="mt-3 flex flex-col gap-2 text-sm opacity-90">
                {NAV_LINKS.map((l) => (
                  <a key={l.href} href={l.href} className="hover:opacity-70">
                    {l.label}
                  </a>
                ))}
              </nav>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wide opacity-60">Get in Touch</p>
              <div className="mt-3 space-y-2 text-sm">
                {lead.phone && (
                  <a href={telHref(lead.phone)} className="flex items-center gap-2 hover:opacity-70">
                    <PhoneIcon style={{ color: "var(--accent)" }} />
                    {lead.phone}
                  </a>
                )}
                {lead.address && (
                  <div className="flex items-center gap-2 opacity-90">
                    <PinIcon style={{ color: "var(--accent)" }} />
                    {lead.address}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t pt-6 text-xs opacity-60 sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
            <p>© {new Date().getFullYear()} {lead.title}. All rights reserved.</p>
            <p>{category} — {place}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
