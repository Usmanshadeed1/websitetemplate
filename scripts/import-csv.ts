// Terminal test runner for Phase 1. Not the final admin UI (that's Phase 4) —
// this exists so we can verify the import pipeline works against a real CSV
// before building anything visual on top of it.
//
// Usage: npm run import-csv -- path/to/file.csv

import fs from "fs";
import path from "path";
import { importLeadsFromCsv } from "../lib/importLeads";

const inputArg = process.argv[2];

if (!inputArg) {
  console.error("Usage: npm run import-csv -- path/to/file.csv");
  process.exit(1);
}

const inputPath = path.resolve(process.cwd(), inputArg);

if (!fs.existsSync(inputPath)) {
  console.error(`File not found: ${inputPath}`);
  process.exit(1);
}

const csvText = fs.readFileSync(inputPath, "utf-8");
const baseUrl = process.env.PREVIEW_BASE_URL || "http://localhost:3000";

const result = importLeadsFromCsv(csvText, baseUrl);

const parsedName = path.parse(inputPath);
const outputPath = path.join(parsedName.dir, `${parsedName.name}_with_links.csv`);
fs.writeFileSync(outputPath, result.outputCsv, "utf-8");

console.log("Import complete.");
console.log(`  Total rows in file:        ${result.totalRows}`);
console.log(`  No-website (eligible):     ${result.eligibleRows}`);
console.log(`  New leads created:         ${result.newlyAdded}`);
console.log(`  Already imported before:   ${result.alreadyImported}`);
console.log(`  Output CSV written to:     ${outputPath}`);
