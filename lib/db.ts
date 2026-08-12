import { neon } from "@neondatabase/serverless";

const connectionString = process.env.POSTGRES_URL;

if (!connectionString) {
  throw new Error(
    "POSTGRES_URL is not set. Locally, add it to .env.local (see the Neon dashboard's Quickstart tab). On Vercel, the Neon integration sets this automatically."
  );
}

export const sql = neon(connectionString);
