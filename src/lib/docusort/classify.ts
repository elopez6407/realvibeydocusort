export interface CategoryScore {
  category: string;
  detailed: string;
  streamlined: string;
  score: number;
  hits: string[];
}

const TAXONOMY: {
  category: string;
  detailed: string;
  streamlined: string;
  keywords: string[];
}[] = [
  {
    category: "Invoices",
    detailed: "Finance/Invoices",
    streamlined: "Finance",
    keywords: ["invoice", "invoiced", "bill to", "amount due", "remit", "qty", "unit price", "net 30"],
  },
  {
    category: "Receipts",
    detailed: "Finance/Receipts",
    streamlined: "Finance",
    keywords: ["receipt", "paid in full", "transaction", "merchant", "subtotal", "change due"],
  },
  {
    category: "Finance",
    detailed: "Finance/Budget",
    streamlined: "Finance",
    keywords: [
      "budget",
      "fiscal",
      "forecast",
      "payroll",
      "expense",
      "revenue",
      "profit",
      "tax",
      "balance sheet",
      "accounts payable",
      "construction project",
      "projected budget",
    ],
  },
  {
    category: "Contracts",
    detailed: "Legal/Contracts",
    streamlined: "Work",
    keywords: ["agreement", "contract", "hereby", "party of", "terms and conditions", "witnesseth", "indemnify"],
  },
  {
    category: "Legal",
    detailed: "Legal/Correspondence",
    streamlined: "Work",
    keywords: ["court", "plaintiff", "defendant", "statute", "attorney", "counsel", "affidavit"],
  },
  {
    category: "Human Resources",
    detailed: "Human Resources/Personnel",
    streamlined: "Work",
    keywords: ["resume", "curriculum vitae", "cv", "job description", "employee", "onboarding", "benefits", "offer letter"],
  },
  {
    category: "Projects",
    detailed: "Projects/Active",
    streamlined: "Projects",
    keywords: ["project", "milestone", "deliverable", "scope of work", "timeline", "sprint", "kickoff"],
  },
  {
    category: "Reports",
    detailed: "Projects/Reports",
    streamlined: "Work",
    keywords: ["report", "findings", "executive summary", "analysis", "quarterly", "annual review"],
  },
  {
    category: "Education",
    detailed: "Education/Coursework",
    streamlined: "Personal",
    keywords: ["syllabus", "assignment", "lecture", "homework", "course", "university", "professor", "transcript"],
  },
  {
    category: "Research",
    detailed: "Research/Notes",
    streamlined: "Work",
    keywords: ["abstract", "methodology", "citation", "hypothesis", "references", "doi"],
  },
  {
    category: "Administrative",
    detailed: "Administrative/Records",
    streamlined: "Work",
    keywords: ["memo", "agenda", "minutes", "policy", "procedure", "notice", "registration", "renewal"],
  },
  {
    category: "Personal",
    detailed: "Personal/Records",
    streamlined: "Personal",
    keywords: ["family", "personal", "vacation", "medical", "vehicle", "insurance", "lease"],
  },
];

export const ALL_CATEGORIES = [
  "Finance",
  "Legal",
  "Human Resources",
  "Projects",
  "Education",
  "Personal",
  "Administrative",
  "Reports",
  "Contracts",
  "Invoices",
  "Receipts",
  "Research",
  "Unknown",
];

export function classifyDocument(text: string, filename: string): CategoryScore {
  const content = text.toLowerCase();
  const name = filename.toLowerCase();
  const hay = `${name}\n${content}`;
  let best: CategoryScore = {
    category: "Unknown",
    detailed: "Unknown",
    streamlined: "Work",
    score: 0,
    hits: [],
  };

  for (const row of TAXONOMY) {
    const hits: string[] = [];
    let score = 0;
    let filenameHit = false;
    let contentHit = false;
    for (const kw of row.keywords) {
      if (hay.includes(kw)) {
        hits.push(kw);
        score += kw.length > 10 ? 3 : 2;
        if (name.includes(kw)) {
          score += 2;
          filenameHit = true;
        }
        if (content.includes(kw)) contentHit = true;
      }
    }
    if (score > best.score) {
      best = {
        category: score >= 5 && (hits.length >= 2 || (filenameHit && contentHit)) ? row.category : "Unknown",
        detailed: row.detailed,
        streamlined: row.streamlined,
        score,
        hits,
      };
    }
  }

  if (best.score === 0) {
    const ext = filename.split(".").pop()?.toLowerCase();
    if (ext === "xlsx" || ext === "xls" || ext === "csv") {
      return {
        category: "Finance",
        detailed: "Finance/Spreadsheets",
        streamlined: "Finance",
        score: 1,
        hits: ["spreadsheet"],
      };
    }
  }
  if (best.category === "Unknown") {
    return { ...best, detailed: "Unknown", streamlined: "Work" };
  }
  return best;
}

export function fileKindFromExt(ext: string): import("./types.ts").FileKind {
  const e = ext.toLowerCase().replace(/^\./, "");
  if (["doc", "docx", "odt", "rtf"].includes(e)) return "word";
  if (["xls", "xlsx", "ods"].includes(e)) return "excel";
  if (["ppt", "pptx", "odp"].includes(e)) return "powerpoint";
  if (["txt", "md", "log", "json", "xml", "html", "htm"].includes(e)) return "text";
  if (e === "csv") return "csv";
  if (["jpg", "jpeg", "png", "gif", "webp", "bmp"].includes(e)) return "image";
  if (e === "pdf") return "pdf";
  return "unsupported";
}

export function isContentExtractable(kind: import("./types.ts").FileKind, ext: string): boolean {
  const e = ext.toLowerCase().replace(/^\./, "");
  if (["docx", "xlsx", "pptx", "txt", "csv", "md", "json", "xml", "html", "htm", "log"].includes(e)) {
    return true;
  }
  return kind === "text" || kind === "csv";
}
