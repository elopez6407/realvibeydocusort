import JSZip from "jszip";
import { fileKindFromExt, isContentExtractable } from "./classify.ts";
import type { FileKind } from "./types.ts";

const TEXT_CAP = 80_000;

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
    .replace(/&/g, "&")
    .replace(/</g, "<")
    .replace(/>/g, ">")
    .replace(/"/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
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

export async function extractContent(
  file: File,
  ext: string,
): Promise<{ text: string; status: "ok" | "partial" | "unsupported" | "failed" | "none"; metadata: Record<string, string> }> {
  const kind: FileKind = fileKindFromExt(ext);
  const metadata: Record<string, string> = {
    type: file.type || kind,
    size: String(file.size),
  };
  if (!isContentExtractable(kind, ext) && kind !== "pdf") {
    return { text: "", status: kind === "image" ? "unsupported" : "none", metadata };
  }
  try {
    const e = ext.toLowerCase().replace(/^\./, "");
    let text = "";
    if (e === "docx") text = await extractDocx(file);
    else if (e === "pptx") text = await extractPptx(file);
    else if (e === "xlsx") text = await extractXlsx(file);
    else {
      const raw = await file.slice(0, TEXT_CAP * 2).text();
      text = e === "html" || e === "htm" ? stripHtml(raw) : raw;
    }
    text = text.replace(/\s+/g, " ").trim().slice(0, TEXT_CAP);
    metadata.extractedChars = String(text.length);
    if (!text) return { text: "", status: "none", metadata };
    return { text, status: text.length >= TEXT_CAP ? "partial" : "ok", metadata };
  } catch {
    return { text: "", status: "failed", metadata };
  }
}
