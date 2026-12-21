// Terminal test runner — lets us verify the import pipeline against a real
// CSV without going through the browser admin UI.
//
// Usage: npm run import-csv -- path/to/file.csv

import fs from "fs";
import path from "path";
import { importLeadsFromCsv } from "../lib/importLeads";

async function main() {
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

  const result = await importLeadsFromCsv(csvText, baseUrl, path.basename(inputPath));

  const parsedName = path.parse(inputPath);
  const outputPath = path.join(parsedName.dir, `${parsedName.name}_with_links.csv`);
  fs.writeFileSync(outputPath, result.outputCsv, "utf-8");

  console.log("Import complete.");
  console.log(`  Total rows in file:        ${result.totalRows}`);
  console.log(`  No-website (eligible):     ${result.eligibleRows}`);
  console.log(`  New leads created:         ${result.newlyAdded}`);
  console.log(`  Already imported before:   ${result.alreadyImported}`);
  console.log(`  Output CSV written to:     ${outputPath}`);
}

main().catch((err) => {
  console.error("Import failed:", err);
  process.exit(1);
});
