import JSZip from "jszip";
import { fileKindFromExt, isContentExtractable } from "./classify.ts";
import type { PdfExtraction } from "./pdf-extract.ts";
import type { FileKind } from "./types.ts";

const TEXT_CAP = 80_000;
const PDF_PAGE_CAP = 30;
const PDF_OCR_PAGE_CAP = 10;
const IMAGE_OCR_BYTE_CAP = 20 * 1024 * 1024;

function xmlTexts(xml: string, tag: string): string {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "gi");
  const parts: string[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml))) {
    parts.push(decodeXml(m[1].replace(/<[^>]+>/g, " ")));
  }
  return parts.join(" ");
}

function decodeXml(s: string): string {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, decimal) => String.fromCodePoint(Number(decimal)))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

async function fromZipXml(file: File, inner: (zip: JSZip) => Promise<string>): Promise<string> {
  const zip = await JSZip.loadAsync(await file.arrayBuffer());
  return inner(zip);
}

async function extractDocx(file: File): Promise<string> {
  return fromZipXml(file, async (zip) => {
    const xml = await zip.file("word/document.xml")?.async("string");
    if (!xml) return "";
    return xmlTexts(xml, "w:t");
  });
}

async function extractPptx(file: File): Promise<string> {
  return fromZipXml(file, async (zip) => {
    const slides = Object.keys(zip.files)
      .filter((p) => /^ppt\/slides\/slide\d+\.xml$/i.test(p))
      .sort();
    const chunks: string[] = [];
    for (const p of slides.slice(0, 40)) {
      const xml = await zip.file(p)?.async("string");
      if (xml) chunks.push(xmlTexts(xml, "a:t"));
    }
    return chunks.join("\n");
  });
}

async function extractXlsx(file: File): Promise<string> {
  return fromZipXml(file, async (zip) => {
    const shared = await zip.file("xl/sharedStrings.xml")?.async("string");
    const strings = shared ? xmlTexts(shared, "t") : "";
    const sheetNames = Object.keys(zip.files).filter((p) => /^xl\/worksheets\/sheet\d+\.xml$/i.test(p));
    const inline: string[] = [strings];
    for (const p of sheetNames.slice(0, 8)) {
      const xml = await zip.file(p)?.async("string");
      if (xml) inline.push(xmlTexts(xml, "v"));
    }
    return inline.join(" ");
  });
}

function stripHtml(html: string): string {
  return html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ");
}

async function recognizeImage(file: Blob): Promise<{ text: string; confidence: number }> {
  if (typeof window === "undefined" || !window.docusortOllama) {
    throw new Error("DS-OCR-1004: Offline OCR is available in the DocuSort desktop app.");
  }
  if (file.size > IMAGE_OCR_BYTE_CAP) {
    throw new Error("DS-OCR-1002: This image exceeds the 20 MB OCR limit. Use a smaller image and retry.");
  }
  const bytes = new Uint8Array(await file.arrayBuffer());
  return window.docusortOllama.recognizeImage({ bytes });
}

export async function extractContent(
  file: File,
  ext: string,
): Promise<{ text: string; status: "ok" | "partial" | "unsupported" | "failed" | "none"; metadata: Record<string, string> }> {
  const kind: FileKind = fileKindFromExt(ext);
  const extension = ext.toLowerCase().replace(/^\./, "");
  const metadata: Record<string, string> = {
    type: file.type || kind,
    size: String(file.size),
  };

  if (kind === "image") {
    try {
      const result = await recognizeImage(file);
      metadata.ocrEngine = "Tesseract.js 7 (offline, English)";
      metadata.ocrConfidence = String(result.confidence);
      if (!result.text) {
        metadata.extractionError = "DS-OCR-1003";
        return { text: "", status: "failed", metadata };
      }
      metadata.extractedChars = String(result.text.length);
      return { text: result.text.slice(0, TEXT_CAP), status: "partial", metadata };
    } catch (error) {
      const code = error instanceof Error && /^DS-OCR-\d{4}/.test(error.message)
        ? error.message.match(/^DS-OCR-\d{4}/)?.[0] ?? "DS-OCR-1003"
        : "DS-OCR-1003";
      metadata.extractionError = code;
      return { text: "", status: code === "DS-OCR-1004" ? "unsupported" : "failed", metadata };
    }
  }

  if (!isContentExtractable(kind, extension) && kind !== "pdf") {
    return { text: "", status: "unsupported", metadata };
  }

  try {
    if (kind === "pdf") {
      const { extractPdf } = await import("./pdf-extract.ts");
      const result: PdfExtraction = await extractPdf(file, recognizeImage, {
        textCap: TEXT_CAP,
        pageCap: PDF_PAGE_CAP,
        ocrPageCap: PDF_OCR_PAGE_CAP,
      });
      metadata.extractedChars = String(result.text.length);
      metadata.pdfPagesOcr = String(result.ocrPages);
      if (result.ocrPages) {
        metadata.ocrEngine = "Tesseract.js 7 (offline, English)";
        metadata.ocrConfidence = String(result.confidence ?? 0);
      }
      if (result.text) {
        const limited = result.truncated || result.text.length >= TEXT_CAP || result.ocrPages > 0;
        return { text: result.text, status: limited ? "partial" : "ok", metadata };
      }
      if (result.ocrPages) {
        metadata.extractionError = "DS-OCR-1003";
        return { text: "", status: "failed", metadata };
      }
      return { text: "", status: "none", metadata };
    }

    let text = "";
    if (extension === "docx") text = await extractDocx(file);
    else if (extension === "pptx") text = await extractPptx(file);
    else if (extension === "xlsx") text = await extractXlsx(file);
    else {
      const raw = await file.slice(0, TEXT_CAP * 2).text();
      text = extension === "html" || extension === "htm" ? stripHtml(raw) : raw;
    }
    text = text.replace(/\s+/g, " ").trim().slice(0, TEXT_CAP);
    metadata.extractedChars = String(text.length);
    if (!text) return { text: "", status: "none", metadata };
    return { text, status: text.length >= TEXT_CAP ? "partial" : "ok", metadata };
  } catch (error) {
    const code = error instanceof Error && /^DS-(?:OCR|EXTRACT)-\d{4}/.test(error.message)
      ? error.message.match(/^DS-(?:OCR|EXTRACT)-\d{4}/)?.[0] ?? "DS-EXTRACT-1001"
      : "DS-EXTRACT-1001";
    metadata.extractionError = code;
    return { text: "", status: "failed", metadata };
  }
}
