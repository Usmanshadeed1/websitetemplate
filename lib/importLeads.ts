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

export function importLeadsFromCsv(csvText: string, baseUrl: string): ImportResult {
  const parsed = Papa.parse<CsvRow>(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  const rows = parsed.data;
  let newlyAdded = 0;
  let alreadyImported = 0;
  let eligibleRows = 0;
  const leads: GeneratedLead[] = [];

  const outputRows = rows.map((row, index) => {
    const website = row["website"];
    const previewLinkColumn = { preview_link: "" };

    if (!isBlank(website)) {
      // Already has a website — not a target, leave preview_link blank.
      return { ...row, ...previewLinkColumn };
    }

    eligibleRows += 1;

    const placeId = row["place_id"]?.trim() || `row-${index}-${row["title"] ?? "unknown"}`;
    const existing = getLeadByPlaceId(placeId);

    if (existing) {
      alreadyImported += 1;
      const link = `${baseUrl}/site/${existing.slug}`;
      leads.push({ placeId, slug: existing.slug, title: existing.title, bucket: existing.bucket, link });
      return { ...row, preview_link: link };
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
    };

    upsertLead(lead);
    newlyAdded += 1;

    const link = `${baseUrl}/site/${lead.slug}`;
    leads.push({ placeId, slug: lead.slug, title: lead.title, bucket: lead.bucket, link });
    return { ...row, preview_link: link };
  });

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
