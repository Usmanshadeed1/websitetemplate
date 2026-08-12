// Run once (locally is fine — Neon is the same database whether you connect
// from your machine or from Vercel) to create the leads table.
// Usage: npm run init-db

import { sql } from "../lib/db";

async function main() {
  await sql`
    CREATE TABLE IF NOT EXISTS leads (
      slug TEXT PRIMARY KEY,
      place_id TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category TEXT,
      keyword TEXT,
      bucket TEXT NOT NULL,
      location TEXT,
      address TEXT,
      phone TEXT,
      rating TEXT,
      reviews TEXT,
      description TEXT,
      photos JSONB NOT NULL DEFAULT '[]',
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `;
  console.log("Table 'leads' is ready.");
}

main().catch((err) => {
  console.error("Failed to set up the database:", err);
  process.exit(1);
});
