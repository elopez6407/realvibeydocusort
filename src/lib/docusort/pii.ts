import type { PiiConfidence, PiiDetection, PiiKind } from "./types.ts";

function luhnOk(num: string): boolean {
  const digits = num.replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  let alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = Number(digits[i]);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

function maskKeepLast(value: string, keep = 4): string {
  const digits = value.replace(/\D/g, "");
  const last = digits.slice(-keep);
  if (value.includes("@")) {
    const [user, domain] = value.split("@");
    return `${user.slice(0, 1)}***@${domain}`;
  }
  if (value.includes("-") && digits.length === 9) return `XXX-XX-${last}`;
  if (digits.length >= 10) return `${"X".repeat(Math.max(0, digits.length - keep))}${last}`;
  return `${value.slice(0, 2)}***`;
}

const PATTERNS: {
  kind: PiiKind;
  re: RegExp;
  confidence: PiiConfidence;
  context?: RegExp;
  requireContext?: boolean;
  validate?: (m: string) => boolean;
}[] = [
  {
    kind: "ssn",
    re: /\b(?!000|666|9\d{2})\d{3}-(?!00)\d{2}-(?!0000)\d{4}\b/g,
    confidence: "MEDIUM",
    context: /\b(ssn|social security|taxpayer identification)\b/i,
  },
  {
    kind: "ssn",
    re: /\b(?!000|666|9\d{2})\d{3}(?!00)\d{2}(?!0000)\d{4}\b/g,
    confidence: "HIGH",
    context: /\b(ssn|social security|taxpayer identification)\b/i,
    requireContext: true,
    validate: (m) => m.length === 9,
  },
  {
    kind: "creditCard",
    re: /\b(?:\d[ -]*?){13,19}\b/g,
    confidence: "HIGH",
    context: /\b(credit card|card number|payment card|visa|mastercard|amex)\b/i,
    requireContext: true,
    validate: luhnOk,
  },
  {
    kind: "taxId",
    re: /\b\d{2}-\d{7}\b/g,
    confidence: "HIGH",
    context: /\b(ein|employer identification|tax id|taxpayer identification)\b/i,
    requireContext: true,
  },
  {
    kind: "email",
    re: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,
    confidence: "HIGH",
  },
  {
    kind: "phone",
    re: /\b(?:\+?1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}\b/g,
    confidence: "MEDIUM",
    context: /\b(phone|telephone|tel|mobile|cell|fax|contact|call)\b/i,
    requireContext: true,
  },
  {
    kind: "passport",
    re: /\b(?:passport|ppt)[:\s#]*([A-Z]{1,2}\d{6,9})\b/gi,
    confidence: "MEDIUM",
  },
  {
    kind: "driverLicense",
    re: /\b(?:driver(?:'s)?\s*license|dl)[:\s#]*([A-Z0-9]{6,15})\b/gi,
    confidence: "LOW",
  },
  {
    kind: "bankAccount",
    re: /\b(?:routing|account)[:\s#]*(\d{8,17})\b/gi,
    confidence: "MEDIUM",
  },
  {
    kind: "address",
    re: /\b\d{1,5}\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\s+(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Lane|Ln|Drive|Dr)\b/g,
    confidence: "MEDIUM",
    context: /\b(address|mailing|residence|located at|lives at)\b/i,
    requireContext: true,
  },
];

export function detectPii(text: string): PiiDetection[] {
  if (!text) return [];
  const found = new Map<string, PiiDetection>();
  for (const spec of PATTERNS) {
    const re = new RegExp(spec.re.source, spec.re.flags.includes("g") ? spec.re.flags : spec.re.flags + "g");
    let match: RegExpExecArray | null;
    while ((match = re.exec(text))) {
      const raw = match[1] ?? match[0];
      if (spec.validate && !spec.validate(raw)) continue;
      if (spec.kind === "creditCard" && raw.replace(/\D/g, "").length < 13) continue;
      const context = text.slice(Math.max(0, match.index - 80), Math.min(text.length, re.lastIndex + 80));
      if (spec.requireContext && spec.context && !spec.context.test(context)) continue;
      const key = `${spec.kind}:${maskKeepLast(raw)}`;
      const existing = found.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        found.set(key, {
          kind: spec.kind,
          confidence: spec.context ? (spec.context.test(context) ? spec.confidence : "LOW") : spec.confidence,
          masked: maskKeepLast(raw),
          count: 1,
        });
      }
    }
  }
  return [...found.values()];
}

export function piiLabel(kind: PiiKind): string {
  const labels: Record<PiiKind, string> = {
    ssn: "Possible SSN",
    creditCard: "Possible credit card",
    taxId: "Possible tax ID",
    passport: "Possible passport number",
    driverLicense: "Possible driver license",
    bankAccount: "Possible bank account",
    email: "Email address",
    phone: "Phone number",
    address: "Possible address",
  };
  return labels[kind];
}

export function highestPii(dets: PiiDetection[]): PiiConfidence | null {
  if (dets.some((d) => d.confidence === "HIGH")) return "HIGH";
  if (dets.some((d) => d.confidence === "MEDIUM")) return "MEDIUM";
  if (dets.length) return "LOW";
  return null;
}
