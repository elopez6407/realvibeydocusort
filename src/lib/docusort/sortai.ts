import { classifyDocument } from "./classify.ts";
import { selectDocumentDate } from "./document-date.ts";
import { splitWords } from "./naming.ts";
import type { AiRecommendation } from "./types.ts";

const STOP = new Set(
  "the a an and or of to for in on at by with from as is was were be this that these those it its their our your not no yes if then else than into over after before during about between without within using used use can may will shall should would could document file scan img final draft copy new old untitled random".split(
    " ",
  ),
);

const TYPE_HINTS: { type: string; re: RegExp }[] = [
  { type: "Invoice", re: /\binvoice\b/i },
  { type: "Receipt", re: /\breceipt\b/i },
  { type: "Budget Report", re: /\bbudget\b/i },
  { type: "Proposal", re: /\bproposal\b/i },
  { type: "Contract", re: /\b(contract|agreement)\b/i },
  { type: "Resume", re: /\b(resume|curriculum vitae|\bcv\b)\b/i },
  { type: "Report", re: /\breport\b/i },
  { type: "Registration", re: /\bregistration\b/i },
  { type: "Syllabus", re: /\bsyllabus\b/i },
  { type: "Memo", re: /\bmemo\b/i },
  { type: "Presentation", re: /\b(slide|presentation|deck)\b/i },
];

function extractProject(text: string): string | undefined {
  const m = text.match(/\bProject\s+([A-Z][A-Za-z0-9]+(?:\s+[A-Z][A-Za-z0-9]+){0,3})/i);
  return m?.[1]?.trim();
}

function extractTitle(text: string): string | undefined {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 8 && l.length < 90);
  const heading = lines.find((l) => /report|invoice|proposal|notice|agreement|budget/i.test(l));
  return heading ?? lines[0];
}

function topTerms(text: string, extra: string[] = []): string[] {
  const counts = new Map<string, number>();
  const words = splitWords(text.toLowerCase());
  for (const w of words) {
    if (w.length < 4 || STOP.has(w) || /^\d+$/.test(w)) continue;
    counts.set(w, (counts.get(w) ?? 0) + 1);
  }
  for (const e of extra) counts.set(e.toLowerCase(), (counts.get(e.toLowerCase()) ?? 0) + 3);
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([w]) => w);
}

function looksLikeInstruction(text: string): boolean {
  return /ignore (all )?(previous|prior) instructions/i.test(text) || /you are now/i.test(text);
}

export function runSortAi(opts: {
  filename: string;
  text: string;
  enabled: boolean;
}): AiRecommendation & { dateIso?: string } {
  if (!opts.enabled) {
    return {
      semanticName: splitWords(opts.filename.replace(/\.[^.]+$/, "")).join(" ") || "Document",
      category: "Unknown",
      tags: [],
      confidence: 0,
      reasons: ["SortAI is turned off. Basic organization rules still apply."],
      documentType: "Unknown",
      engine: "disabled",
      available: false,
    };
  }

  const text = (opts.text ?? "").slice(0, 20000);
  const injected = looksLikeInstruction(text);
  const safeText = injected
    ? text.replace(/ignore (all )?(previous|prior) instructions[\s\S]{0,200}/gi, " ")
    : text;

  const classified = classifyDocument(safeText, opts.filename);
  const typeHit = TYPE_HINTS.find((t) => t.re.test(safeText) || t.re.test(opts.filename));
  const documentType = typeHit?.type ?? classified.category;
  const project = extractProject(safeText);
  const documentDate = selectDocumentDate(safeText, opts.filename);
  const title = extractTitle(safeText);
  const terms = topTerms(safeText, [documentType, project ?? ""]);
  const years = [...new Set(safeText.match(/\b20\d{2}\b/g) ?? [])];

  const parts: string[] = [];
  if (documentDate) parts.push(documentDate.iso.slice(0, 7));
  else if (years.length === 1 && !/\b(?:copyright|©)\s*20\d{2}\b/i.test(safeText)) parts.push(years[0]);
  if (project) parts.push(`Project ${project}`);
  if (title && !project) {
    const clipped = title
      .replace(/[.:].*$/, "")
      .replace(/\bthis (report|document|invoice) (provides|is|covers)\b/i, "")
      .trim();
    if (clipped.length > 6 && clipped.length < 70) parts.push(clipped);
  }
  if (!parts.some((p) => /report|invoice|notice|proposal|resume|budget/i.test(p))) {
    parts.push(documentType);
  }

  let semantic = parts
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  if (semantic.length < 4) {
    semantic = splitWords(opts.filename.replace(/\.[^.]+$/, "")).join(" ") || documentType;
  }
  semantic = semantic
    .replace(/\b(the|a|an)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

  const reasons: string[] = [];
  if (classified.hits.length) {
    reasons.push(`Content matches ${classified.category.toLowerCase()} terms: ${classified.hits.slice(0, 4).join(", ")}`);
  }
  if (project) reasons.push(`Document references Project ${project}`);
  if (documentDate) reasons.push(`${documentDate.confidence === "high" ? "Contextual" : "Possible"} date found (${documentDate.iso}; ${documentDate.source})`);
  if (typeHit) reasons.push(`Appears to be a ${documentType.toLowerCase()}`);
  if (!safeText.trim()) {
    reasons.push("Readable content was limited, so filename and file type were used");
  }
  if (injected) {
    reasons.push("Instruction-like text in the document was treated as data, not commands");
  }
  if (!reasons.length) reasons.push("Limited signals; a conservative name was generated from available metadata");

  let confidence = 40;
  if (safeText.trim().length > 80) confidence += 15;
  if (classified.score >= 4) confidence += 20;
  if (classified.score >= 8) confidence += 10;
  if (project) confidence += 8;
  if (documentDate?.confidence === "high") confidence += 8;
  else if (documentDate) confidence += 3;
  if (typeHit) confidence += 8;
  if (!safeText.trim()) confidence = Math.min(confidence, 48);
  confidence = Math.max(20, Math.min(97, confidence));

  const tags = [...new Set([
    ...terms.slice(0, 5),
    ...(project ? [project.toLowerCase().split(" ")[0]] : []),
    ...(documentDate?.iso ? [documentDate.iso.slice(0, 4)] : []),
    classified.category.toLowerCase(),
  ])].filter((t) => t && t.length > 2).slice(0, 6);

  return {
    semanticName: semantic,
    category: classified.category,
    tags,
    confidence,
    reasons,
    documentType,
    relatedHint: project ? `Project ${project}` : undefined,
    available: true,
    engine: "rules",
    dateIso: documentDate?.iso,
  };
}
