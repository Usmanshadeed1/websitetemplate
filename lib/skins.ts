import type { SkinBucket } from "./categories";

export type SkinTokens = {
  label: string; // human-readable bucket name, for the harness index only
  ink: string; // primary text color
  bg: string; // page background
  surface: string; // card/panel background
  accent: string; // primary accent
  accentDeep: string; // darker accent, for hover/emphasis
  muted: string; // secondary text
  display: "grotesk" | "serif"; // which display font this skin uses
  pattern: "blueprint" | "ripple" | "shelf" | "weave" | "ledger" | "blob" | "dotgrid";
  radius: string; // corner rounding personality — sharp vs soft
  features: string[]; // trust bullets, {location}/{category} tokens allowed
  featureIcons: string[]; // one emoji per feature, same order
  ctaLine: string; // dedicated CTA-band headline
};

export const SKINS: Record<SkinBucket, SkinTokens> = {
  construction: {
    label: "Construction & Contractors",
    ink: "#0B1F4D",
    bg: "#F7F6F3",
    surface: "#FFFFFF",
    accent: "#F5C518",
    accentDeep: "#D9A812",
    muted: "#6B7280",
    display: "grotesk",
    pattern: "blueprint",
    radius: "0.375rem",
    features: [
      "Licensed & insured",
      "Free on-site estimates",
      "Local crews, no subcontracting games",
      "Warrantied workmanship",
    ],
    featureIcons: ["🛡️", "📋", "👷", "✅"],
    ctaLine: "Ready to get your project started?",
  },
  "home-services": {
    label: "Home Services",
    ink: "#0F1B3D",
    bg: "#F6F2EA",
    surface: "#FFFFFF",
    accent: "#F2790C",
    accentDeep: "#D9660A",
    muted: "#64748B",
    display: "grotesk",
    pattern: "ripple",
    radius: "0.75rem",
    features: [
      "Same-week appointments",
      "Upfront, flat-rate pricing",
      "Background-checked technicians",
      "Emergency calls welcome",
    ],
    featureIcons: ["📅", "💲", "🛡️", "🚨"],
    ctaLine: "Need help this week? We're ready.",
  },
  retail: {
    label: "Retail & Sales",
    ink: "#241A2E",
    bg: "#FBF6F1",
    surface: "#FFFFFF",
    accent: "#D14D72",
    accentDeep: "#A83259",
    muted: "#8A7B8F",
    display: "grotesk",
    pattern: "shelf",
    radius: "0.5rem",
    features: [
      "Locally owned & operated",
      "Curated in-store selection",
      "Friendly, no-pressure service",
      "Easy returns & exchanges",
    ],
    featureIcons: ["🏠", "🛍️", "🙂", "🔄"],
    ctaLine: "Come see what's new in the shop.",
  },
  "food-hospitality": {
    label: "Food & Hospitality",
    ink: "#2A2E1F",
    bg: "#F6F1E4",
    surface: "#FFFFFF",
    accent: "#C98A2B",
    accentDeep: "#9C6A1B",
    muted: "#7C7460",
    display: "serif",
    pattern: "weave",
    radius: "1rem",
    features: [
      "Made fresh daily",
      "Family-owned & operated",
      "Dine-in, takeout & catering",
      "Locally sourced ingredients",
    ],
    featureIcons: ["🌿", "👨‍👩‍👧", "🍽️", "🌾"],
    ctaLine: "Hungry yet? Come find out why locals love it here.",
  },
  "professional-services": {
    label: "Professional Services",
    ink: "#16202B",
    bg: "#EFF2F6",
    surface: "#FFFFFF",
    accent: "#B98A3E",
    accentDeep: "#8C6524",
    muted: "#5B6B7D",
    display: "serif",
    pattern: "ledger",
    radius: "0.25rem",
    features: [
      "Free initial consultation",
      "Licensed & credentialed",
      "Clear, upfront pricing",
      "Serving {location} for years",
    ],
    featureIcons: ["💬", "🎓", "💲", "📍"],
    ctaLine: "Have a question? Let's talk it through.",
  },
  "beauty-wellness": {
    label: "Beauty & Wellness",
    ink: "#2E2430",
    bg: "#FBF3F6",
    surface: "#FFFFFF",
    accent: "#B98CA5",
    accentDeep: "#8C5F76",
    muted: "#8A7686",
    display: "grotesk",
    pattern: "blob",
    radius: "1.5rem",
    features: [
      "Certified & experienced staff",
      "Relaxing, private setting",
      "Walk-ins welcome",
      "Premium products only",
    ],
    featureIcons: ["🎓", "🌸", "🚪", "✨"],
    ctaLine: "Ready to book your next visit?",
  },
  generic: {
    label: "General Business",
    ink: "#1E2430",
    bg: "#F4F5F7",
    surface: "#FFFFFF",
    accent: "#4C5FD5",
    accentDeep: "#38439E",
    muted: "#6B7280",
    display: "grotesk",
    pattern: "dotgrid",
    radius: "0.625rem",
    features: [
      "Locally trusted",
      "Straightforward pricing",
      "Friendly, responsive service",
      "Highly rated by neighbors",
    ],
    featureIcons: ["🤝", "💲", "🙂", "⭐"],
    ctaLine: "Ready to get in touch?",
  },
};
