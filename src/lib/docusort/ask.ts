export interface AskFileRecord {
  id: string;
  originalName: string;
  classification?: string;
  tags?: string[];
  extractedText?: string;
  proposedName?: string;
  summary?: string;
  ai?: {
    semanticName?: string;
    documentType?: string;
    category?: string;
    tags?: string[];
  };
}

export interface AskMatch {
  id: string;
  label: string;
  score: number;
  reason: string;
}

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "at",
  "be",
  "by",
  "do",
  "find",
  "for",
  "from",
  "give",
  "how",
  "in",
  "is",
  "it",
  "me",
  "my",
  "of",
  "on",
  "show",
  "the",
  "to",
  "what",
  "when",
  "where",
  "which",
  "with",
  "was",
  "were",
  "who",
  "why",
  "you",
]);

function normalize(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 1 && !STOP_WORDS.has(part));
}

function cleanText(value?: string): string {
  return (value ?? "").toLowerCase();
}

export function askFiles(records: AskFileRecord[], query: string): AskMatch[] {
  const tokens = normalize(query);
  if (!tokens.length) {
    return records.map((record, index) => ({
      id: record.id,
      label: record.originalName,
      score: 100 - index,
      reason: "Default ordering: best matches appear first.",
    }));
  }

  const matchMap = new Map<string, AskMatch>();

  for (const record of records) {
    const searchable = [
      record.originalName,
      record.classification ?? "",
      record.ai?.semanticName ?? "",
      record.ai?.documentType ?? "",
      record.ai?.category ?? "",
      ...(record.tags ?? []),
      ...(record.ai?.tags ?? []),
      record.proposedName ?? "",
      record.summary ?? "",
      cleanText(record.extractedText),
    ].join(" ");

    const lower = searchable.toLowerCase();
    const matched = new Set<string>();
    let score = 0;

    for (const token of tokens) {
      const isCategoryToken = token.length > 2 && lower.includes(token);
      if (isCategoryToken) {
        score += 8;
        matched.add(token);
      }

      const nameHit = lower.includes(token);
      if (nameHit) {
        score += 6;
        matched.add(token);
      }

      const exactField = [
        record.classification ?? "",
        record.ai?.category ?? "",
        record.ai?.documentType ?? "",
        ...(record.tags ?? []),
        ...(record.ai?.tags ?? []),
      ]
        .join(" ")
        .toLowerCase();

      if (exactField.includes(token)) {
        score += 10;
        matched.add(token);
      }
    }

    if (score === 0) continue;

    const reason = matched.size
      ? `Matched ${Array.from(matched).slice(0, 4).join(", ")}`
      : "Relevant record match";

    matchMap.set(record.id, {
      id: record.id,
      label: record.originalName,
      score,
      reason,
    });
  }

  return [...matchMap.values()].sort((a, b) => b.score - a.score || a.label.localeCompare(b.label));
}
