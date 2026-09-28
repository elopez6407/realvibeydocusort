import type { CustomRule, FileRecord } from "./types.ts";

export function applyRules(record: FileRecord, rules: CustomRule[]): FileRecord {
  for (const rule of rules) {
    if (!rule.enabled) continue;
    if (rule.filenameContains && !record.originalName.toLowerCase().includes(rule.filenameContains.toLowerCase())) {
      continue;
    }
    if (rule.extension) {
      const ext = rule.extension.replace(/^\./, "").toLowerCase();
      if (record.extension.replace(/^\./, "").toLowerCase() !== ext) continue;
    }
    if (rule.piiHigh && !record.pii.some((p) => p.confidence === "HIGH")) continue;
    if (rule.duplicateExact && record.duplicateStatus !== "exact") continue;
    record.classification = rule.category.split("/")[0] ?? rule.category;
    record.proposedFolder = `DocuSort_Output/Organized/${rule.category}`;
    record.reasons = [...record.reasons, `Custom rule “${rule.name}” applied`];
    break;
  }
  return record;
}
