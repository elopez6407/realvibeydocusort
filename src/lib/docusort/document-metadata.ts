import JSZip from "jszip";

const OFFICE_OPEN_XML_EXTENSIONS = new Set([".docx", ".xlsx", ".pptx"]);

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function cleanTags(tags: string[]): string[] {
  return [...new Set(tags.map((tag) => [...tag].filter((char) => char.charCodeAt(0) > 31 && char.charCodeAt(0) !== 127).join("").trim()).filter(Boolean))]
    .slice(0, 12)
    .map((tag) => tag.slice(0, 80));
}

export function supportsEmbeddedTags(extension: string): boolean {
  return OFFICE_OPEN_XML_EXTENSIONS.has(extension.toLowerCase());
}

export async function embedDocumentTags(
  file: Blob,
  extension: string,
  tags: string[],
): Promise<{ file: Blob; embedded: boolean }> {
  const proposedTags = cleanTags(tags);
  if (!supportsEmbeddedTags(extension) || !proposedTags.length) {
    return { file, embedded: false };
  }

  const zip = await JSZip.loadAsync(await file.arrayBuffer());
  const coreFile = zip.file("docProps/core.xml");
  let coreXml = coreFile
    ? await coreFile.async("string")
    : '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"/>';
  if (!/<(?:\w+:)?coreProperties\b/.test(coreXml)) {
    throw new Error("DS-METADATA-1001: This Office document has invalid core properties; tags were kept in the DocuSort manifest only.");
  }
  if (!/<\/(?:\w+:)?coreProperties\s*>/.test(coreXml)) {
    throw new Error("DS-METADATA-1001: This Office document has incomplete core properties; tags were kept in the DocuSort manifest only.");
  }

  const existingKeywords = coreXml.match(/<(?:\w+:)?keywords\b[^>]*>([\s\S]*?)<\/(?:\w+:)?keywords>/i)?.[1] ?? "";
  const existing = existingKeywords
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .split(/[;,]/)
    .map((tag) => tag.trim())
    .filter(Boolean);
  const keywords = cleanTags([...existing, ...proposedTags]).map(escapeXml).join("; ");
  const element = `<cp:keywords>${keywords}</cp:keywords>`;
  if (/<(?:\w+:)?keywords\b[^>]*>[\s\S]*?<\/(?:\w+:)?keywords>/i.test(coreXml)) {
    coreXml = coreXml.replace(/<(?:\w+:)?keywords\b[^>]*>[\s\S]*?<\/(?:\w+:)?keywords>/i, element);
  } else {
    const closingName = coreXml.match(/<\/((?:\w+:)?coreProperties)\s*>/i)?.[1];
    if (!closingName) throw new Error("DS-METADATA-1001: This Office document has incomplete core properties; tags were kept in the DocuSort manifest only.");
    coreXml = coreXml.replace(/<\/(?:\w+:)?coreProperties\s*>/i, `${element}</${closingName}>`);
  }
  if (!/xmlns:cp=/.test(coreXml)) {
    coreXml = coreXml.replace(/<(\w+:)?coreProperties\b/, (root) => `${root} xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties"`);
  }
  zip.file("docProps/core.xml", coreXml);
  const content = await zip.generateAsync({ type: "uint8array", compression: "DEFLATE" });
  const blobBytes = new ArrayBuffer(content.byteLength);
  new Uint8Array(blobBytes).set(content);
  return { file: new Blob([blobBytes], { type: file.type || "application/octet-stream" }), embedded: true };
}
