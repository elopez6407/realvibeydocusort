import { applyFolderStyle } from "./naming.ts";
import { joinPath } from "./paths.ts";
import type {
  AppSettings,
  FileKind,
  FileRecord,
  OrganizationStrategy,
} from "./types.ts";

const KIND_FOLDER: Record<FileKind, string> = {
  word: "Word",
  excel: "Excel",
  powerpoint: "PowerPoint",
  text: "Text",
  csv: "CSV",
  image: "Images",
  pdf: "PDF",
  unsupported: "Unsupported",
};

const STREAMLINED: Record<string, string> = {
  Finance: "Finance",
  Invoices: "Finance",
  Receipts: "Finance",
  Projects: "Projects",
  Reports: "Work",
  Contracts: "Work",
  Legal: "Work",
  "Human Resources": "Work",
  Administrative: "Work",
  Education: "Personal",
  Personal: "Personal",
  Research: "Work",
  Unknown: "Work",
};

const DETAILED: Record<string, string> = {
  Finance: "Finance/Budget",
  Invoices: "Finance/Invoices",
  Receipts: "Finance/Receipts",
  Projects: "Projects/Active",
  Reports: "Projects/Reports",
  Contracts: "Legal/Contracts",
  Legal: "Legal/Correspondence",
  "Human Resources": "Human Resources/Personnel",
  Administrative: "Administrative/Records",
  Education: "Education/Coursework",
  Personal: "Personal/Records",
  Research: "Research/Notes",
  Unknown: "Unknown",
};

function monthName(iso?: string): { year: string; month: string; quarter: string } {
  const d = iso ? new Date(iso) : new Date();
  if (Number.isNaN(d.getTime())) {
    return { year: "Unknown", month: "Unknown", quarter: "Unknown" };
  }
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const year = String(d.getUTCFullYear());
  const month = months[d.getUTCMonth()];
  const q = `Q${Math.floor(d.getUTCMonth() / 3) + 1}`;
  return { year, month, quarter: q };
}

export function folderFor(record: FileRecord, settings: AppSettings): string {
  if (!record.supported) return "Unsupported";
  if (record.userDecision === "keepOriginal") return "Kept_Original";

  const strategy: OrganizationStrategy = settings.organization;
  if (strategy === "fileType") return KIND_FOLDER[record.fileKind];

  if (strategy === "date") {
    if (!record.dateUsed) return "Undated";
    const { year, month, quarter } = monthName(record.dateUsed);
    if (settings.dateLayout === "yearQuarter") return `${year}/${quarter}`;
    return `${year}/${month}`;
  }

  const cat = record.classification || record.ai.category || "Unknown";
  if (strategy === "detailed") {
    const path = DETAILED[cat] ?? (cat.includes("/") ? cat : `Unknown/${cat}`);
    if (record.ai.relatedHint && /project/i.test(record.ai.relatedHint)) {
      return `Projects/${record.ai.relatedHint.replace(/^Project\s+/i, "Project_")}`;
    }
    return path;
  }

  if (strategy === "aiRecommended") {
    if (record.ai.relatedHint) {
      return `Projects/${record.ai.relatedHint.replace(/\s+/g, "_")}`;
    }
    return DETAILED[cat] ?? STREAMLINED[cat] ?? cat;
  }

  return STREAMLINED[cat] ?? "Work";
}

export function proposeLocation(record: FileRecord, settings: AppSettings): FileRecord {
  const reasons = [...record.reasons];
  let bucket = "Organized";
  let folder = folderFor(record, settings);

  if (!record.supported) {
    bucket = "Unsupported";
    folder = record.extension.replace(".", "").toUpperCase() || "Other";
    reasons.push("File type is not in the Version 1 support list");
  } else if (record.userDecision === "ignore") {
    record.proposedFolder = "";
    record.proposedPath = "";
    record.reasons = [...reasons, "User chose to ignore this file"];
    return record;
  } else if (record.duplicateStatus === "exact" && record.duplicateOf) {
    bucket = "Duplicates";
    folder = "Exact";
    reasons.push("Exact duplicate by SHA-256; original copy stays in Organized");
  } else if (
    (record.fileKind === "image" || record.fileKind === "pdf") &&
    !record.extractedText &&
    record.extractedContentStatus !== "ok"
  ) {
    bucket = "Review";
    folder = "Needs_Review";
    reasons.push(
      record.metadata.extractionError
        ? `Text extraction did not complete (${record.metadata.extractionError}); review the original file manually.`
        : "No document text was extracted; review the original file manually.",
    );
  } else if (
    record.metadata.ocrConfidence !== undefined &&
    Number(record.metadata.ocrConfidence) < 55
  ) {
    bucket = "Review";
    folder = "Needs_Review";
    reasons.push(
      `OCR confidence is low (${record.metadata.ocrConfidence}%); verify extracted text against the original before relying on suggestions.`,
    );
  } else if (record.classificationConfidence < 65) {
    bucket = "Review";
    folder = "Needs_Review";
    reasons.push("Classification confidence is low; routed to review instead of guessing.");
  }

  folder = applyFolderStyle(folder, settings.folderNaming);
  const destFolder = joinPath("DocuSort_Output", bucket, folder);
  record.proposedFolder = destFolder;
  record.proposedPath = joinPath(destFolder, record.proposedName);
  record.reasons = [...new Set(reasons)];
  return record;
}

export function applyPiiBucket(
  record: FileRecord,
  action: import("./types.ts").PiiAction,
): FileRecord {
  if (!record.pii.length) return record;
  if (action === "normal") {
    record.reasons = [...record.reasons, "Possible PII noted; organized normally at user request"];
    return record;
  }
  const folder =
    action === "secure"
      ? joinPath("DocuSort_Output", "Possible_PII")
      : joinPath("DocuSort_Output", "Review", "Possible_PII");
  record.proposedFolder = folder;
  record.proposedPath = joinPath(folder, record.proposedName);
  record.reasons = [
    ...record.reasons,
    action === "secure"
      ? "Possible sensitive information — copied to Possible_PII"
      : "Possible sensitive information — sent to Review",
  ];
  return record;
}
