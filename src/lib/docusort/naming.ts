import type { DatePlacement, NamingStyle } from "./types.ts";
import { sanitizeSegment, splitName } from "./paths.ts";

export function applyCaseStyle(input: string, style: NamingStyle): string {
  const trimmed = input.trim();
  if (style === "keep") return trimmed;
  const words = splitWords(trimmed);
  switch (style) {
    case "title":
      return words.map(titleWord).join(" ");
    case "upper":
      return words.join(" ").toUpperCase();
    case "lower":
      return words.join(" ").toLowerCase();
    case "snake":
      return words.map((w) => w.toLowerCase()).join("_");
    case "kebab":
      return words.map((w) => w.toLowerCase()).join("-");
    default:
      return trimmed;
  }
}

export function splitWords(input: string): string[] {
  return input
    .replace(/[._-]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/([0-9])([A-Za-z])/g, "$1 $2")
    .replace(/([A-Za-z])([0-9])/g, "$1 $2")
    .split(/[\s/]+/)
    .map((w) => w.replace(/[^\p{L}\p{N}]+/gu, ""))
    .filter(Boolean);
}

function titleWord(word: string): string {
  const lower = word.toLowerCase();
  const small = new Set(["a", "an", "and", "of", "the", "for", "to", "in", "on"]);
  if (small.has(lower)) return lower;
  if (/^[A-Z0-9]{2,5}$/.test(word) && word.length <= 4) return word.toUpperCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export function formatDateToken(iso: string, placement: DatePlacement): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  if (placement === "monthYear") {
    const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
    return `${months[d.getUTCMonth()]}_${y}`;
  }
  return `${y}-${m}-${day}`;
}

export function applyFilenameRules(opts: {
  semanticStem: string;
  originalName: string;
  style: NamingStyle;
  datePlacement: DatePlacement;
  dateIso?: string;
  numbering?: string;
  maxLength: number;
}): string {
  const { ext } = splitName(opts.originalName);
  const keepOriginal = opts.style === "keep";
  const stemSource = keepOriginal
    ? splitName(opts.originalName).stem
    : opts.semanticStem || splitName(opts.originalName).stem;
  let stem = applyCaseStyle(stemSource, keepOriginal ? "keep" : opts.style);
  if (opts.dateIso && opts.datePlacement !== "none") {
    const token = formatDateToken(opts.dateIso, opts.datePlacement);
    if (token) {
      if (opts.datePlacement === "prefix") stem = `${token}_${stem}`;
      else if (opts.datePlacement === "suffix") stem = `${stem}_${token}`;
      else stem = `${stem}_${token}`;
    }
  }
  if (opts.numbering) {
    stem = `${opts.numbering}_${stem}`;
  }
  return sanitizeSegment(`${stem}${ext}`, opts.maxLength);
}

export function applyFolderStyle(folder: string, style: NamingStyle): string {
  if (style === "keep") return folder;
  return folder
    .split("/")
    .map((part) => applyCaseStyle(part.replace(/_/g, " "), style))
    .join("/");
}

export function padNumber(n: number, width: number): string {
  return String(n).padStart(width, "0");
}

export const CATEGORY_PREFIX: Record<string, string> = {
  Finance: "FIN",
  Invoices: "INV",
  Legal: "LEG",
  "Human Resources": "HR",
  Projects: "PROJ",
  Education: "EDU",
  Personal: "PER",
  Administrative: "ADM",
  Reports: "RPT",
  Contracts: "CONTR",
  Receipts: "RCP",
  Research: "RES",
  Work: "WRK",
};

export function detectVersion(name: string): { base: string; version?: number } {
  const { stem } = splitName(name);
  const v = stem.match(/[_\s-]?v(?:ersion)?[_\s-]?(\d+(?:\.\d+)?)(?:\b|$)/i);
  if (v) {
    return { base: stem.replace(v[0], "").trim(), version: Number(v[1]) };
  }
  if (/\bfinal\s+final\b/i.test(stem)) {
    return { base: stem.replace(/\bfinal(\s+final)+\b/gi, "").trim(), version: 2 };
  }
  if (/\bfinal\b/i.test(stem)) {
    return { base: stem.replace(/\bfinal\b/gi, "").trim(), version: 1 };
  }
  const numbered = stem.match(/[_\s-](\d+)$/);
  if (numbered && Number(numbered[1]) <= 20) {
    return { base: stem.slice(0, numbered.index).trim(), version: Number(numbered[1]) };
  }
  return { base: stem };
}

export function formatVersion(n: number, dotted = false): string {
  return dotted ? `v${n}.0` : `v${n}`;
}
