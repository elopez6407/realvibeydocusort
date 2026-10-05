import { APP_VERSION, type AppSettings, type FileRecord } from "./types.ts";
import { piiLabel } from "./pii.ts";
import { duplicateLabel } from "./duplicates.ts";

export function buildManifest(opts: {
  folderName: string;
  settings: AppSettings;
  records: FileRecord[];
  startedAt: string;
  finishedAt: string;
}): string {
  const { folderName, settings, records, startedAt, finishedAt } = opts;
  const lines: string[] = [
    "DOCUSORT MANIFEST",
    `Application version: ${APP_VERSION}`,
    `Processing started: ${startedAt}`,
    `Processing finished: ${finishedAt}`,
    `Input: ${folderName}`,
    "Output: DocuSort_Output/ (downloadable archive — originals untouched)",
    `Organization strategy: ${settings.organization}`,
    `File naming: ${settings.fileNaming}`,
    `Folder naming: ${settings.folderNaming}`,
    `Numbering: ${settings.numbering}`,
    `Date placement: ${settings.datePlacement}`,
    `SortAI: ${settings.sortAiEnabled ? "enabled (on-device)" : "disabled"}`,
    `PII detection: ${settings.piiDetection ? "enabled" : "disabled"}`,
    `Duplicate detection: ${settings.duplicateDetection ? "enabled" : "disabled"}`,
    "",
    `Files processed: ${records.filter((r) => r.userDecision !== "ignore").length}`,
    `Files skipped (ignored): ${records.filter((r) => r.userDecision === "ignore").length}`,
    `Unsupported: ${records.filter((r) => !r.supported).length}`,
    "",
    "FILE ACTIONS",
    "------------",
  ];

  for (const rec of records) {
    lines.push(
      [
        rec.relativePath,
        "  →",
        rec.userDecision === "ignore" ? "(ignored)" : rec.proposedPath,
        `  decision: ${rec.userDecision}`,
        rec.hash ? `  hash: ${rec.hash}` : "",
        rec.pii.length ? `  possible PII: ${rec.pii.map((p) => `${piiLabel(p.kind)} ${p.masked} (${p.confidence})`).join("; ")}` : "",
        rec.duplicateStatus !== "unique" ? `  duplicate: ${duplicateLabel(rec.duplicateStatus)}` : "",
        rec.ai.available ? `  SortAI: ${rec.ai.confidence}% — ${rec.ai.semanticName}` : "  SortAI: unavailable",
        rec.tags.length ? `  tags: ${rec.tags.join(", ")}` : "",
        rec.entities?.length
          ? `  extracted entities: ${rec.entities.map((entity) => `${entity.kind}: ${entity.value}`).join("; ")}`
          : "",
        rec.metadata.tagMetadata ? `  tag metadata: ${rec.metadata.tagMetadata}` : "",
        rec.metadata.ocrEngine
          ? `  OCR: ${rec.metadata.ocrEngine}; confidence ${rec.metadata.ocrConfidence ?? "unknown"}%`
          : "",
        rec.metadata.extractionError ? `  extraction error: ${rec.metadata.extractionError}` : "",
        rec.userDecision !== "accept" ? `  user override: ${rec.userDecision}` : "",
        rec.reasons.length ? `  why: ${rec.reasons.join("; ")}` : "",
        rec.error ? `  error: ${rec.error}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    );
    lines.push("");
  }
  lines.push(
    "PII pattern matches are masked. Extracted entities and metadata can contain document values; review this report before sharing. Original files were not modified.",
  );
  return lines.join("\n");
}

export function buildSummary(records: FileRecord[]): string {
  const count = (pred: (r: FileRecord) => boolean) => records.filter(pred).length;
  const byKind = {
    WORD: count((r) => r.fileKind === "word"),
    EXCEL: count((r) => r.fileKind === "excel"),
    POWERPOINT: count((r) => r.fileKind === "powerpoint"),
    TEXT: count((r) => r.fileKind === "text" || r.fileKind === "csv"),
    IMAGES: count((r) => r.fileKind === "image"),
    PDF: count((r) => r.fileKind === "pdf"),
  };
  return [
    `FILES PROCESSED: ${records.length}`,
    "",
    `WORD: ${byKind.WORD}`,
    `EXCEL: ${byKind.EXCEL}`,
    `POWERPOINT: ${byKind.POWERPOINT}`,
    `TEXT: ${byKind.TEXT}`,
    `IMAGES: ${byKind.IMAGES}`,
    `PDF: ${byKind.PDF}`,
    "",
    `POSSIBLE PII: ${count((r) => r.pii.length > 0)}`,
    `DUPLICATES: ${count((r) => r.duplicateStatus === "exact")}`,
    `REVIEW REQUIRED: ${count((r) => r.proposedFolder.includes("/Review"))}`,
    `UNSUPPORTED: ${count((r) => !r.supported)}`,
    "",
    `AI ANALYZED: ${count((r) => r.ai.available)}`,
    `AI RENAMING SUGGESTIONS: ${count((r) => r.ai.available && r.ai.semanticName.length > 0)}`,
    "",
    `ERRORS: ${count((r) => Boolean(r.error))}`,
    "",
    "Original files remain untouched.",
  ].join("\n");
}

export function buildAudit(records: FileRecord[], startedAt: string): string {
  const events = records.map((rec) => ({
    operation: rec.userDecision === "ignore" ? "skip" : "copy",
    source: rec.relativePath,
    destination: rec.proposedPath || null,
    original_name: rec.originalName,
    proposed_name: rec.proposedName,
    reason: rec.reasons.join("; "),
    timestamp: startedAt,
    hash_before: rec.hash ?? null,
    hash_after: rec.hash ?? null,
    integrity: rec.hash ? "VERIFIED" : "NOT_COMPUTED",
    classification: rec.classification,
    tags: rec.tags,
    entities: rec.entities ?? [],
    tag_metadata: rec.metadata.tagMetadata ?? null,
    extracted_content_status: rec.extractedContentStatus,
    ocr_confidence: rec.metadata.ocrConfidence ? Number(rec.metadata.ocrConfidence) : null,
    pii: rec.pii.map((p) => ({ kind: p.kind, confidence: p.confidence, masked: p.masked })),
    duplicate: rec.duplicateStatus,
    ai_confidence: rec.ai.confidence,
    user_decision: rec.userDecision,
    error: rec.error ?? null,
  }));
  return JSON.stringify(
    {
      application: "DocuSort",
      version: APP_VERSION,
      generated_at: startedAt,
      events,
    },
    null,
    2,
  );
}

export interface TreeNode {
  name: string;
  type: "file" | "folder";
  children?: TreeNode[];
}

export function buildTree(paths: string[]): TreeNode[] {
  const root: TreeNode = { name: "", type: "folder", children: [] };
  for (const path of paths) {
    const parts = path.split("/").filter(Boolean);
    let node = root;
    for (let i = 0; i < parts.length; i++) {
      const name = parts[i];
      const isFile = i === parts.length - 1;
      node.children ??= [];
      let child = node.children.find((c) => c.name === name);
      if (!child) {
        child = { name, type: isFile ? "file" : "folder", children: isFile ? undefined : [] };
        node.children.push(child);
      }
      node = child;
    }
  }
  return root.children ?? [];
}
