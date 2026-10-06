import { classifyDocument, fileKindFromExt } from "./classify.ts";
import { detectDuplicates } from "./duplicates.ts";
import { extractContent } from "./extract.ts";
import { sha256 } from "./hash.ts";
import {
  applyFilenameRules,
  applyFolderStyle,
  CATEGORY_PREFIX,
  detectVersion,
  formatVersion,
  padNumber,
} from "./naming.ts";
import { applyPiiBucket, proposeLocation } from "./organize.ts";
import { detectPii } from "./pii.ts";
import { extractDocumentEntities } from "./entities.ts";
import { selectDocumentDate } from "./document-date.ts";
import { uniquePath } from "./paths.ts";
import { applyRules } from "./rules.ts";
import { analyzeWithLocalLlm } from "./local-llm.ts";
import type { AppSettings, FileRecord, ScanProgress } from "./types.ts";

export interface IncomingFile {
  file: File;
  relativePath: string;
}

function idFor(path: string, index: number): string {
  return `f_${index}_${path.length}`;
}

export function makeRecord(incoming: IncomingFile, index: number): FileRecord {
  const name = incoming.file.name;
  const ext = name.includes(".") ? `.${name.split(".").pop()!.toLowerCase()}` : "";
  const kind = fileKindFromExt(ext);
  return {
    id: idFor(incoming.relativePath, index),
    sourcePath: incoming.relativePath,
    relativePath: incoming.relativePath,
    originalName: name,
    extension: ext,
    size: incoming.file.size,
    modifiedDate: incoming.file.lastModified
      ? new Date(incoming.file.lastModified).toISOString()
      : undefined,
    fileKind: kind,
    supported: kind !== "unsupported",
    extractedContentStatus: "none",
    metadata: {},
    classification: "Unknown",
    classificationConfidence: 0,
    tags: [],
    pii: [],
    duplicateStatus: "unique",
    ai: {
      semanticName: name.replace(/\.[^.]+$/, ""),
      category: "Unknown",
      tags: [],
      confidence: 0,
      reasons: [],
      documentType: "Unknown",
      available: false,
    },
    proposedName: name,
    proposedFolder: "",
    proposedPath: "",
    userDecision: "accept",
    processingStatus: "pending",
    reasons: [],
    selected: true,
  };
}

async function yieldSlice(mode: AppSettings["cpu"]): Promise<void> {
  const wait = mode === "low" ? 24 : mode === "maximum" ? 0 : 8;
  if (wait === 0) {
    await Promise.resolve();
    return;
  }
  await new Promise((r) => setTimeout(r, wait));
}

export async function analyzeFiles(opts: {
  incoming: IncomingFile[];
  settings: AppSettings;
  signal?: AbortSignal;
  isPaused?: () => boolean;
  existingRecords?: FileRecord[];
  shouldFinish?: () => boolean;
  onProgress?: (p: ScanProgress) => void;
  startedAt?: number;
}): Promise<FileRecord[]> {
  const { incoming, settings, signal, isPaused, existingRecords, shouldFinish, onProgress, startedAt = Date.now() } = opts;
  const existingByPath = new Map(existingRecords?.map((record) => [record.relativePath, record]) ?? []);
  const records = incoming.map((item, index) => existingByPath.get(item.relativePath) ?? makeRecord(item, index));
  const total = records.length;

  const report = (stage: string, i: number, name: string, errors: number, partial = 0, skipped = 0) => {
    const processed = records.filter((record) => record.processingStatus === "proposed" || record.processingStatus === "analyzed").length;
    const elapsedMs = Math.max(0, Date.now() - startedAt);
    const remaining = Math.max(0, total - processed - partial - errors - skipped);
    const estimatedRemainingMs = processed > 0 && remaining > 0
      ? Math.round((elapsedMs / processed) * remaining)
      : null;
    const speed = processed > 0 && elapsedMs > 0 ? Math.round(processed / (elapsedMs / 1000)) : null;
    onProgress?.({
      stage,
      currentFile: name,
      processed,
      remaining,
      total,
      errors,
      warnings: 0,
      paused: Boolean(isPaused?.()),
      analyzed: records.filter((record) => record.processingStatus === "proposed").length,
      skipped,
      partiallyProcessed: partial,
      elapsedMs,
      estimatedRemainingMs,
      speed,
      startedAt,
    });
  };

  const waitIfPaused = async () => {
    while (isPaused?.()) {
      report("Paused", 0, "", 0);
      await new Promise((r) => setTimeout(r, 120));
      if (signal?.aborted) throw new DOMException("Cancelled", "AbortError");
    }
  };

  let errors = 0;
  let partiallyProcessed = 0;
  const skipped = 0;
  const deep = settings.performance === "deep";
  const quick = settings.performance === "quick";

  for (let i = 0; i < records.length; i++) {
    await waitIfPaused();
    if (signal?.aborted) throw new DOMException("Cancelled", "AbortError");
    const rec = records[i];
    if (rec.processingStatus === "scanned" || rec.processingStatus === "proposed" || rec.processingStatus === "analyzed" || rec.processingStatus === "skipped") continue;
    const file = incoming[i].file;
    report("Scanning", i, rec.originalName, errors, partiallyProcessed, skipped);
    try {
      if (settings.hashing && !quick) {
        rec.hash = await sha256(file);
      }
      let extractionStatus: FileRecord["extractedContentStatus"] = "none";
      if (!quick && rec.supported) {
        const extracted = await extractContent(file, rec.extension);
        rec.extractedText = extracted.text;
        extractionStatus = extracted.status;
        rec.extractedContentStatus = extractionStatus;
        rec.metadata = { ...rec.metadata, ...extracted.metadata };
      }
      rec.processingStatus = "scanned";
      if (extractionStatus === "partial") partiallyProcessed += 1;
    } catch (err) {
      rec.error = err instanceof Error ? err.message : "Scan failed";
      rec.processingStatus = "error";
      errors += 1;
    }
    if (shouldFinish?.()) break;
    if (i % 2 === 0) await yieldSlice(settings.cpu);
  }

  if (settings.duplicateDetection) detectDuplicates(records);

  const usedNames = new Set<string>();
  const counters = new Map<string, number>();

  for (let i = 0; i < records.length; i++) {
    await waitIfPaused();
    if (signal?.aborted) throw new DOMException("Cancelled", "AbortError");
    const rec = records[i];
    if (rec.processingStatus === "proposed" || rec.processingStatus === "analyzed" || rec.processingStatus === "skipped") continue;
    report("Understanding documents", i, rec.originalName, errors, partiallyProcessed, skipped);
    try {
      if (settings.piiDetection && rec.extractedText) {
        rec.pii = detectPii(rec.extractedText);
      }
      rec.entities = extractDocumentEntities(rec.extractedText ?? "");

      const classified = classifyDocument(rec.extractedText ?? "", rec.originalName);
      rec.classification = classified.category;
      rec.classificationConfidence =
        classified.category === "Unknown" ? 0 : Math.min(95, 55 + classified.score * 4);

      const ai = await analyzeWithLocalLlm({
        filename: rec.originalName,
        text: rec.extractedText ?? "",
        enabled: settings.sortAiEnabled && !quick,
        localLlmEnabled: settings.localLlmEnabled,
        model: settings.localLlmModel,
      });
      rec.ai = ai;
      if (ai.tags.length) rec.tags = ai.tags;
      if (ai.engine === "ollama" && ai.category !== "Unknown") {
        rec.classification = ai.category;
        rec.classificationConfidence = ai.confidence;
      }

      const documentDate = selectDocumentDate(rec.extractedText ?? "", rec.originalName);
      if (settings.dateSource === "modified") {
        rec.dateUsed = rec.modifiedDate?.slice(0, 10);
        rec.dateSource = rec.dateUsed ? "File modification date (user-selected)" : "No modification date available";
      } else if (settings.dateSource === "created") {
        rec.dateUsed = rec.createdDate?.slice(0, 10);
        rec.dateSource = rec.dateUsed ? "File creation date (user-selected)" : "No creation date available";
      } else if (settings.dateSource === "metadata" && rec.metadata.documentDate) {
        rec.dateUsed = rec.metadata.documentDate;
        rec.dateSource = "Document metadata";
      } else {
        const aiDateMatchesContext = ai.engine === "ollama" && ai.dateIso === documentDate?.iso;
        rec.dateUsed = documentDate?.iso;
        rec.dateSource = documentDate
          ? `${documentDate.source === "filename" ? "Filename" : "Document"} date (${documentDate.confidence} confidence${aiDateMatchesContext ? "; confirmed by SortAI" : ""})`
          : "No reliable document date found";
      }

      const ver = detectVersion(rec.originalName);
      if (ver.version) rec.versionLabel = formatVersion(ver.version);

      const confidentName =
        (ai.engine === "ollama" && ai.confidence >= 70) ||
        (ai.engine === "rules" && ai.confidence >= 70 && classified.category !== "Unknown");
      let semantic = confidentName ? ai.semanticName : rec.originalName.replace(/\.[^.]+$/, "");
      const namingStyle = confidentName ? settings.fileNaming : "keep";
      if (rec.versionLabel && !/v\d/i.test(semantic)) semantic = `${semantic} ${rec.versionLabel}`;

      const catKey = rec.classification;
      const n = (counters.get(catKey) ?? 0) + 1;
      counters.set(catKey, n);
      let numbering: string | undefined;
      if (settings.numbering === "sequential") numbering = padNumber(i + 1, settings.numberPadding);
      if (settings.numbering === "category") {
        const prefix = CATEGORY_PREFIX[catKey] ?? "DOC";
        numbering = `${prefix}-${padNumber(n, settings.numberPadding)}`;
      }

      if (settings.fileNaming === "keep") {
        rec.proposedName = rec.originalName;
        if (numbering) {
          rec.proposedName = applyFilenameRules({
            semanticStem: rec.originalName.replace(/\.[^.]+$/, ""),
            originalName: rec.originalName,
            style: namingStyle,
            datePlacement: settings.datePlacement,
            dateIso: rec.dateUsed,
            numbering,
            maxLength: settings.maxFilenameLength,
          });
        }
      } else {
        rec.proposedName = applyFilenameRules({
          semanticStem: semantic,
          originalName: rec.originalName,
          style: namingStyle,
          datePlacement: settings.datePlacement,
          dateIso: rec.dateUsed,
          numbering,
          maxLength: settings.maxFilenameLength,
        });
      }

      rec.reasons = [
        ...classified.hits.length ? [`Classified as ${classified.category}`] : [],
        ...ai.reasons,
        !confidentName ? "Low confidence; retained the original filename." : "",
        rec.versionLabel ? "Version standardized" : "",
        `Organization: ${settings.organization}`,
      ].filter(Boolean);

      applyRules(rec, settings.customRules);
      proposeLocation(rec, settings);

      rec.processingStatus = "proposed";
      if (rec.extractedContentStatus === "partial" || !rec.ai.available) partiallyProcessed += 1;
    } catch (err) {
      rec.error = err instanceof Error ? err.message : "Analysis failed";
      rec.processingStatus = "error";
      rec.proposedName = rec.originalName;
      rec.proposedFolder = applyFolderStyle("DocuSort_Output/Review/Errors", settings.folderNaming);
      rec.proposedPath = `${rec.proposedFolder}/${rec.proposedName}`;
      rec.reasons.push("Analysis failed; file routed to Review. Original is untouched.");
      errors += 1;
    }
    if (shouldFinish?.()) break;
    if (i % 2 === 0) await yieldSlice(settings.cpu);
  }

  for (const rec of records) {
    if (rec.userDecision === "ignore" || !rec.proposedPath) continue;
    rec.proposedPath = uniquePath(rec.proposedPath, usedNames);
    rec.proposedName = rec.proposedPath.split("/").pop() ?? rec.proposedName;
  }

  if (deep) {
    const byProject = new Map<string, FileRecord[]>();
    for (const rec of records) {
      const hint = rec.ai.relatedHint;
      if (!hint) continue;
      const list = byProject.get(hint) ?? [];
      list.push(rec);
      byProject.set(hint, list);
    }
    for (const [hint, group] of byProject) {
      if (group.length < 2) continue;
      for (const rec of group) {
        rec.reasons = [...rec.reasons, `Related documents grouped under ${hint}`];
      }
    }
  }

  report("Preview ready", total, "", errors);
  return records;
}

export function recomputePaths(records: FileRecord[], settings: AppSettings): FileRecord[] {
  const used = new Set<string>();
  return records.map((rec) => {
    let next = { ...rec };
    if (next.userDecision === "keepOriginal") {
      next.proposedName = next.originalName;
    }
    if (next.userDecision === "reject") {
      next.proposedName = next.originalName;
    }
    if (next.userDecision === "edit") {
      next.proposedName = next.editedName || next.proposedName;
    }
    next = proposeLocation(next, settings);
    if (next.editedFolder && next.userDecision === "edit") {
      next.proposedFolder = next.editedFolder;
      next.proposedPath = `${next.editedFolder}/${next.proposedName}`;
    }
    if (next.userDecision !== "ignore" && next.proposedPath) {
      next.proposedPath = uniquePath(next.proposedPath, used);
      next.proposedName = next.proposedPath.split("/").pop() ?? next.proposedName;
    }
    return next;
  });
}

export function applyPiiAction(
  records: FileRecord[],
  action: import("./types.ts").PiiAction,
  applyAll: boolean,
  id?: string,
): FileRecord[] {
  return records.map((rec) => {
    if (!rec.pii.length) return rec;
    if (!applyAll && id && rec.id !== id) return rec;
    return applyPiiBucket({ ...rec }, action);
  });
}
