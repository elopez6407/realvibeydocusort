import { detectVersion, splitWords } from "./naming.ts";
import type { DuplicateStatus, FileRecord } from "./types.ts";

function similar(a: string, b: string): boolean {
  const wa = new Set(splitWords(a.toLowerCase()));
  const wb = splitWords(b.toLowerCase());
  if (!wa.size || !wb.length) return false;
  const overlap = wb.filter((w) => wa.has(w)).length;
  return overlap / Math.max(wa.size, wb.length) >= 0.7;
}

export function detectDuplicates(records: FileRecord[]): FileRecord[] {
  const byHash = new Map<string, FileRecord>();
  const byName = new Map<string, FileRecord[]>();

  for (const rec of records) {
    const key = rec.originalName.toLowerCase();
    const list = byName.get(key) ?? [];
    list.push(rec);
    byName.set(key, list);
  }

  for (const rec of records) {
    rec.duplicateStatus = "unique";
    rec.duplicateOf = undefined;
    if (rec.hash) {
      const first = byHash.get(rec.hash);
      if (first && first.id !== rec.id) {
        rec.duplicateStatus = "exact";
        rec.duplicateOf = first.id;
        continue;
      }
      if (!first) byHash.set(rec.hash, rec);
    }
    const sameName = byName.get(rec.originalName.toLowerCase()) ?? [];
    const other = sameName.find((r) => r.id !== rec.id);
    if (other && rec.hash && other.hash && rec.hash !== other.hash) {
      rec.duplicateStatus = "sameNameDifferentContent";
      rec.duplicateOf = other.id;
      continue;
    }
    const va = detectVersion(rec.originalName);
    const sibling = records.find((r) => {
      if (r.id === rec.id) return false;
      const vb = detectVersion(r.originalName);
      return va.base && vb.base && va.base.toLowerCase() === vb.base.toLowerCase();
    });
    if (sibling) {
      rec.duplicateStatus = "possibleVersion";
      rec.duplicateOf = sibling.id;
      rec.versionLabel = va.version ? `v${va.version}` : undefined;
      continue;
    }
    const close = records.find(
      (r) => r.id !== rec.id && similar(r.originalName, rec.originalName),
    );
    if (close) {
      rec.duplicateStatus = "similarFilename";
      rec.duplicateOf = close.id;
    }
  }
  return records;
}

export function duplicateLabel(status: DuplicateStatus): string {
  switch (status) {
    case "exact":
      return "Exact duplicate";
    case "sameNameDifferentContent":
      return "Same name / different content";
    case "similarFilename":
      return "Similar filename";
    case "possibleVersion":
      return "Possible version";
    default:
      return "Unique";
  }
}
