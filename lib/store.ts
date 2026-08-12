// Postgres-backed storage adapter (Neon). This is the ONLY module that
// touches the database — nothing else in the app runs SQL directly. Same
// database whether the app is running on your machine or on Vercel, so a
// lead imported locally shows up on the live site immediately.

import { sql } from "./db";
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

// The `neon()` tagged-template driver returns snake_case rows matching the
// column names — this maps a raw DB row back to our camelCase Lead shape.
function rowToLead(row: Record<string, unknown>): Lead {
  return {
    slug: row.slug as string,
    placeId: row.place_id as string,
    title: row.title as string,
    category: row.category as string | null,
    keyword: row.keyword as string | null,
    bucket: row.bucket as SkinBucket,
    location: row.location as string | null,
    address: row.address as string | null,
    phone: row.phone as string | null,
    rating: row.rating as string | null,
    reviews: row.reviews as string | null,
    description: row.description as string | null,
    photos: (row.photos as string[] | null) ?? [],
    createdAt: (row.created_at as Date).toISOString(),
  };
}

export async function listLeads(): Promise<Lead[]> {
  const rows = await sql`SELECT * FROM leads ORDER BY created_at ASC`;
  return rows.map(rowToLead);
}

export async function getLeadBySlug(slug: string): Promise<Lead | undefined> {
  const rows = await sql`SELECT * FROM leads WHERE slug = ${slug} LIMIT 1`;
  return rows[0] ? rowToLead(rows[0]) : undefined;
}

export async function getLeadByPlaceId(placeId: string): Promise<Lead | undefined> {
  const rows = await sql`SELECT * FROM leads WHERE place_id = ${placeId} LIMIT 1`;
  return rows[0] ? rowToLead(rows[0]) : undefined;
}

/** Insert a new lead, or return the existing one unchanged if this placeId was already imported (idempotent re-imports). */
export async function upsertLead(lead: Lead): Promise<Lead> {
  const existing = await getLeadByPlaceId(lead.placeId);
  if (existing) return existing;

  const rows = await sql`
    INSERT INTO leads (slug, place_id, title, category, keyword, bucket, location, address, phone, rating, reviews, description, photos, created_at)
    VALUES (${lead.slug}, ${lead.placeId}, ${lead.title}, ${lead.category}, ${lead.keyword}, ${lead.bucket}, ${lead.location}, ${lead.address}, ${lead.phone}, ${lead.rating}, ${lead.reviews}, ${lead.description}, ${JSON.stringify(lead.photos)}, ${lead.createdAt})
    ON CONFLICT (place_id) DO NOTHING
    RETURNING *
  `;
  // If two requests raced on the same placeId, the row already exists — fetch it instead.
  if (rows[0]) return rowToLead(rows[0]);
  const nowExisting = await getLeadByPlaceId(lead.placeId);
  return nowExisting ?? lead;
}

/** Manually override which template category a lead was auto-assigned to. */
export async function updateLeadBucket(placeId: string, bucket: SkinBucket): Promise<Lead | undefined> {
  if (!(SKIN_BUCKETS as readonly string[]).includes(bucket)) return undefined;
  const rows = await sql`
    UPDATE leads SET bucket = ${bucket} WHERE place_id = ${placeId} RETURNING *
  `;
  return rows[0] ? rowToLead(rows[0]) : undefined;
}
