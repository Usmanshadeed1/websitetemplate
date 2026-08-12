import { SKINS } from "@/lib/skins";
import { getCopy, fillFeature } from "@/lib/copy";
import { pickImages } from "@/lib/images";
import { Reveal } from "../ScrollFx";
import { MobileNav } from "../MobileNav";
import { SlotImage } from "../SlotImage";
import { PhoneIcon, PinIcon, FacebookIcon, InstagramIcon, UtensilsIcon, BagIcon, TruckIcon, UsersIcon } from "../icons";
import { FoodReservationForm } from "./FoodReservationForm";
import type { PreviewLeadData } from "@/lib/leadTypes";

function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function Stars({ rating, size = "text-base" }: { rating: number; size?: string }) {
  const full = Math.round(rating);
  return (
    <span aria-hidden className={`tracking-tight ${size}`} style={{ color: "var(--accent)" }}>
      {"★".repeat(Math.min(5, full))}
      <span style={{ color: "var(--muted)" }}>{"★".repeat(Math.max(0, 5 - full))}</span>
    </span>
  );
}

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
];

const SERVICE_TYPES = [
  { icon: UtensilsIcon, label: "Dine-In" },
  { icon: BagIcon, label: "Takeout" },
  { icon: TruckIcon, label: "Catering" },
  { icon: UsersIcon, label: "Private Events" },
];

const GALLERY_LABELS = ["The Dining Room", "Fresh Off the Line", "Behind the Counter"];

export function FoodHospitalityTemplate({ lead }: { lead: PreviewLeadData }) {
  const skin = SKINS["food-hospitality"];
  const copy = getCopy("food-hospitality", lead);
  const ratingNum = lead.rating ? parseFloat(lead.rating) : null;
  const borderSoft = "color-mix(in srgb, var(--ink) 10%, transparent)";
  const container = "mx-auto max-w-6xl px-6";
  const seedBase = lead.slug ?? lead.title;
  const category = lead.category || "restaurant";
  const place = lead.location ?? "your area";
  const galleryImages = pickImages("food-hospitality", "landscape", seedBase, 3);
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
      <header className="sticky top-0 z-20 border-b" style={{ borderColor: borderSoft, backgroundColor: "color-mix(in srgb, var(--surface) 92%, transparent)" }}>
        <div className={`${container} flex h-[64px] items-center justify-between gap-4 backdrop-blur`}>
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
              style={{ backgroundColor: "var(--ink)", color: "var(--accent)", fontFamily: serifFont }}
              aria-hidden
            >
              {lead.title.trim().charAt(0).toUpperCase()}
            </span>
            <span className="truncate text-base font-semibold italic sm:text-lg" style={{ fontFamily: serifFont, color: "var(--ink)" }}>
              {lead.title}
            </span>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium lg:flex" style={{ color: "var(--ink)" }}>
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="transition-opacity hover:opacity-60">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#visit"
              className="hidden rounded-full px-4 py-2 text-xs font-semibold shadow-sm transition-transform hover:scale-105 sm:inline-block"
              style={{ backgroundColor: "var(--accent)", color: "#fff" }}
            >
              Visit Us
            </a>
            <div className="lg:hidden">
              <MobileNav links={NAV_LINKS} phone={lead.phone} accent={skin.accent} ink={skin.ink} />
            </div>
          </div>
        </div>
      </header>

      {/* Hero — full-bleed photo, warm overlay, serif headline */}
      <section className="relative">
        <div className="relative h-[70vh] min-h-[480px] w-full sm:h-[80vh]">
          <SlotImage bucket="food-hospitality" shape="banner" seed={seedBase} priority sizes="100vw" />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(0deg, rgba(30,24,14,0.82) 0%, rgba(30,24,14,0.35) 50%, rgba(30,24,14,0.1) 100%)" }}
          />
          <div className="absolute inset-x-0 bottom-0">
            <div className={`${container} pb-14 pt-10 sm:pb-20`}>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
                {copy.eyebrow}
              </span>
              <h1
                className="mt-4 max-w-2xl text-4xl italic leading-[1.1] text-white sm:text-6xl"
                style={{ fontFamily: serifFont }}
              >
                {copy.headline}.
              </h1>
              <p className="mt-5 max-w-lg text-base text-white/85 sm:text-lg">{copy.subhead}</p>

              {ratingNum && (
                <div className="mt-5 flex items-center gap-2 text-sm text-white/90">
                  <Stars rating={ratingNum} />
                  <span className="font-medium">{lead.rating}</span>
                  {lead.reviews && <span className="opacity-80">({lead.reviews} reviews)</span>}
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#visit"
                  className="rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition-transform hover:scale-[1.03]"
                  style={{ backgroundColor: "var(--accent)", color: "#fff" }}
                >
                  Reserve a Table
                </a>
                {lead.phone && (
                  <a
                    href={telHref(lead.phone)}
                    className="rounded-full border-2 border-white/80 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[var(--ink)]"
                  >
                    Call {lead.phone}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service types */}
      <Reveal>
        <section className="border-b" style={{ borderColor: borderSoft, backgroundColor: "var(--surface)" }}>
          <div className={`${container} py-10`}>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {SERVICE_TYPES.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 text-center">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-full"
                    style={{ backgroundColor: "color-mix(in srgb, var(--accent) 16%, transparent)", color: "var(--accent-deep)" }}
                    aria-hidden
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* What we're known for */}
      <Reveal className={`${container} py-16 sm:py-20`}>
        <p className="text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: "var(--accent-deep)" }}>
          What We&apos;re Known For
        </p>
        <h2 className="mt-2 max-w-lg text-2xl italic sm:text-3xl" style={{ fontFamily: serifFont, color: "var(--ink)" }}>
          The little things, done consistently
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skin.features.map((f, idx) => (
            <div key={f} className="rounded-2xl p-5 shadow-sm" style={{ backgroundColor: "var(--surface)" }}>
              <span className="text-xl" aria-hidden>
                {skin.featureIcons[idx]}
              </span>
              <p className="mt-3 text-sm font-medium" style={{ color: "var(--ink)" }}>
                {fillFeature(f, lead)}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* About — image left, story right */}
      <Reveal>
        <section id="about" className="scroll-mt-16 border-y" style={{ borderColor: borderSoft, backgroundColor: "var(--surface)" }}>
          <div className={`${container} grid grid-cols-1 items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16`}>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl">
              <SlotImage bucket="food-hospitality" shape="landscape" seed={`${seedBase}-about`} sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: "var(--accent-deep)" }}>
                Our Story
              </p>
              <h2 className="mt-2 text-2xl italic sm:text-3xl" style={{ fontFamily: serifFont, color: "var(--ink)" }}>
                Food worth slowing down for.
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
          </div>
        </section>
      </Reveal>

      {/* Gallery */}
      <Reveal>
        <div id="gallery" className={`${container} scroll-mt-16 py-16 sm:py-20`}>
          <h2 className="text-2xl italic sm:text-3xl" style={{ fontFamily: serifFont, color: "var(--ink)" }}>
            A Look Inside
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {GALLERY_LABELS.map((label, idx) => (
              <div key={label} className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
                <SlotImage
                  bucket="food-hospitality"
                  shape="landscape"
                  src={galleryImages[idx] ?? null}
                  className="transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 640px) 33vw, 100vw"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.5) 0%, transparent 45%)" }} />
                <span className="absolute bottom-3 left-3 text-sm font-semibold text-white">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Reviews — real data only, no invented testimonials */}
      <Reveal>
        <section id="reviews" className="scroll-mt-16" style={{ backgroundColor: "var(--ink)", color: "#fff" }}>
          <div className={`${container} flex flex-col items-start gap-8 py-16 sm:flex-row sm:items-center sm:justify-between sm:py-20`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] opacity-70">Reviews</p>
              {ratingNum ? (
                <>
                  <div className="mt-3 flex items-baseline gap-3">
                    <span className="text-6xl italic sm:text-7xl" style={{ fontFamily: serifFont }}>
                      {lead.rating}
                    </span>
                    <span className="text-xl opacity-70">/ 5</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <Stars rating={ratingNum} size="text-2xl" />
                    <span className="opacity-90">{lead.reviews ?? "several"} Google reviews</span>
                  </div>
                </>
              ) : (
                <p className="mt-3 max-w-md text-lg opacity-90">
                  New to Google — come find out why {place} is talking about us.
                </p>
              )}
            </div>
            {lead.phone && (
              <a
                href={telHref(lead.phone)}
                className="shrink-0 rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition-transform hover:scale-[1.03]"
                style={{ backgroundColor: "var(--accent)", color: "#fff" }}
              >
                Call {lead.phone}
              </a>
            )}
          </div>
        </section>
      </Reveal>

      {/* Visit + reservation request */}
      <Reveal>
        <section id="visit" className="scroll-mt-16">
          <div className={`${container} grid grid-cols-1 gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: "var(--accent-deep)" }}>
                Visit Us
              </p>
              <h2 className="mt-2 text-2xl italic sm:text-3xl" style={{ fontFamily: serifFont, color: "var(--ink)" }}>
                We&apos;d love to have you
              </h2>
              <div className="mt-5 space-y-2 text-sm">
                {lead.address && (
                  <div className="flex items-center gap-2.5" style={{ color: "var(--ink)" }}>
                    <PinIcon style={{ color: "var(--accent-deep)" }} />
                    {lead.address}
                  </div>
                )}
                {lead.phone && (
                  <a href={telHref(lead.phone)} className="flex items-center gap-2.5 font-medium hover:opacity-70" style={{ color: "var(--ink)" }}>
                    <PhoneIcon style={{ color: "var(--accent-deep)" }} />
                    {lead.phone}
                  </a>
                )}
              </div>
              <p className="mt-6 text-sm" style={{ color: "var(--muted)" }}>
                Serving {category.toLowerCase()} in {place} — reach out any time for today&apos;s hours.
              </p>
            </div>

            <FoodReservationForm />
          </div>
        </section>
      </Reveal>

      {/* Footer */}
      <footer style={{ backgroundColor: "var(--ink)", color: "#fff" }}>
        <div className={`${container} py-10 sm:py-12`}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                style={{ backgroundColor: "var(--accent)", color: "#fff", fontFamily: serifFont }}
                aria-hidden
              >
                {lead.title.trim().charAt(0).toUpperCase()}
              </span>
              <span className="text-base font-semibold italic" style={{ fontFamily: serifFont }}>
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
          <div className="mt-8 flex flex-col gap-2 border-t pt-6 text-xs opacity-60 sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
            <p>© {new Date().getFullYear()} {lead.title}. All rights reserved.</p>
            {lead.address && <p>{lead.address}</p>}
          </div>
        </div>
      </footer>
    </div>
  );
}
