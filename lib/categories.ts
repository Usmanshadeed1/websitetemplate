// Maps the free-text "category" (or fallback "keyword") values coming out of
// the scraper CSV to one of our fixed template skin buckets.
//
// Real-world category strings vary a lot ("Contractor" vs "General contractor"
// vs "Custom home builder" vs "Remodeler" should all land on the same skin),
// so this is deliberately a "does this text contain any of these words" match,
// not an exact-match lookup. Anything unrecognized falls back to "generic" so
// nothing ever fails to render.

export const SKIN_BUCKETS = [
  "construction",
  "home-services",
  "retail",
  "food-hospitality",
  "professional-services",
  "beauty-wellness",
  "generic",
] as const;

export type SkinBucket = (typeof SKIN_BUCKETS)[number];

// Order matters: first matching bucket wins. Keep specific/common terms high.
const BUCKET_KEYWORDS: Record<Exclude<SkinBucket, "generic">, string[]> = {
  construction: [
    "contractor",
    "builder",
    "construction",
    "remodel",
    "renovation",
    "cabinet",
    "roofing",
    "roofer",
    "flooring",
    "mason",
    "carpenter",
    "concrete",
    "excavat",
    "electrician",
    "landscap",
  ],
  "home-services": [
    "plumb",
    "hvac",
    "heating",
    "cooling",
    "air condition",
    "cleaning",
    "pest control",
    "handyman",
    "locksmith",
    "moving",
    "mover",
    "appliance repair",
    "painter",
    "painting",
  ],
  retail: ["store", "shop", "boutique", "retail", "market", "furniture", "florist"],
  "food-hospitality": [
    "restaurant",
    "cafe",
    "coffee",
    "bakery",
    "bar",
    "catering",
    "food",
    "diner",
    "pizzeria",
    "hotel",
    "motel",
  ],
  "professional-services": [
    "law",
    "attorney",
    "accountant",
    "accounting",
    "consult",
    "insurance",
    "real estate",
    "realtor",
    "financial",
    "tax",
    "marketing",
    "agency",
  ],
  "beauty-wellness": [
    "salon",
    "spa",
    "barber",
    "nail",
    "beauty",
    "massage",
    "fitness",
    "gym",
    "yoga",
    "wellness",
    "dental",
    "dentist",
    "chiropract",
  ],
};

export function getBucketForCategory(category?: string | null, keyword?: string | null): SkinBucket {
  const haystack = `${category ?? ""} ${keyword ?? ""}`.toLowerCase().trim();
  if (!haystack) return "generic";

  for (const bucket of Object.keys(BUCKET_KEYWORDS) as Array<Exclude<SkinBucket, "generic">>) {
    if (BUCKET_KEYWORDS[bucket].some((word) => haystack.includes(word))) {
      return bucket;
    }
  }
  return "generic";
}
