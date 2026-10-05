import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { makeRecord } from "./pipeline.ts";
import { proposeLocation } from "./organize.ts";
import { DEFAULT_SETTINGS } from "./types.ts";

function imageRecord() {
  return makeRecord({
    file: new File(["image"], "invoice.png", { type: "image/png" }),
    relativePath: "invoice.png",
  }, 0);
}

describe("review routing for extraction and OCR", () => {
  it("routes images with failed extraction to Needs Review even if the filename looks informative", () => {
    const record = imageRecord();
    record.extractedContentStatus = "failed";
    record.metadata.extractionError = "DS-OCR-1003";
    proposeLocation(record, DEFAULT_SETTINGS);
    assert.match(record.proposedFolder, /Review\/Needs Review/);
    assert.ok(record.reasons.some((reason) => reason.includes("DS-OCR-1003")));
  });

  it("routes low-confidence OCR to Needs Review", () => {
    const record = imageRecord();
    record.extractedText = "invoice receipt total due supplier";
    record.extractedContentStatus = "partial";
    record.metadata.ocrConfidence = "42";
    record.classification = "Invoices";
    record.classificationConfidence = 90;
    proposeLocation(record, DEFAULT_SETTINGS);
    assert.match(record.proposedFolder, /Review\/Needs Review/);
    assert.ok(record.reasons.some((reason) => reason.includes("OCR confidence is low")));
  });
});
