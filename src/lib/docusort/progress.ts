import type { FileRecord, ScanProgress } from "./types.ts";

export interface AnalysisProgressInput {
  total: number;
  processed: number;
  errors: number;
  skipped: number;
  partiallyProcessed: number;
  elapsedMs: number;
  completedAt?: number;
}

export interface AnalysisProgressSummary {
  processed: number;
  remaining: number;
  unprocessed: number;
  partiallyProcessed: number;
  errors: number;
  analyzed: number;
  progressPercent: number;
  estimatedRemainingMs: number | null;
  speed: number | null;
}

export function summarizeAnalysisProgress(input: AnalysisProgressInput): AnalysisProgressSummary {
  const processed = Math.max(0, Math.min(input.processed, input.total));
  const partiallyProcessed = Math.max(0, input.partiallyProcessed);
  const skipped = Math.max(0, input.skipped);
  const errors = Math.max(0, input.errors);
  const unprocessed = Math.max(0, input.total - processed - partiallyProcessed - skipped - errors);
  const remaining = unprocessed;
  const progressPercent = input.total ? Math.min(100, Math.round((processed / input.total) * 100)) : 0;
  const elapsedMs = Math.max(0, input.elapsedMs);
  const estimatedRemainingMs = processed > 0 && remaining > 0
    ? Math.round((elapsedMs / processed) * remaining)
    : null;
  const speed = processed > 0 && elapsedMs > 0 ? Math.round(processed / (elapsedMs / 1000)) : null;

  return {
    processed,
    remaining,
    unprocessed,
    partiallyProcessed,
    errors,
    analyzed: processed,
    progressPercent,
    estimatedRemainingMs,
    speed,
  };
}

export function analysisProgressFromRecords(records: FileRecord[], elapsedMs: number, startedAt: number): ScanProgress {
  const processed = records.filter((record) => record.processingStatus === "proposed" || record.processingStatus === "analyzed").length;
  const skipped = records.filter((record) => record.processingStatus === "skipped").length;
  const partiallyProcessed = records.filter((record) => record.processingStatus === "scanned").length;
  const errors = records.filter((record) => record.processingStatus === "error").length;
  const summary = summarizeAnalysisProgress({
    total: records.length,
    processed,
    errors,
    skipped,
    partiallyProcessed,
    elapsedMs,
  });

  return {
    stage: summary.progressPercent === 100 ? "Preparing results" : "Analyzing documents",
    currentFile: records.find((record) => record.processingStatus === "pending")?.originalName || "",
    processed,
    remaining: summary.remaining,
    total: records.length,
    errors,
    warnings: records.filter((record) => record.processingStatus === "error" && record.error).length,
    paused: false,
    analyzed: summary.analyzed,
    skipped,
    partiallyProcessed,
    elapsedMs,
    estimatedRemainingMs: summary.estimatedRemainingMs,
    speed: summary.speed,
    startedAt,
  };
}
