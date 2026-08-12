// Local storage adapter — a single JSON file, zero setup, zero external
// service. This is the ONLY module that touches storage; when this is later
// deployed to Vercel, this file gets swapped for one backed by Vercel's own
// built-in storage, and nothing else in the app has to change.

import fs from "fs";
import path from "path";
import { SKIN_BUCKETS, type SkinBucket } from "./categories";

export type Lead = {
  slug: string;
  placeId: string;
  title: string;
  category: string | null;
  keyword: string | null;
  bucket: SkinBucket;
  location: string | null;
  address: string | null;
  phone: string | null;
  rating: string | null;
  reviews: string | null;
  description: string | null;
  photos: string[];
  createdAt: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "leads.json");

function ensureDataFile(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, "[]", "utf-8");
  }
}

function readAll(): Lead[] {
  ensureDataFile();
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  try {
    return JSON.parse(raw) as Lead[];
  } catch {
    return [];
  }
}

function writeAll(leads: Lead[]): void {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(leads, null, 2), "utf-8");
}

export function listLeads(): Lead[] {
  return readAll();
}

export function getLeadBySlug(slug: string): Lead | undefined {
  return readAll().find((l) => l.slug === slug);
}

export function getLeadByPlaceId(placeId: string): Lead | undefined {
  return readAll().find((l) => l.placeId === placeId);
}

/** Insert a new lead, or return the existing one unchanged if this placeId was already imported (idempotent re-imports). */
export function upsertLead(lead: Lead): Lead {
  const leads = readAll();
  const existing = leads.find((l) => l.placeId === lead.placeId);
  if (existing) return existing;
  leads.push(lead);
  writeAll(leads);
  return lead;
}

/** Manually override which template category a lead was auto-assigned to. */
export function updateLeadBucket(placeId: string, bucket: SkinBucket): Lead | undefined {
  if (!(SKIN_BUCKETS as readonly string[]).includes(bucket)) return undefined;
  const leads = readAll();
  const lead = leads.find((l) => l.placeId === placeId);
  if (!lead) return undefined;
  lead.bucket = bucket;
  writeAll(leads);
  return lead;
}
