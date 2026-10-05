export interface DocumentDate {
  iso: string;
  source: "document context" | "filename";
  confidence: "medium" | "high";
}

interface DateCandidate {
  iso: string;
  index: number;
  end: number;
}

const MONTHS: Record<string, string> = {
  jan: "01",
  january: "01",
  feb: "02",
  february: "02",
  mar: "03",
  march: "03",
  apr: "04",
  april: "04",
  may: "05",
  jun: "06",
  june: "06",
  jul: "07",
  july: "07",
  aug: "08",
  august: "08",
  sep: "09",
  sept: "09",
  september: "09",
  oct: "10",
  october: "10",
  nov: "11",
  november: "11",
  dec: "12",
  december: "12",
};

function toIso(year: number, month: number, day: number): string | undefined {
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    year < 1900 ||
    year > 2100 ||
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return undefined;
  }
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function parseDate(value: string): string | undefined {
  const iso = value.match(/^(20\d{2})[-/](\d{1,2})[-/](\d{1,2})$/);
  if (iso) return toIso(Number(iso[1]), Number(iso[2]), Number(iso[3]));

  const mdy = value.match(/^(\d{1,2})[/-](\d{1,2})[/-](20\d{2})$/);
  if (mdy) {
    const first = Number(mdy[1]);
    const second = Number(mdy[2]);
    if (first > 12 && second <= 12) return toIso(Number(mdy[3]), second, first);
    if (second > 12 && first <= 12) return toIso(Number(mdy[3]), first, second);
    if (first === second) return toIso(Number(mdy[3]), first, second);
  }

  const monthDate = value.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(20\d{2})$/);
  if (monthDate) {
    const month = MONTHS[monthDate[1].toLowerCase()];
    if (month) return toIso(Number(monthDate[3]), Number(month), Number(monthDate[2]));
  }
  return undefined;
}

function findCandidates(text: string): DateCandidate[] {
  const pattern =
    /(?<!\d)(?:20\d{2}[-/]\d{1,2}[-/]\d{1,2}|\d{1,2}[/-]\d{1,2}[/-]20\d{2}|(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{1,2},?\s+20\d{2})(?!\d)/gi;
  const candidates: DateCandidate[] = [];
  for (const match of text.matchAll(pattern)) {
    const iso = parseDate(match[0]);
    if (iso && match.index !== undefined) {
      candidates.push({ iso, index: match.index, end: match.index + match[0].length });
    }
  }
  return candidates;
}

function contextRank(text: string, candidate: DateCandidate): number {
  const before = text.slice(Math.max(0, candidate.index - 72), candidate.index).split(/[\n.!?;]/).at(-1) ?? "";
  const after = text.slice(candidate.end, Math.min(text.length, candidate.end + 48)).split(/[\n.!?;]/)[0] ?? "";
  const context = `${before} ${after}`.toLowerCase();
  if (/\b(copyright|©|expires?|expiration|due date|date of birth|\bdob\b|born|page\s+\d+)\b/.test(context)) return -1;
  if (/\b(effective date|invoice date|statement date|transaction date|document date|date issued|issued on|prepared on|dated|signed on)\b/.test(context)) {
    return 4;
  }
  if (/\b(appointment date|meeting date|event date|publication date|published on|service date|visit date)\b/.test(context)) {
    return 3;
  }
  return 0;
}

function uniqueByIso(candidates: DateCandidate[]): DateCandidate[] {
  return [...new Map(candidates.map((candidate) => [candidate.iso, candidate])).values()];
}

export function selectDocumentDate(text: string, filename: string): DocumentDate | undefined {
  const textCandidates = findCandidates(text);
  const ranked = textCandidates
    .map((candidate) => ({ candidate, rank: contextRank(text, candidate) }))
    .filter((item) => item.rank > 0)
    .sort((a, b) => b.rank - a.rank);
  if (ranked.length) {
    const topRank = ranked[0].rank;
    const top = uniqueByIso(ranked.filter((item) => item.rank === topRank).map((item) => item.candidate));
    if (top.length === 1) {
      return { iso: top[0].iso, source: "document context", confidence: "high" };
    }
    return undefined;
  }

  const unlabelled = uniqueByIso(textCandidates.filter((candidate) => contextRank(text, candidate) === 0));
  if (unlabelled.length === 1 && textCandidates.length === 1) {
    return { iso: unlabelled[0].iso, source: "document context", confidence: "medium" };
  }

  const filenameDates = uniqueByIso(findCandidates(filename));
  if (filenameDates.length === 1) {
    return { iso: filenameDates[0].iso, source: "filename", confidence: "medium" };
  }
  return undefined;
}
