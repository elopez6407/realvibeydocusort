import type { DocumentEntity } from "./types.ts";

interface EntityPattern {
  kind: DocumentEntity["kind"];
  pattern: RegExp;
}

const ENTITY_PATTERNS: EntityPattern[] = [
  {
    kind: "invoiceNumber",
    pattern: /\b(?:invoice|receipt|purchase order|po)\s*(?:number|no\.?|#|id)\s*[:#-]?\s*([A-Z0-9][A-Z0-9-]{2,24})\b/gi,
  },
  {
    kind: "amount",
    pattern: /\b(?:amount due|grand total|total due|invoice total|balance due)\s*[:-]?\s*((?:USD|CAD|AUD|EUR|GBP|[$€£])\s?\d[\d,]*(?:\.\d{2})?)/gi,
  },
  {
    kind: "project",
    pattern: /\b(?:project|matter|case)\s*(?:name|title|id)?\s*[ :#-]\s*([A-Z0-9][^;\n.!?]{1,80})/gi,
  },
  {
    kind: "organization",
    pattern: /\b(?:vendor|supplier|company|employer|organization|issued by)\s*[:#-]\s*([A-Z0-9][^;\n.!?]{1,80})/gi,
  },
];

export function extractDocumentEntities(text: string): DocumentEntity[] {
  const entities = new Map<string, { entity: DocumentEntity; index: number }>();
  for (const { kind, pattern } of ENTITY_PATTERNS) {
    const matcher = new RegExp(pattern.source, pattern.flags);
    let match: RegExpExecArray | null;
    while ((match = matcher.exec(text))) {
      const value = match[1]?.replace(/\s+/g, " ").trim().replace(/[.,;:]$/, "");
      if (!value || value.length < 3) continue;
      const key = `${kind}:${value.toLocaleLowerCase()}`;
      if (!entities.has(key)) {
        entities.set(key, {
          entity: { kind, value: value.slice(0, 80), confidence: "high" },
          index: match.index,
        });
      }
    }
  }
  return [...entities.values()]
    .sort((a, b) => a.index - b.index)
    .slice(0, 12)
    .map(({ entity }) => entity);
}
