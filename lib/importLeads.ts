import Papa from "papaparse";
import { getBucketForCategory, type SkinBucket } from "./categories";
import { generateSlug } from "./slug";
import { getLeadByPlaceId, upsertLead, type Lead } from "./store";

type CsvRow = Record<string, string | undefined>;

export type GeneratedLead = { placeId: string; slug: string; title: string; bucket: SkinBucket; link: string };

export type ImportResult = {
  totalRows: number;
  eligibleRows: number; // no-website rows found in this file
  newlyAdded: number; // eligible rows that became a brand-new lead
  alreadyImported: number; // eligible rows that matched an existing lead (idempotent re-import)
  outputCsv: string; // original columns + preview_link, same row order
  leads: GeneratedLead[]; // every eligible lead, for the admin review table (with template override)
};

function isBlank(value: string | undefined): boolean {
  return !value || value.trim() === "";
}

// Every lead created by one call belongs to the same batch, so a whole upload
// can be found and deleted together later (see /batches).
export async function importLeadsFromCsv(csvText: string, baseUrl: string, batchName: string | null = null): Promise<ImportResult> {
  const batchId = crypto.randomUUID();
  const parsed = Papa.parse<CsvRow>(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  const rows = parsed.data;
  let newlyAdded = 0;
  let alreadyImported = 0;
  let eligibleRows = 0;
  const leads: GeneratedLead[] = [];
  const outputRows: Record<string, string>[] = [];

  // Sequential (not Promise.all) — keeps this gentle on the database's
  // connection pool, which matters more than raw speed for a batch import.
  for (let index = 0; index < rows.length; index++) {
    const row = rows[index];
    const website = row["website"];

    if (!isBlank(website)) {
      // Already has a website — not a target, leave preview_link blank.
      outputRows.push({ ...row, preview_link: "" });
      continue;
    }

    eligibleRows += 1;

    const placeId = row["place_id"]?.trim() || `row-${index}-${row["title"] ?? "unknown"}`;
    const existing = await getLeadByPlaceId(placeId);

    if (existing) {
      alreadyImported += 1;
      const link = `${baseUrl}/site/${existing.slug}`;
      leads.push({ placeId, slug: existing.slug, title: existing.title, bucket: existing.bucket, link });
      outputRows.push({ ...row, preview_link: link });
      continue;
    }

    const title = row["title"]?.trim() || "Business";
    const category = row["category"]?.trim() || null;
    const keyword = row["keyword"]?.trim() || null;

    const lead: Lead = {
      slug: generateSlug(title),
      placeId,
      title,
      category,
      keyword,
      bucket: getBucketForCategory(category, keyword),
      location: row["location"]?.trim() || null,
      address: row["address"]?.trim() || null,
      phone: row["phone"]?.trim() || null,
      rating: row["rating"]?.trim() || null,
      reviews: row["reviews"]?.trim() || null,
      description: row["description"]?.trim() || null,
      photos: row["photos"]
        ? row["photos"].split("|").map((p) => p.trim()).filter(Boolean)
        : [],
      createdAt: new Date().toISOString(),
      batchId,
      batchName,
    };

    await upsertLead(lead);
    newlyAdded += 1;

    const link = `${baseUrl}/site/${lead.slug}`;
    leads.push({ placeId, slug: lead.slug, title: lead.title, bucket: lead.bucket, link });
    outputRows.push({ ...row, preview_link: link });
  }

  const outputCsv = Papa.unparse(outputRows);

  return {
    totalRows: rows.length,
    eligibleRows,
    newlyAdded,
    alreadyImported,
    outputCsv,
    leads,
  };
}
