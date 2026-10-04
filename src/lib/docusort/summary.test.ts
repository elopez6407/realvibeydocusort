import assert from "node:assert/strict";
import { test } from "node:test";
import { summarizeDocument } from "./summary.ts";

test("summarizeDocument condenses extracted content into a useful one-line summary", () => {
  const summary = summarizeDocument(
    "Quarterly report showing revenue and staffing updates for the business. The company saw an increase in project output and customer retention across the last quarter.",
    "quarterly_report.pdf",
    "Reports",
  );

  assert.match(summary, /Reports/i);
  assert.ok(summary.length > 30);
  assert.ok(summary.includes("Quarterly") || summary.includes("revenue") || summary.includes("staffing"));
});

test("summarizeDocument falls back to a filename-based summary when text is missing", () => {
  const summary = summarizeDocument("", "invoice_2026.pdf", "Invoices");
  assert.match(summary, /Invoices/i);
  assert.match(summary, /invoice/i);
});
