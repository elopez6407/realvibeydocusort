import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { extractDocumentEntities } from "./entities.ts";

describe("document entities", () => {
  it("extracts labeled invoice, amount, supplier, and project values", () => {
    const entities = extractDocumentEntities(
      "Invoice number: INV-2048\nAmount due: USD 1,204.50\nSupplier: Northwind Electric\nProject: Office Renovation",
    );
    assert.deepEqual(
      entities.map(({ kind, value }) => [kind, value]),
      [
        ["invoiceNumber", "INV-2048"],
        ["amount", "USD 1,204.50"],
        ["organization", "Northwind Electric"],
        ["project", "Office Renovation"],
      ],
    );
    assert.ok(entities.every((entity) => entity.confidence === "high"));
  });

  it("does not treat arbitrary identifiers, amounts, or names as entities", () => {
    assert.deepEqual(extractDocumentEntities("2048 1204.50 Northwind Electric"), []);
  });

  it("deduplicates repeated labeled values and bounds the result", () => {
    const text = Array.from({ length: 20 }, (_, i) => `Invoice number: INV-${i + 100}`).join("\n");
    const entities = extractDocumentEntities(text);
    assert.equal(entities.length, 12);
  });
});
