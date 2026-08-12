import type { SkinBucket } from "./categories";

export type CopyInput = {
  title: string;
  category?: string | null;
  location?: string | null;
  address?: string | null;
};

type CopySet = {
  eyebrow: string;
  headline: string;
  subhead: (i: CopyInput) => string;
  about: (i: CopyInput) => string;
};

function place(i: CopyInput): string {
  return i.address?.split(",")[1]?.trim() || i.address?.trim() || i.location?.trim() || "the area";
}

function categoryLabel(i: CopyInput): string {
  return (i.category || "local business").toLowerCase();
}

const COPY: Record<SkinBucket, CopySet> = {
  construction: {
    eyebrow: "Built right, the first time",
    headline: "Quality work, done on schedule",
    subhead: (i) => `${i.title} brings hands-on ${categoryLabel(i)} experience to ${place(i)} — no surprises, no shortcuts.`,
    about: (i) =>
      `${i.title} is a locally run ${categoryLabel(i)} serving ${place(i)} and the surrounding area. Every job starts with a clear estimate and ends with work you can trust for years to come.`,
  },
  "home-services": {
    eyebrow: "Fast, reliable help when you need it",
    headline: "Help is closer than you think",
    subhead: (i) => `${i.title} keeps homes in ${place(i)} running smoothly, with technicians who show up on time and explain what they're doing.`,
    about: (i) =>
      `${i.title} has been the go-to ${categoryLabel(i)} for homeowners in ${place(i)}. Straightforward pricing, real people on the phone, and work that's actually finished when they say it is.`,
  },
  retail: {
    eyebrow: "A local favorite",
    headline: "Worth the trip in",
    subhead: (i) => `${i.title} is a ${categoryLabel(i)} in ${place(i)} known for a hand-picked selection and people who actually know the stock.`,
    about: (i) =>
      `${i.title} has been serving shoppers in ${place(i)} with a carefully chosen selection and service that puts big-box stores to shame. Stop in and see what's new.`,
  },
  "food-hospitality": {
    eyebrow: "A neighborhood favorite",
    headline: "Come hungry",
    subhead: (i) => `${i.title} serves up ${categoryLabel(i)} in ${place(i)} the way it should be — fresh, generous, and worth coming back for.`,
    about: (i) =>
      `${i.title} is a ${categoryLabel(i)} rooted in ${place(i)}, serving food made with care and served with a smile. Dine in, take it to go, or ask about catering for your next event.`,
  },
  "professional-services": {
    eyebrow: "Straightforward advice, real results",
    headline: "Expertise you can actually reach",
    subhead: (i) => `${i.title} provides ${categoryLabel(i)} services to clients in ${place(i)}, with clear answers and no runaround.`,
    about: (i) =>
      `${i.title} has helped clients throughout ${place(i)} navigate ${categoryLabel(i)} matters with confidence. Every engagement starts with a conversation, not a sales pitch.`,
  },
  "beauty-wellness": {
    eyebrow: "Feel like yourself again",
    headline: "Your time, well spent",
    subhead: (i) => `${i.title} offers ${categoryLabel(i)} services in ${place(i)} in a calm space, with people who take the time to get it right.`,
    about: (i) =>
      `${i.title} is a trusted ${categoryLabel(i)} serving ${place(i)}, built around quality care and a space where clients can actually relax.`,
  },
  generic: {
    eyebrow: "A local business worth knowing",
    headline: "Here to help",
    subhead: (i) => `${i.title} is a ${categoryLabel(i)} serving ${place(i)}, with a reputation built on getting it right.`,
    about: (i) =>
      `${i.title} has been serving customers in ${place(i)} with the kind of straightforward, reliable service that keeps people coming back.`,
  },
};

export function getCopy(bucket: SkinBucket, input: CopyInput) {
  const set = COPY[bucket];
  return {
    eyebrow: set.eyebrow,
    headline: set.headline,
    subhead: set.subhead(input),
    about: set.about(input),
  };
}

export function fillFeature(template: string, input: CopyInput): string {
  return template.replace("{location}", place(input)).replace("{category}", categoryLabel(input));
}
