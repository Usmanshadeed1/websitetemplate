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
  // Added later: which CSV upload each lead came from (see /batches).
  await sql`ALTER TABLE leads ADD COLUMN IF NOT EXISTS batch_id TEXT`;
  await sql`ALTER TABLE leads ADD COLUMN IF NOT EXISTS batch_name TEXT`;
  await sql`CREATE INDEX IF NOT EXISTS leads_batch_id_idx ON leads (batch_id)`;
  console.log("Table 'leads' is ready.");
}

main().catch((err) => {
  console.error("Failed to set up the database:", err);
  process.exit(1);
});
