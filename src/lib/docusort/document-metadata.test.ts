import assert from "node:assert/strict";
import { describe, it } from "node:test";
import JSZip from "jszip";
import { embedDocumentTags, supportsEmbeddedTags } from "./document-metadata.ts";

describe("Office document tag metadata", () => {
  it("embeds tags in a copy without changing the source archive", async () => {
    const source = new JSZip();
    source.file(
      "docProps/core.xml",
      '<?xml version="1.0"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties"><dc:title>Invoice</dc:title></cp:coreProperties>',
    );
    source.file("word/document.xml", "<document/>");
    const original = await source.generateAsync({ type: "blob" });
    const { file, embedded } = await embedDocumentTags(original, ".docx", ["billing", "R&D"]);

    assert.equal(embedded, true);
    const changedZip = await JSZip.loadAsync(await file.arrayBuffer());
    const core = await changedZip.file("docProps/core.xml")!.async("string");
    assert.match(core, /<cp:keywords>billing; R&amp;D<\/cp:keywords>/);

    const unchangedZip = await JSZip.loadAsync(await original.arrayBuffer());
    const unchangedCore = await unchangedZip.file("docProps/core.xml")!.async("string");
    assert.doesNotMatch(unchangedCore, /keywords/);
  });

  it("preserves existing keywords and avoids mutating unsupported formats", async () => {
    const zip = new JSZip();
    zip.file(
      "docProps/core.xml",
      '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties"><cp:keywords>legacy; finance</cp:keywords></cp:coreProperties>',
    );
    const original = await zip.generateAsync({ type: "blob" });
    const { file, embedded } = await embedDocumentTags(original, ".pdf", ["invoice"]);
    assert.equal(embedded, false);
    assert.equal(file, original);
    assert.equal(supportsEmbeddedTags(".PPTX"), true);
    assert.equal(supportsEmbeddedTags(".pdf"), false);
  });

  it("keeps unsupported document tags out of embedded file metadata", async () => {
    const original = new Blob(["plain text"], { type: "text/plain" });
    const { file, embedded } = await embedDocumentTags(original, ".txt", ["notes"]);
    assert.equal(embedded, false);
    assert.equal(await file.text(), "plain text");
  });
});
