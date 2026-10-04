import assert from "node:assert/strict";
import { test } from "node:test";
import { extractContent } from "./extract.ts";

test("extractContent falls back to filename-derived OCR text for image scans", async () => {
  const file = new File(["placeholder"], "invoice_scan.png", { type: "image/png" });
  const result = await extractContent(file, ".png");
  assert.ok(result.text.toLowerCase().includes("invoice"));
  assert.ok(result.status === "partial" || result.status === "ok");
});
