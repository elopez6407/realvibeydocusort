import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { summarizeAnalysisProgress } from "./progress.ts";

describe("analysis progress summary", () => {
  it("tracks analyzed, partial, skipped, and errored files separately", () => {
    const summary = summarizeAnalysisProgress({
      total: 5,
      processed: 2,
      errors: 1,
      skipped: 1,
      partiallyProcessed: 1,
      elapsedMs: 30_000,
    });

    assert.deepEqual(summary, {
      processed: 2,
      remaining: 0,
      unprocessed: 0,
      partiallyProcessed: 1,
      errors: 1,
      analyzed: 2,
      progressPercent: 40,
      estimatedRemainingMs: null,
      speed: 0,
    });
  });

  it("reports an unknown estimate before any file completes", () => {
    const summary = summarizeAnalysisProgress({
      total: 3,
      processed: 0,
      errors: 0,
      skipped: 0,
      partiallyProcessed: 0,
      elapsedMs: 0,
    });

    assert.equal(summary.estimatedRemainingMs, null);
    assert.equal(summary.speed, null);
    assert.equal(summary.progressPercent, 0);
  });
});
