import JSZip from "jszip";
import { embedDocumentTags, supportsEmbeddedTags } from "./document-metadata.ts";
import { buildAudit, buildManifest, buildSummary, buildTree } from "./reports.ts";
import { assertSafeRelativePath } from "./paths.ts";
import type { IncomingFile } from "./pipeline.ts";
import type { AppSettings, FileRecord, OutputBundle } from "./types.ts";

export async function buildOutput(opts: {
  folderName: string;
  incoming: IncomingFile[];
  records: FileRecord[];
  settings: AppSettings;
  onProgress?: (processed: number, total: number, name: string) => void;
  signal?: AbortSignal;
}): Promise<OutputBundle> {
  const startedAt = new Date().toISOString();
  const zip = new JSZip();
  const byId = new Map(opts.incoming.map((f, i) => [opts.records[i]?.id, f.file]));
  const included = opts.records.filter((r) => r.userDecision !== "ignore" && r.proposedPath);
  let copied = 0;
  let errors = 0;

  for (const rec of included) {
    if (opts.signal?.aborted) throw new DOMException("Cancelled", "AbortError");
    opts.onProgress?.(copied, included.length, rec.originalName);
    try {
      const path = assertSafeRelativePath(rec.proposedPath);
      const blob = byId.get(rec.id);
      if (!blob) throw new Error("Source file missing from session");
      let outputBlob: Blob = blob;
      if (rec.tags.length && supportsEmbeddedTags(rec.extension)) {
        try {
          const result = await embedDocumentTags(blob, rec.extension, rec.tags);
          outputBlob = result.file;
          rec.metadata.tagMetadata = result.embedded
            ? "Embedded in Office document Keywords property"
            : "Stored in the DocuSort manifest only";
        } catch (error) {
          const code = error instanceof Error && error.message.match(/^DS-METADATA-\d{4}/)?.[0];
          rec.metadata.tagMetadata = `Embedding failed${code ? ` (${code})` : ""}; tags remain in the DocuSort manifest`;
          rec.reasons.push(`Tags were not embedded in Office document properties${code ? ` (${code})` : ""}; they remain in the manifest.`);
        }
      } else if (rec.tags.length) {
        rec.metadata.tagMetadata = "Stored in the DocuSort manifest only; embedded tags are unsupported for this format";
      }
      zip.file(path, outputBlob);
      rec.processingStatus = "copied";
      copied += 1;
    } catch (err) {
      rec.error = err instanceof Error ? err.message : "Copy failed";
      rec.processingStatus = "error";
      errors += 1;
    }
  }

  const finishedAt = new Date().toISOString();
  const manifest = buildManifest({
    folderName: opts.folderName,
    settings: opts.settings,
    records: opts.records,
    startedAt,
    finishedAt,
  });
  const summary = buildSummary(opts.records);
  const auditJson = buildAudit(opts.records, startedAt);

  zip.file("DocuSort_Output/DocuSort_Manifest.txt", manifest);
  zip.file("DocuSort_Output/DocuSort_Summary.txt", summary);
  zip.file("DocuSort_Output/DocuSort_Audit.json", auditJson);

  const blob = await zip.generateAsync({ type: "blob", compression: "DEFLATE" });
  const stamp = finishedAt.slice(0, 10);
  const zipName = `DocuSort_Output_${opts.folderName.replace(/[^\w.-]+/g, "_")}_${stamp}.zip`;

  const tree = buildTree([
    ...included.map((r) => r.proposedPath),
    "DocuSort_Output/DocuSort_Manifest.txt",
    "DocuSort_Output/DocuSort_Summary.txt",
    "DocuSort_Output/DocuSort_Audit.json",
  ]);

  return {
    zipBlob: blob,
    zipName,
    manifest,
    summary,
    auditJson,
    organized: copied,
    pii: opts.records.filter((r) => r.pii.length > 0).length,
    review: opts.records.filter((r) => r.proposedFolder.includes("Review")).length,
    duplicates: opts.records.filter((r) => r.duplicateStatus === "exact").length,
    unsupported: opts.records.filter((r) => !r.supported).length,
    errors,
    aiAnalyzed: opts.records.filter((r) => r.ai.available).length,
    tree,
  };
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function downloadText(text: string, filename: string, type = "text/plain") {
  downloadBlob(new Blob([text], { type }), filename);
}
