import assert from "node:assert/strict";
import { test } from "node:test";
import { askFiles } from "./ask.ts";

const records = [
  {
    id: "1",
    originalName: "electrical_invoice_2026.pdf",
    classification: "Invoices",
    tags: ["finance", "utility"],
    extractedText: "Invoice for electrical work completed in August 2026. Amount due was $4200.",
    proposedName: "2026-08-Electrical-Work-Invoice.pdf",
    ai: { category: "Invoices", tags: ["finance", "utility"], reasons: [], documentType: "Invoice", semanticName: "Electrical Work Invoice", confidence: 90, available: true },
  },
  {
    id: "2",
    originalName: "quarterly_report.pdf",
    classification: "Reports",
    tags: ["operations"],
    extractedText: "Quarterly report showing revenue and staffing updates for the business.",
    proposedName: "Quarterly-Report.pdf",
    ai: { category: "Reports", tags: ["operations"], reasons: [], documentType: "Report", semanticName: "Quarterly Report", confidence: 82, available: true },
  },
  {
    id: "3",
    originalName: "w2_form.pdf",
    classification: "Human Resources",
    tags: ["payroll"],
    extractedText: "W-2 payroll form for employee compensation and tax withholding.",
    proposedName: "W2-Form.pdf",
    ai: { category: "Human Resources", tags: ["payroll"], reasons: [], documentType: "Payroll", semanticName: "W-2", confidence: 87, available: true },
  },
];

test("ask-files matches the most relevant invoice and ignores unrelated documents", () => {
  const matches = askFiles(records, "show me electrical invoices");
  assert.deepEqual(matches.map((m) => m.id), ["1"]);
  assert.ok(matches[0]?.reason.includes("electrical"));
});

test("ask-files defaults to the best relevant matches when no query is supplied", () => {
  const matches = askFiles(records, "");
  assert.equal(matches.length, 3);
  assert.equal(matches[0]?.id, "1");
});

test("ask-files searches document summaries", () => {
  const matches = askFiles(
    [{ ...records[0], summary: "Medical bill from Rhode Island Hospital" }],
    "Rhode Island Hospital",
  );
  assert.deepEqual(matches.map((match) => match.id), ["1"]);
});
