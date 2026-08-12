import type { GeneratedLead } from "./importLeads";

export type ImportActionResult =
  | {
      ok: true;
      fileName: string;
      totalRows: number;
      eligibleRows: number;
      newlyAdded: number;
      alreadyImported: number;
      outputCsv: string;
      leads: GeneratedLead[];
    }
  | { ok: false; error: string };
