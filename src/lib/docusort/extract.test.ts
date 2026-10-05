import assert from "node:assert/strict";
import { describe, it } from "node:test";
import JSZip from "jszip";
import { extractContent } from "./extract.ts";

async function officeFile(name: string, files: Record<string, string>): Promise<File> {
  const zip = new JSZip();
  for (const [path, content] of Object.entries(files)) zip.file(path, content);
  const blob = await zip.generateAsync({ type: "blob" });
  return new File([await blob.arrayBuffer()], name, {
    type: "application/vnd.openxmlformats-officedocument",
  });
}

describe("supported document extraction", () => {
  it("extracts DOCX text and decodes XML entities", async () => {
    const file = await officeFile("invoice.docx", {
      "word/document.xml": "<w:document><w:body><w:p><w:r><w:t>Invoice &amp; receipt &lt;review&gt;</w:t></w:r></w:p></w:body></w:document>",
    });
    const result = await extractContent(file, ".docx");
    assert.equal(result.text, "Invoice & receipt <review>");
    assert.equal(result.status, "ok");
  });

  it("extracts text from PowerPoint slides", async () => {
    const file = await officeFile("report.pptx", {
      "ppt/slides/slide1.xml": "<p:sld><a:t>Quarterly results</a:t><a:t>Forecast</a:t></p:sld>",
    });
    const result = await extractContent(file, ".pptx");
    assert.match(result.text, /Quarterly results Forecast/);
    assert.equal(result.status, "ok");
  });

  it("extracts shared strings and cell values from Excel files", async () => {
    const file = await officeFile("budget.xlsx", {
      "xl/sharedStrings.xml": "<sst><si><t>Annual budget</t></si></sst>",
      "xl/worksheets/sheet1.xml": "<worksheet><sheetData><row><c><v>1200</v></c></row></sheetData></worksheet>",
    });
    const result = await extractContent(file, ".xlsx");
    assert.match(result.text, /Annual budget/);
    assert.match(result.text, /1200/);
    assert.equal(result.status, "ok");
  });

  it("extracts CSV and strips scripts from HTML", async () => {
    const csv = await extractContent(new File(["item,total\ninvoice,1200"], "items.csv"), ".csv");
    const html = await extractContent(
      new File(["<h1>Invoice</h1><script>secret()</script><p>Amount due</p>"], "invoice.html"),
      ".html",
    );
    assert.match(csv.text, /invoice,1200/);
    assert.match(html.text, /Invoice.*Amount due/);
    assert.doesNotMatch(html.text, /secret/);
  });

  it("reports legacy binary Office files as unsupported instead of reading binary as text", async () => {
    const result = await extractContent(new File(["binary"], "old-report.doc"), ".doc");
    assert.equal(result.text, "");
    assert.equal(result.status, "unsupported");
  });
});
