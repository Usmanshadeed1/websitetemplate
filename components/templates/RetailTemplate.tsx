import { SKINS } from "@/lib/skins";
import { getCopy, fillFeature } from "@/lib/copy";
import { pickImages } from "@/lib/images";
import { Reveal } from "../ScrollFx";
import { MobileNav } from "../MobileNav";
import { SlotImage } from "../SlotImage";
import { PhoneIcon, PinIcon, FacebookIcon, InstagramIcon, BagIcon, GiftIcon, SparkleIcon, TagIcon } from "../icons";
import { RetailNewsletter } from "./RetailNewsletter";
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
  { href: "#shop", label: "Shop" },
  { href: "#story", label: "Our Story" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
];

const CATEGORIES = [
  { icon: SparkleIcon, label: "New Arrivals" },
  { icon: BagIcon, label: "Best Sellers" },
  { icon: GiftIcon, label: "Gift Ideas" },
  { icon: TagIcon, label: "On Sale" },
];

const SHOP_LABELS = ["The Shop Floor", "New Arrivals Wall", "Gift Wrapping Station"];

export function RetailTemplate({ lead }: { lead: PreviewLeadData }) {
  const skin = SKINS.retail;
  const copy = getCopy("retail", lead);
  const ratingNum = lead.rating ? parseFloat(lead.rating) : null;
  const borderSoft = "color-mix(in srgb, var(--ink) 10%, transparent)";
  const container = "mx-auto max-w-6xl px-6";
  const seedBase = lead.slug ?? lead.title;
  const shopImages = pickImages("retail", "landscape", seedBase, 3);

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
              style={{ backgroundColor: "var(--accent)", color: "#fff" }}
              aria-hidden
            >
              {lead.title.trim().charAt(0).toUpperCase()}
            </span>
            <span className="truncate text-sm font-semibold sm:text-base" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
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
              style={{ backgroundColor: "var(--ink)", color: "#fff" }}
            >
              Visit the Shop
            </a>
            <div className="lg:hidden">
              <MobileNav links={NAV_LINKS} phone={lead.phone} accent={skin.accent} ink={skin.ink} />
            </div>
          </div>
        </div>
      </header>

      {/* Hero — text left, collage photo right (main + overlapping accent square) */}
      <section className="py-14 sm:py-20">
        <div className={`${container} grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <span
              className="inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide"
              style={{ backgroundColor: "color-mix(in srgb, var(--accent) 15%, transparent)", color: "var(--accent-deep)" }}
            >
              {copy.eyebrow}
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] sm:text-5xl" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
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
                href="#shop"
                className="rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition-transform hover:scale-[1.03]"
                style={{ backgroundColor: "var(--accent)", color: "#fff" }}
              >
                Explore the Shop
              </a>
              {lead.phone && (
                <a
                  href={telHref(lead.phone)}
                  className="rounded-full border-2 px-6 py-3 text-sm font-semibold transition-colors hover:text-white"
                  style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
                >
                  Call {lead.phone}
                </a>
              )}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-xl sm:aspect-[5/4] lg:aspect-[4/5]">
              <SlotImage bucket="retail" shape="banner" seed={seedBase} priority sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden h-32 w-32 overflow-hidden rounded-2xl border-4 shadow-xl sm:block" style={{ borderColor: "var(--bg)" }}>
              <SlotImage bucket="retail" shape="square" seed={`${seedBase}-accent`} sizes="128px" />
            </div>
          </div>
        </div>
      </section>

      {/* Shop categories */}
      <Reveal>
        <section id="shop" className="scroll-mt-16 border-y" style={{ borderColor: borderSoft, backgroundColor: "var(--surface)" }}>
          <div className={`${container} py-16 sm:py-20`}>
            <h2 className="text-2xl font-semibold sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
              What You&apos;ll Find
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {CATEGORIES.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-3 rounded-2xl p-6 text-center transition-transform hover:-translate-y-1"
                  style={{ backgroundColor: "var(--bg)" }}
                >
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-full"
                    style={{ backgroundColor: "color-mix(in srgb, var(--accent) 16%, transparent)", color: "var(--accent-deep)" }}
                    aria-hidden
                  >
                    <Icon className="h-6 w-6" />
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

      {/* Why shop with us */}
      <Reveal className={`${container} py-16 sm:py-20`}>
        <h2 className="text-2xl font-semibold sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
          Why Shop With Us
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

      {/* Our story — image left, text right */}
      <Reveal>
        <section id="story" className="scroll-mt-16 border-y" style={{ borderColor: borderSoft, backgroundColor: "var(--surface)" }}>
          <div className={`${container} grid grid-cols-1 items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16`}>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl">
              <SlotImage bucket="retail" shape="landscape" seed={`${seedBase}-story`} sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--accent-deep)" }}>
                Our Story
              </p>
              <h2 className="mt-2 text-2xl font-semibold sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
                A shop built around what we&apos;d actually want to buy.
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

      {/* In the shop — gallery */}
      <Reveal className={`${container} py-16 sm:py-20`}>
        <h2 className="text-2xl font-semibold sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
          In the Shop
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {SHOP_LABELS.map((label, idx) => (
            <div key={label} className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
              <SlotImage
                bucket="retail"
                shape="landscape"
                src={shopImages[idx] ?? null}
                className="transition-transform duration-500 group-hover:scale-105"
                sizes="(min-width: 640px) 33vw, 100vw"
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.5) 0%, transparent 45%)" }} />
              <span className="absolute bottom-3 left-3 text-sm font-semibold text-white">{label}</span>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Reviews — real data only, no invented testimonials */}
      <Reveal>
        <section id="reviews" className="scroll-mt-16" style={{ backgroundColor: "var(--ink)", color: "#fff" }}>
          <div className={`${container} flex flex-col items-start gap-8 py-16 sm:flex-row sm:items-center sm:justify-between sm:py-20`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide opacity-70">Reviews</p>
              {ratingNum ? (
                <>
                  <div className="mt-3 flex items-baseline gap-3">
                    <span className="text-6xl font-semibold sm:text-7xl" style={{ fontFamily: "var(--font-grotesk)" }}>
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
                  New to Google — stop in and see what {lead.location ?? "your neighbors"} are talking about.
                </p>
              )}
            </div>
            <a
              href="#visit"
              className="shrink-0 rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition-transform hover:scale-[1.03]"
              style={{ backgroundColor: "var(--accent)", color: "#fff" }}
            >
              Plan Your Visit
            </a>
          </div>
        </section>
      </Reveal>

      {/* Visit + newsletter */}
      <Reveal>
        <section id="visit" className="scroll-mt-16">
          <div className={`${container} grid grid-cols-1 gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--accent-deep)" }}>
                Visit Us
              </p>
              <h2 className="mt-2 text-2xl font-semibold sm:text-3xl" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
                Come see it in person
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
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--accent-deep)" }}>
                Stay in the Loop
              </p>
              <h3 className="mt-2 text-xl font-semibold" style={{ fontFamily: "var(--font-grotesk)", color: "var(--ink)" }}>
                New arrivals, sales, and shop news
              </h3>
              <div className="mt-4">
                <RetailNewsletter />
              </div>
            </div>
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
                style={{ backgroundColor: "var(--accent)", color: "#fff" }}
                aria-hidden
              >
                {lead.title.trim().charAt(0).toUpperCase()}
              </span>
              <span className="text-base font-semibold" style={{ fontFamily: "var(--font-grotesk)" }}>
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
