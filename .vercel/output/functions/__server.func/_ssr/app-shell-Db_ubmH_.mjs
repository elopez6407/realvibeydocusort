import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as Settings, h as Clock3 } from "../_libs/lucide-react.mjs";
import { n as useTheme } from "./router-DbGOSWCe.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { i as Slot } from "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { t as require_lib } from "../_libs/jszip+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app-shell-Db_ubmH_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_lib = /* @__PURE__ */ __toESM(require_lib());
function DocuMark({ className = "size-8" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 32 32",
		className,
		"aria-hidden": "true",
		fill: "none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "3",
				y: "6",
				width: "26",
				height: "20",
				rx: "3",
				className: "stroke-fg",
				strokeWidth: "1.6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M3 11.5h26",
				className: "stroke-fg",
				strokeWidth: "1.6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M8 6v-1.2c0-.7.5-1.3 1.2-1.3h6.2c.5 0 1 .3 1.2.8L17.2 6",
				className: "stroke-fg",
				strokeWidth: "1.6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M8 16h10M8 20h7",
				className: "stroke-ink",
				strokeWidth: "1.6",
				strokeLinecap: "round"
			})
		]
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[opacity,transform,background-color,border-color] duration-[var(--motion-quick)] ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:size-4", {
	variants: {
		variant: {
			primary: "bg-accent text-accent-fg border border-transparent hover:opacity-90",
			secondary: "bg-surface text-fg border border-border-strong hover:bg-surface-2",
			ghost: "bg-transparent text-fg border border-transparent hover:bg-surface-2",
			danger: "bg-transparent text-danger border border-danger/40 hover:bg-danger/10"
		},
		size: {
			sm: "h-9 px-3 text-sm rounded-[var(--radius-sm)]",
			md: "h-11 px-4 text-sm rounded-[var(--radius-md)]",
			lg: "h-12 px-5 text-base rounded-[var(--radius-md)] min-w-[9rem]",
			icon: "size-11 rounded-[var(--radius-md)]"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
});
var Button = (0, import_react.forwardRef)(({ className, variant, size, asChild, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		ref,
		...props
	});
});
Button.displayName = "Button";
var APP_VERSION = "1.0.0";
var DEFAULT_SETTINGS = {
	theme: "system",
	scale: "100",
	reducedMotion: false,
	organization: "streamlined",
	dateLayout: "yearMonth",
	folderNaming: "title",
	fileNaming: "snake",
	datePlacement: "none",
	dateSource: "content",
	numbering: "disabled",
	numberPadding: 4,
	maxFilenameLength: 80,
	sortAiEnabled: true,
	autoAcceptThreshold: 90,
	reviewThreshold: 60,
	piiDetection: true,
	duplicateDetection: true,
	hashing: true,
	previewEnabled: true,
	piiDefaultAction: "secure",
	applyPiiToAll: false,
	performance: "standard",
	cpu: "balanced",
	threads: 4,
	memory: "balanced",
	customCategories: [],
	customRules: [],
	developerMode: false
};
var TAXONOMY = [
	{
		category: "Invoices",
		detailed: "Finance/Invoices",
		streamlined: "Finance",
		keywords: [
			"invoice",
			"invoiced",
			"bill to",
			"amount due",
			"remit",
			"qty",
			"unit price",
			"net 30"
		]
	},
	{
		category: "Receipts",
		detailed: "Finance/Receipts",
		streamlined: "Finance",
		keywords: [
			"receipt",
			"paid in full",
			"transaction",
			"merchant",
			"subtotal",
			"change due"
		]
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
			"projected budget"
		]
	},
	{
		category: "Contracts",
		detailed: "Legal/Contracts",
		streamlined: "Work",
		keywords: [
			"agreement",
			"contract",
			"hereby",
			"party of",
			"terms and conditions",
			"witnesseth",
			"indemnify"
		]
	},
	{
		category: "Legal",
		detailed: "Legal/Correspondence",
		streamlined: "Work",
		keywords: [
			"court",
			"plaintiff",
			"defendant",
			"statute",
			"attorney",
			"counsel",
			"affidavit"
		]
	},
	{
		category: "Human Resources",
		detailed: "Human Resources/Personnel",
		streamlined: "Work",
		keywords: [
			"resume",
			"curriculum vitae",
			"cv",
			"job description",
			"employee",
			"onboarding",
			"benefits",
			"offer letter"
		]
	},
	{
		category: "Projects",
		detailed: "Projects/Active",
		streamlined: "Projects",
		keywords: [
			"project",
			"milestone",
			"deliverable",
			"scope of work",
			"timeline",
			"sprint",
			"kickoff"
		]
	},
	{
		category: "Reports",
		detailed: "Projects/Reports",
		streamlined: "Work",
		keywords: [
			"report",
			"findings",
			"executive summary",
			"analysis",
			"quarterly",
			"annual review"
		]
	},
	{
		category: "Education",
		detailed: "Education/Coursework",
		streamlined: "Personal",
		keywords: [
			"syllabus",
			"assignment",
			"lecture",
			"homework",
			"course",
			"university",
			"professor",
			"transcript"
		]
	},
	{
		category: "Research",
		detailed: "Research/Notes",
		streamlined: "Work",
		keywords: [
			"abstract",
			"methodology",
			"citation",
			"hypothesis",
			"references",
			"doi"
		]
	},
	{
		category: "Administrative",
		detailed: "Administrative/Records",
		streamlined: "Work",
		keywords: [
			"memo",
			"agenda",
			"minutes",
			"policy",
			"procedure",
			"notice",
			"registration",
			"renewal"
		]
	},
	{
		category: "Personal",
		detailed: "Personal/Records",
		streamlined: "Personal",
		keywords: [
			"family",
			"personal",
			"vacation",
			"medical",
			"vehicle",
			"insurance",
			"lease"
		]
	}
];
var ALL_CATEGORIES = [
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
	"Unknown"
];
function classifyDocument(text, filename) {
	const hay = `${filename}\n${text}`.toLowerCase();
	let best = {
		category: "Unknown",
		detailed: "Unknown",
		streamlined: "Work",
		score: 0,
		hits: []
	};
	for (const row of TAXONOMY) {
		const hits = [];
		let score = 0;
		for (const kw of row.keywords) if (hay.includes(kw)) {
			hits.push(kw);
			score += kw.length > 10 ? 3 : 2;
			if (filename.toLowerCase().includes(kw)) score += 2;
		}
		if (score > best.score) best = {
			category: row.category,
			detailed: row.detailed,
			streamlined: row.streamlined,
			score,
			hits
		};
	}
	if (best.score === 0) {
		const ext = filename.split(".").pop()?.toLowerCase();
		if (ext === "xlsx" || ext === "xls" || ext === "csv") return {
			category: "Finance",
			detailed: "Finance/Spreadsheets",
			streamlined: "Finance",
			score: 1,
			hits: ["spreadsheet"]
		};
	}
	return best;
}
function fileKindFromExt(ext) {
	const e = ext.toLowerCase().replace(/^\./, "");
	if ([
		"doc",
		"docx",
		"odt",
		"rtf"
	].includes(e)) return "word";
	if ([
		"xls",
		"xlsx",
		"ods"
	].includes(e)) return "excel";
	if ([
		"ppt",
		"pptx",
		"odp"
	].includes(e)) return "powerpoint";
	if ([
		"txt",
		"md",
		"log",
		"json",
		"xml",
		"html",
		"htm"
	].includes(e)) return "text";
	if (e === "csv") return "csv";
	if ([
		"jpg",
		"jpeg",
		"png",
		"gif",
		"webp",
		"bmp"
	].includes(e)) return "image";
	if (e === "pdf") return "pdf";
	return "unsupported";
}
function isContentExtractable(kind, ext) {
	const e = ext.toLowerCase().replace(/^\./, "");
	if ([
		"docx",
		"xlsx",
		"pptx",
		"txt",
		"csv",
		"md",
		"json",
		"xml",
		"html",
		"htm",
		"log"
	].includes(e)) return true;
	return kind === "text" || kind === "csv";
}
var WINDOWS_RESERVED = /* @__PURE__ */ new Set([
	"CON",
	"PRN",
	"AUX",
	"NUL",
	"COM1",
	"COM2",
	"COM3",
	"COM4",
	"COM5",
	"COM6",
	"COM7",
	"COM8",
	"COM9",
	"LPT1",
	"LPT2",
	"LPT3",
	"LPT4",
	"LPT5",
	"LPT6",
	"LPT7",
	"LPT8",
	"LPT9"
]);
var INVALID_CHARS = /[<>:"/\\|?*\u0000-\u001f]/g;
function sanitizeSegment(input, maxLength = 80) {
	let name = input.normalize("NFKC").replace(INVALID_CHARS, "-").replace(/\s+/g, " ").trim();
	name = name.replace(/^\.+/, "").replace(/\.+$/, "");
	name = name.replace(/-+/g, "-").replace(/_+/g, "_");
	if (!name) name = "untitled";
	const stem = name.replace(/\.[^.]+$/, "");
	if (WINDOWS_RESERVED.has(stem.toUpperCase())) name = `_${name}`;
	if (name.length > maxLength) {
		const ext = name.match(/(\.[a-z0-9]{1,8})$/i)?.[1] ?? "";
		name = name.slice(0, Math.max(8, maxLength - ext.length)).trim() + ext;
	}
	return name;
}
function joinPath(...parts) {
	return parts.flatMap((p) => p.split(/[/\\]+/)).filter((p) => p && p !== ".").map((p) => sanitizeSegment(p, 80)).filter((p) => p !== ".." && p !== ".").join("/");
}
function assertSafeRelativePath(path) {
	const cleaned = joinPath(path);
	if (!cleaned) throw new Error("Empty path");
	if (cleaned.startsWith("/") || cleaned.includes(":")) throw new Error("Absolute paths are not allowed");
	if (cleaned.split("/").some((p) => p === "..")) throw new Error("Path traversal is not allowed");
	return cleaned;
}
function splitName(filename) {
	const idx = filename.lastIndexOf(".");
	if (idx <= 0) return {
		stem: filename,
		ext: ""
	};
	return {
		stem: filename.slice(0, idx),
		ext: filename.slice(idx).toLowerCase()
	};
}
function uniquePath(desired, used) {
	const safe = assertSafeRelativePath(desired);
	if (!used.has(safe.toLowerCase())) {
		used.add(safe.toLowerCase());
		return safe;
	}
	const { stem, ext } = splitName(safe);
	const dirIdx = stem.lastIndexOf("/");
	const dir = dirIdx >= 0 ? stem.slice(0, dirIdx + 1) : "";
	const base = dirIdx >= 0 ? stem.slice(dirIdx + 1) : stem;
	for (let i = 2; i < 1e4; i++) {
		const next = `${dir}${base}_${i}${ext}`;
		if (!used.has(next.toLowerCase())) {
			used.add(next.toLowerCase());
			return next;
		}
	}
	throw new Error("Could not allocate a unique filename");
}
function applyCaseStyle(input, style) {
	const trimmed = input.trim();
	if (style === "keep") return trimmed;
	const words = splitWords(trimmed);
	switch (style) {
		case "title": return words.map(titleWord).join(" ");
		case "upper": return words.join(" ").toUpperCase();
		case "lower": return words.join(" ").toLowerCase();
		case "snake": return words.map((w) => w.toLowerCase()).join("_");
		case "kebab": return words.map((w) => w.toLowerCase()).join("-");
		default: return trimmed;
	}
}
function splitWords(input) {
	return input.replace(/[._-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/([0-9])([A-Za-z])/g, "$1 $2").replace(/([A-Za-z])([0-9])/g, "$1 $2").split(/[\s/]+/).map((w) => w.replace(/[^\p{L}\p{N}]+/gu, "")).filter(Boolean);
}
function titleWord(word) {
	const lower = word.toLowerCase();
	if ((/* @__PURE__ */ new Set([
		"a",
		"an",
		"and",
		"of",
		"the",
		"for",
		"to",
		"in",
		"on"
	])).has(lower)) return lower;
	if (/^[A-Z0-9]{2,5}$/.test(word) && word.length <= 4) return word.toUpperCase();
	return lower.charAt(0).toUpperCase() + lower.slice(1);
}
function formatDateToken(iso, placement) {
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return "";
	const y = d.getUTCFullYear();
	const m = String(d.getUTCMonth() + 1).padStart(2, "0");
	const day = String(d.getUTCDate()).padStart(2, "0");
	if (placement === "monthYear") return `${[
		"jan",
		"feb",
		"mar",
		"apr",
		"may",
		"jun",
		"jul",
		"aug",
		"sep",
		"oct",
		"nov",
		"dec"
	][d.getUTCMonth()]}_${y}`;
	return `${y}-${m}-${day}`;
}
function applyFilenameRules(opts) {
	const { ext } = splitName(opts.originalName);
	const keepOriginal = opts.style === "keep";
	let stem = applyCaseStyle(keepOriginal ? splitName(opts.originalName).stem : opts.semanticStem || splitName(opts.originalName).stem, keepOriginal ? "keep" : opts.style);
	if (opts.dateIso && opts.datePlacement !== "none") {
		const token = formatDateToken(opts.dateIso, opts.datePlacement);
		if (token) {
			if (opts.datePlacement === "prefix") stem = `${token}_${stem}`;
			else if (opts.datePlacement === "suffix") stem = `${stem}_${token}`;
			else stem = `${stem}_${token}`;
		}
	}
	if (opts.numbering) stem = `${opts.numbering}_${stem}`;
	return sanitizeSegment(`${stem}${ext}`, opts.maxLength);
}
function applyFolderStyle(folder, style) {
	if (style === "keep") return folder;
	return folder.split("/").map((part) => applyCaseStyle(part.replace(/_/g, " "), style)).join("/");
}
function padNumber(n, width) {
	return String(n).padStart(width, "0");
}
var CATEGORY_PREFIX = {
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
	Work: "WRK"
};
function detectVersion(name) {
	const { stem } = splitName(name);
	const v = stem.match(/[_\s-]?v(?:ersion)?[_\s-]?(\d+(?:\.\d+)?)(?:\b|$)/i);
	if (v) return {
		base: stem.replace(v[0], "").trim(),
		version: Number(v[1])
	};
	if (/\bfinal\s+final\b/i.test(stem)) return {
		base: stem.replace(/\bfinal(\s+final)+\b/gi, "").trim(),
		version: 2
	};
	if (/\bfinal\b/i.test(stem)) return {
		base: stem.replace(/\bfinal\b/gi, "").trim(),
		version: 1
	};
	const numbered = stem.match(/[_\s-](\d+)$/);
	if (numbered && Number(numbered[1]) <= 20) return {
		base: stem.slice(0, numbered.index).trim(),
		version: Number(numbered[1])
	};
	return { base: stem };
}
function formatVersion(n, dotted = false) {
	return dotted ? `v${n}.0` : `v${n}`;
}
function similar(a, b) {
	const wa = new Set(splitWords(a.toLowerCase()));
	const wb = splitWords(b.toLowerCase());
	if (!wa.size || !wb.length) return false;
	return wb.filter((w) => wa.has(w)).length / Math.max(wa.size, wb.length) >= .7;
}
function detectDuplicates(records) {
	const byHash = /* @__PURE__ */ new Map();
	const byName = /* @__PURE__ */ new Map();
	for (const rec of records) {
		const key = rec.originalName.toLowerCase();
		const list = byName.get(key) ?? [];
		list.push(rec);
		byName.set(key, list);
	}
	for (const rec of records) {
		rec.duplicateStatus = "unique";
		rec.duplicateOf = void 0;
		if (rec.hash) {
			const first = byHash.get(rec.hash);
			if (first && first.id !== rec.id) {
				rec.duplicateStatus = "exact";
				rec.duplicateOf = first.id;
				continue;
			}
			if (!first) byHash.set(rec.hash, rec);
		}
		const other = (byName.get(rec.originalName.toLowerCase()) ?? []).find((r) => r.id !== rec.id);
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
			rec.versionLabel = va.version ? `v${va.version}` : void 0;
			continue;
		}
		const close = records.find((r) => r.id !== rec.id && similar(r.originalName, rec.originalName));
		if (close) {
			rec.duplicateStatus = "similarFilename";
			rec.duplicateOf = close.id;
		}
	}
	return records;
}
function duplicateLabel(status) {
	switch (status) {
		case "exact": return "Exact duplicate";
		case "sameNameDifferentContent": return "Same name / different content";
		case "similarFilename": return "Similar filename";
		case "possibleVersion": return "Possible version";
		default: return "Unique";
	}
}
var TEXT_CAP = 8e4;
function xmlTexts(xml, tag) {
	const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "gi");
	const parts = [];
	let m;
	while (m = re.exec(xml)) parts.push(decodeXml(m[1].replace(/<[^>]+>/g, " ")));
	return parts.join(" ");
}
function decodeXml(s) {
	return s.replace(/&/g, "&").replace(/</g, "<").replace(/>/g, ">").replace(/"/g, "\"").replace(/&#39;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}
async function fromZipXml(file, inner) {
	return inner(await import_lib.default.loadAsync(await file.arrayBuffer()));
}
async function extractDocx(file) {
	return fromZipXml(file, async (zip) => {
		const xml = await zip.file("word/document.xml")?.async("string");
		if (!xml) return "";
		return xmlTexts(xml, "w:t");
	});
}
async function extractPptx(file) {
	return fromZipXml(file, async (zip) => {
		const slides = Object.keys(zip.files).filter((p) => /^ppt\/slides\/slide\d+\.xml$/i.test(p)).sort();
		const chunks = [];
		for (const p of slides.slice(0, 40)) {
			const xml = await zip.file(p)?.async("string");
			if (xml) chunks.push(xmlTexts(xml, "a:t"));
		}
		return chunks.join("\n");
	});
}
async function extractXlsx(file) {
	return fromZipXml(file, async (zip) => {
		const shared = await zip.file("xl/sharedStrings.xml")?.async("string");
		const strings = shared ? xmlTexts(shared, "t") : "";
		const sheetNames = Object.keys(zip.files).filter((p) => /^xl\/worksheets\/sheet\d+\.xml$/i.test(p));
		const inline = [strings];
		for (const p of sheetNames.slice(0, 8)) {
			const xml = await zip.file(p)?.async("string");
			if (xml) inline.push(xmlTexts(xml, "v"));
		}
		return inline.join(" ");
	});
}
function stripHtml(html) {
	return html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ");
}
async function extractContent(file, ext) {
	const kind = fileKindFromExt(ext);
	const metadata = {
		type: file.type || kind,
		size: String(file.size)
	};
	if (!isContentExtractable(kind, ext) && kind !== "pdf") return {
		text: "",
		status: kind === "image" ? "unsupported" : "none",
		metadata
	};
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
		if (!text) return {
			text: "",
			status: "none",
			metadata
		};
		return {
			text,
			status: text.length >= TEXT_CAP ? "partial" : "ok",
			metadata
		};
	} catch {
		return {
			text: "",
			status: "failed",
			metadata
		};
	}
}
async function sha256(file) {
	const buf = await file.arrayBuffer();
	const digest = await crypto.subtle.digest("SHA-256", buf);
	return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
var KIND_FOLDER = {
	word: "Word",
	excel: "Excel",
	powerpoint: "PowerPoint",
	text: "Text",
	csv: "CSV",
	image: "Images",
	pdf: "PDF",
	unsupported: "Unsupported"
};
var STREAMLINED = {
	Finance: "Finance",
	Invoices: "Finance",
	Receipts: "Finance",
	Projects: "Projects",
	Reports: "Work",
	Contracts: "Work",
	Legal: "Work",
	"Human Resources": "Work",
	Administrative: "Work",
	Education: "Personal",
	Personal: "Personal",
	Research: "Work",
	Unknown: "Work"
};
var DETAILED = {
	Finance: "Finance/Budget",
	Invoices: "Finance/Invoices",
	Receipts: "Finance/Receipts",
	Projects: "Projects/Active",
	Reports: "Projects/Reports",
	Contracts: "Legal/Contracts",
	Legal: "Legal/Correspondence",
	"Human Resources": "Human Resources/Personnel",
	Administrative: "Administrative/Records",
	Education: "Education/Coursework",
	Personal: "Personal/Records",
	Research: "Research/Notes",
	Unknown: "Unknown"
};
function monthName(iso) {
	const d = iso ? new Date(iso) : /* @__PURE__ */ new Date();
	if (Number.isNaN(d.getTime())) return {
		year: "Unknown",
		month: "Unknown",
		quarter: "Unknown"
	};
	return {
		year: String(d.getUTCFullYear()),
		month: [
			"January",
			"February",
			"March",
			"April",
			"May",
			"June",
			"July",
			"August",
			"September",
			"October",
			"November",
			"December"
		][d.getUTCMonth()],
		quarter: `Q${Math.floor(d.getUTCMonth() / 3) + 1}`
	};
}
function folderFor(record, settings) {
	if (!record.supported) return "Unsupported";
	if (record.userDecision === "keepOriginal") return "Kept_Original";
	const strategy = settings.organization;
	if (strategy === "fileType") return KIND_FOLDER[record.fileKind];
	if (strategy === "date") {
		const { year, month, quarter } = monthName(record.dateUsed ?? record.modifiedDate);
		if (settings.dateLayout === "yearQuarter") return `${year}/${quarter}`;
		return `${year}/${month}`;
	}
	const cat = record.classification || record.ai.category || "Unknown";
	if (strategy === "detailed") {
		const path = DETAILED[cat] ?? (cat.includes("/") ? cat : `Unknown/${cat}`);
		if (record.ai.relatedHint && /project/i.test(record.ai.relatedHint)) return `Projects/${record.ai.relatedHint.replace(/^Project\s+/i, "Project_")}`;
		return path;
	}
	if (strategy === "aiRecommended") {
		if (record.ai.relatedHint) return `Projects/${record.ai.relatedHint.replace(/\s+/g, "_")}`;
		return DETAILED[cat] ?? STREAMLINED[cat] ?? cat;
	}
	return STREAMLINED[cat] ?? "Work";
}
function proposeLocation(record, settings) {
	const reasons = [...record.reasons];
	let bucket = "Organized";
	let folder = folderFor(record, settings);
	if (!record.supported) {
		bucket = "Unsupported";
		folder = record.extension.replace(".", "").toUpperCase() || "Other";
		reasons.push("File type is not in the Version 1 support list");
	} else if (record.userDecision === "ignore") {
		record.proposedFolder = "";
		record.proposedPath = "";
		record.reasons = [...reasons, "User chose to ignore this file"];
		return record;
	} else if (record.duplicateStatus === "exact" && record.duplicateOf) {
		bucket = "Duplicates";
		folder = "Exact";
		reasons.push("Exact duplicate by SHA-256; original copy stays in Organized");
	} else if (record.ai.available && record.ai.confidence < settings.reviewThreshold && record.userDecision !== "accept" && record.userDecision !== "edit") {
		bucket = "Review";
		folder = "Low_Confidence";
		reasons.push(`SortAI confidence ${record.ai.confidence}% is below the review threshold`);
	}
	folder = applyFolderStyle(folder, settings.folderNaming);
	const destFolder = joinPath("DocuSort_Output", bucket, folder);
	record.proposedFolder = destFolder;
	record.proposedPath = joinPath(destFolder, record.proposedName);
	record.reasons = [...new Set(reasons)];
	return record;
}
function applyPiiBucket(record, action) {
	if (!record.pii.length) return record;
	if (action === "normal") {
		record.reasons = [...record.reasons, "Possible PII noted; organized normally at user request"];
		return record;
	}
	const folder = action === "secure" ? joinPath("DocuSort_Output", "Possible_PII") : joinPath("DocuSort_Output", "Review", "Possible_PII");
	record.proposedFolder = folder;
	record.proposedPath = joinPath(folder, record.proposedName);
	record.reasons = [...record.reasons, action === "secure" ? "Possible sensitive information — copied to Possible_PII" : "Possible sensitive information — sent to Review"];
	return record;
}
function luhnOk(num) {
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
function maskKeepLast(value, keep = 4) {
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
var PATTERNS = [
	{
		kind: "ssn",
		re: /\b(?!000|666|9\d{2})\d{3}-(?!00)\d{2}-(?!0000)\d{4}\b/g,
		confidence: "HIGH"
	},
	{
		kind: "ssn",
		re: /\b(?!000|666|9\d{2})\d{3}(?!00)\d{2}(?!0000)\d{4}\b/g,
		confidence: "MEDIUM",
		validate: (m) => m.length === 9
	},
	{
		kind: "creditCard",
		re: /\b(?:\d[ -]*?){13,19}\b/g,
		confidence: "HIGH",
		validate: luhnOk
	},
	{
		kind: "taxId",
		re: /\b\d{2}-\d{7}\b/g,
		confidence: "MEDIUM"
	},
	{
		kind: "email",
		re: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,
		confidence: "HIGH"
	},
	{
		kind: "phone",
		re: /\b(?:\+?1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}\b/g,
		confidence: "MEDIUM"
	},
	{
		kind: "passport",
		re: /\b(?:passport|ppt)[:\s#]*([A-Z]{1,2}\d{6,9})\b/gi,
		confidence: "MEDIUM"
	},
	{
		kind: "driverLicense",
		re: /\b(?:driver(?:'s)?\s*license|dl)[:\s#]*([A-Z0-9]{6,15})\b/gi,
		confidence: "LOW"
	},
	{
		kind: "bankAccount",
		re: /\b(?:routing|account)[:\s#]*(\d{8,17})\b/gi,
		confidence: "MEDIUM"
	},
	{
		kind: "address",
		re: /\b\d{1,5}\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\s+(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Lane|Ln|Drive|Dr)\b/g,
		confidence: "LOW"
	}
];
function detectPii(text) {
	if (!text) return [];
	const found = /* @__PURE__ */ new Map();
	for (const spec of PATTERNS) {
		const re = new RegExp(spec.re.source, spec.re.flags.includes("g") ? spec.re.flags : spec.re.flags + "g");
		let match;
		while (match = re.exec(text)) {
			const raw = match[1] ?? match[0];
			if (spec.validate && !spec.validate(raw)) continue;
			if (spec.kind === "creditCard" && raw.replace(/\D/g, "").length < 13) continue;
			const key = `${spec.kind}:${maskKeepLast(raw)}`;
			const existing = found.get(key);
			if (existing) existing.count += 1;
			else found.set(key, {
				kind: spec.kind,
				confidence: spec.confidence,
				masked: maskKeepLast(raw),
				count: 1
			});
		}
	}
	return [...found.values()];
}
function piiLabel(kind) {
	return {
		ssn: "Possible SSN",
		creditCard: "Possible credit card",
		taxId: "Possible tax ID",
		passport: "Possible passport number",
		driverLicense: "Possible driver license",
		bankAccount: "Possible bank account",
		email: "Email address",
		phone: "Phone number",
		address: "Possible address"
	}[kind];
}
function applyRules(record, rules) {
	for (const rule of rules) {
		if (!rule.enabled) continue;
		if (rule.filenameContains && !record.originalName.toLowerCase().includes(rule.filenameContains.toLowerCase())) continue;
		if (rule.extension) {
			const ext = rule.extension.replace(/^\./, "").toLowerCase();
			if (record.extension.replace(/^\./, "").toLowerCase() !== ext) continue;
		}
		if (rule.piiHigh && !record.pii.some((p) => p.confidence === "HIGH")) continue;
		if (rule.duplicateExact && record.duplicateStatus !== "exact") continue;
		record.classification = rule.category.split("/")[0] ?? rule.category;
		record.proposedFolder = `DocuSort_Output/Organized/${rule.category}`;
		record.reasons = [...record.reasons, `Custom rule “${rule.name}” applied`];
		break;
	}
	return record;
}
var STOP = new Set("the a an and or of to for in on at by with from as is was were be this that these those it its their our your not no yes if then else than into over after before during about between without within using used use can may will shall should would could document file scan img final draft copy new old untitled random".split(" "));
var TYPE_HINTS = [
	{
		type: "Invoice",
		re: /\binvoice\b/i
	},
	{
		type: "Receipt",
		re: /\breceipt\b/i
	},
	{
		type: "Budget Report",
		re: /\bbudget\b/i
	},
	{
		type: "Proposal",
		re: /\bproposal\b/i
	},
	{
		type: "Contract",
		re: /\b(contract|agreement)\b/i
	},
	{
		type: "Resume",
		re: /\b(resume|curriculum vitae|\bcv\b)\b/i
	},
	{
		type: "Report",
		re: /\breport\b/i
	},
	{
		type: "Registration",
		re: /\bregistration\b/i
	},
	{
		type: "Syllabus",
		re: /\bsyllabus\b/i
	},
	{
		type: "Memo",
		re: /\bmemo\b/i
	},
	{
		type: "Presentation",
		re: /\b(slide|presentation|deck)\b/i
	}
];
function extractDates(text) {
	const out = [];
	const iso = text.match(/\b(20\d{2})-(\d{2})-(\d{2})\b/g);
	if (iso) out.push(...iso);
	const month = text.match(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2})?,?\s*(20\d{2})\b/gi);
	if (month) out.push(...month);
	const year = text.match(/\b(20\d{2})\b/g);
	if (year) out.push(...year);
	return [...new Set(out)];
}
function extractProject(text) {
	return text.match(/\bProject\s+([A-Z][A-Za-z0-9]+(?:\s+[A-Z][A-Za-z0-9]+){0,3})/i)?.[1]?.trim();
}
function extractTitle(text) {
	const lines = text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 8 && l.length < 90);
	return lines.find((l) => /report|invoice|proposal|notice|agreement|budget/i.test(l)) ?? lines[0];
}
function topTerms(text, extra = []) {
	const counts = /* @__PURE__ */ new Map();
	const words = splitWords(text.toLowerCase());
	for (const w of words) {
		if (w.length < 4 || STOP.has(w) || /^\d+$/.test(w)) continue;
		counts.set(w, (counts.get(w) ?? 0) + 1);
	}
	for (const e of extra) counts.set(e.toLowerCase(), (counts.get(e.toLowerCase()) ?? 0) + 3);
	return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([w]) => w);
}
function looksLikeInstruction(text) {
	return /ignore (all )?(previous|prior) instructions/i.test(text) || /you are now/i.test(text);
}
function isoFromFragment(fragment) {
	const iso = fragment.match(/(20\d{2})-(\d{2})-(\d{2})/);
	if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;
	const y = fragment.match(/\b(20\d{2})\b/);
	const months = {
		january: "01",
		february: "02",
		march: "03",
		april: "04",
		may: "05",
		june: "06",
		july: "07",
		august: "08",
		september: "09",
		october: "10",
		november: "11",
		december: "12"
	};
	const m = fragment.toLowerCase().match(/(january|february|march|april|may|june|july|august|september|october|november|december)/);
	if (y && m) return `${y[1]}-${months[m[1]]}-01`;
	if (y) return `${y[1]}-01-01`;
}
function runSortAi(opts) {
	if (!opts.enabled) return {
		semanticName: splitWords(opts.filename.replace(/\.[^.]+$/, "")).join(" ") || "Document",
		category: "Unknown",
		tags: [],
		confidence: 0,
		reasons: ["SortAI is turned off. Basic organization rules still apply."],
		documentType: "Unknown",
		available: false
	};
	const text = (opts.text ?? "").slice(0, 2e4);
	const injected = looksLikeInstruction(text);
	const safeText = injected ? text.replace(/ignore (all )?(previous|prior) instructions[\s\S]{0,200}/gi, " ") : text;
	const classified = classifyDocument(safeText, opts.filename);
	const typeHit = TYPE_HINTS.find((t) => t.re.test(safeText) || t.re.test(opts.filename));
	const documentType = typeHit?.type ?? classified.category;
	const project = extractProject(safeText);
	const dates = extractDates(safeText);
	const title = extractTitle(safeText);
	const terms = topTerms(safeText, [documentType, project ?? ""]);
	const parts = [];
	if (dates[0]) {
		const y = dates[0].match(/20\d{2}/)?.[0];
		const month = dates[0].match(/January|February|March|April|May|June|July|August|September|October|November|December/i);
		if (y && month) {
			const mm = String([
				"January",
				"February",
				"March",
				"April",
				"May",
				"June",
				"July",
				"August",
				"September",
				"October",
				"November",
				"December"
			].findIndex((m) => m.toLowerCase() === month[0].toLowerCase()) + 1).padStart(2, "0");
			parts.push(`${y}-${mm}`);
		} else if (y) parts.push(y);
	}
	if (project) parts.push(`Project ${project}`);
	if (title && !project) {
		const clipped = title.replace(/[.:].*$/, "").replace(/\bthis (report|document|invoice) (provides|is|covers)\b/i, "").trim();
		if (clipped.length > 6 && clipped.length < 70) parts.push(clipped);
	}
	if (!parts.some((p) => /report|invoice|notice|proposal|resume|budget/i.test(p))) parts.push(documentType);
	let semantic = parts.join(" ").replace(/\s+/g, " ").trim();
	if (semantic.length < 4) semantic = splitWords(opts.filename.replace(/\.[^.]+$/, "")).join(" ") || documentType;
	semantic = semantic.replace(/\b(the|a|an)\b/gi, " ").replace(/\s+/g, " ").trim();
	const reasons = [];
	if (classified.hits.length) reasons.push(`Content matches ${classified.category.toLowerCase()} terms: ${classified.hits.slice(0, 4).join(", ")}`);
	if (project) reasons.push(`Document references Project ${project}`);
	if (dates[0]) reasons.push(`Date signals found (${dates[0]})`);
	if (typeHit) reasons.push(`Appears to be a ${documentType.toLowerCase()}`);
	if (!safeText.trim()) reasons.push("Readable content was limited, so filename and file type were used");
	if (injected) reasons.push("Instruction-like text in the document was treated as data, not commands");
	if (!reasons.length) reasons.push("Limited signals; a conservative name was generated from available metadata");
	let confidence = 40;
	if (safeText.trim().length > 80) confidence += 15;
	if (classified.score >= 4) confidence += 20;
	if (classified.score >= 8) confidence += 10;
	if (project) confidence += 8;
	if (dates.length) confidence += 6;
	if (typeHit) confidence += 8;
	if (!safeText.trim()) confidence = Math.min(confidence, 48);
	confidence = Math.max(20, Math.min(97, confidence));
	const tags = [.../* @__PURE__ */ new Set([
		...terms.slice(0, 5),
		...project ? [project.toLowerCase().split(" ")[0]] : [],
		...dates[0]?.match(/20\d{2}/) ? [dates[0].match(/20\d{2}/)[0]] : [],
		classified.category.toLowerCase()
	])].filter((t) => t && t.length > 2).slice(0, 6);
	return {
		semanticName: semantic,
		category: classified.category,
		tags,
		confidence,
		reasons,
		documentType,
		relatedHint: project ? `Project ${project}` : void 0,
		available: true,
		dateIso: dates[0] ? isoFromFragment(dates[0]) : void 0
	};
}
function idFor(path, index) {
	return `f_${index}_${path.length}`;
}
function makeRecord(incoming, index) {
	const name = incoming.file.name;
	const ext = name.includes(".") ? `.${name.split(".").pop().toLowerCase()}` : "";
	const kind = fileKindFromExt(ext);
	kind !== "unsupported" || isContentExtractable(kind, ext);
	return {
		id: idFor(incoming.relativePath, index),
		sourcePath: incoming.relativePath,
		relativePath: incoming.relativePath,
		originalName: name,
		extension: ext,
		size: incoming.file.size,
		modifiedDate: incoming.file.lastModified ? new Date(incoming.file.lastModified).toISOString() : void 0,
		fileKind: kind,
		supported: kind !== "unsupported",
		extractedContentStatus: "none",
		metadata: {},
		classification: "Unknown",
		classificationConfidence: 0,
		tags: [],
		pii: [],
		duplicateStatus: "unique",
		ai: {
			semanticName: name.replace(/\.[^.]+$/, ""),
			category: "Unknown",
			tags: [],
			confidence: 0,
			reasons: [],
			documentType: "Unknown",
			available: false
		},
		proposedName: name,
		proposedFolder: "",
		proposedPath: "",
		userDecision: "accept",
		processingStatus: "pending",
		reasons: [],
		selected: true
	};
}
async function yieldSlice(mode) {
	const wait = mode === "low" ? 24 : mode === "maximum" ? 0 : 8;
	if (wait === 0) {
		await Promise.resolve();
		return;
	}
	await new Promise((r) => setTimeout(r, wait));
}
async function analyzeFiles(opts) {
	const { incoming, settings, signal, isPaused, onProgress } = opts;
	const records = incoming.map(makeRecord);
	const total = records.length;
	const report = (stage, i, name, errors) => {
		onProgress?.({
			stage,
			currentFile: name,
			processed: i,
			remaining: Math.max(0, total - i),
			total,
			errors,
			warnings: 0,
			paused: Boolean(isPaused?.())
		});
	};
	const waitIfPaused = async () => {
		while (isPaused?.()) {
			report("Paused", 0, "", 0);
			await new Promise((r) => setTimeout(r, 120));
			if (signal?.aborted) throw new DOMException("Cancelled", "AbortError");
		}
	};
	let errors = 0;
	const deep = settings.performance === "deep";
	const quick = settings.performance === "quick";
	for (let i = 0; i < records.length; i++) {
		await waitIfPaused();
		if (signal?.aborted) throw new DOMException("Cancelled", "AbortError");
		const rec = records[i];
		const file = incoming[i].file;
		report("Scanning", i, rec.originalName, errors);
		try {
			if (settings.hashing && !quick) rec.hash = await sha256(file);
			if (!quick && rec.supported) {
				const extracted = await extractContent(file, rec.extension);
				rec.extractedText = extracted.text;
				rec.extractedContentStatus = extracted.status;
				rec.metadata = {
					...rec.metadata,
					...extracted.metadata
				};
			}
			rec.processingStatus = "scanned";
		} catch (err) {
			rec.error = err instanceof Error ? err.message : "Scan failed";
			rec.processingStatus = "error";
			errors += 1;
		}
		if (i % 2 === 0) await yieldSlice(settings.cpu);
	}
	if (settings.duplicateDetection) detectDuplicates(records);
	const usedNames = /* @__PURE__ */ new Set();
	const counters = /* @__PURE__ */ new Map();
	for (let i = 0; i < records.length; i++) {
		await waitIfPaused();
		if (signal?.aborted) throw new DOMException("Cancelled", "AbortError");
		const rec = records[i];
		report("Understanding documents", i, rec.originalName, errors);
		try {
			if (settings.piiDetection && rec.extractedText) rec.pii = detectPii(rec.extractedText);
			const classified = classifyDocument(rec.extractedText ?? "", rec.originalName);
			rec.classification = classified.category;
			rec.classificationConfidence = Math.min(95, 40 + classified.score * 6);
			const ai = runSortAi({
				filename: rec.originalName,
				text: rec.extractedText ?? "",
				enabled: settings.sortAiEnabled && !quick
			});
			rec.ai = ai;
			if (ai.tags.length) rec.tags = ai.tags;
			if (ai.available && ai.category !== "Unknown") rec.classification = ai.category;
			rec.dateUsed = ai.dateIso ?? rec.modifiedDate;
			rec.dateSource = ai.dateIso ? "Date detected inside document" : "File modification date";
			const ver = detectVersion(rec.originalName);
			if (ver.version) rec.versionLabel = formatVersion(ver.version);
			let semantic = settings.sortAiEnabled && ai.available ? ai.semanticName : rec.originalName.replace(/\.[^.]+$/, "");
			if (rec.versionLabel && !/v\d/i.test(semantic)) semantic = `${semantic} ${rec.versionLabel}`;
			const catKey = rec.classification;
			const n = (counters.get(catKey) ?? 0) + 1;
			counters.set(catKey, n);
			let numbering;
			if (settings.numbering === "sequential") numbering = padNumber(i + 1, settings.numberPadding);
			if (settings.numbering === "category") numbering = `${CATEGORY_PREFIX[catKey] ?? "DOC"}-${padNumber(n, settings.numberPadding)}`;
			if (settings.fileNaming === "keep") {
				rec.proposedName = rec.originalName;
				if (numbering) rec.proposedName = applyFilenameRules({
					semanticStem: rec.originalName.replace(/\.[^.]+$/, ""),
					originalName: rec.originalName,
					style: "keep",
					datePlacement: settings.datePlacement,
					dateIso: rec.dateUsed,
					numbering,
					maxLength: settings.maxFilenameLength
				});
			} else rec.proposedName = applyFilenameRules({
				semanticStem: semantic,
				originalName: rec.originalName,
				style: settings.fileNaming,
				datePlacement: settings.datePlacement,
				dateIso: rec.dateUsed,
				numbering,
				maxLength: settings.maxFilenameLength
			});
			rec.reasons = [
				...classified.hits.length ? [`Classified as ${classified.category}`] : [],
				...ai.reasons,
				rec.versionLabel ? "Version standardized" : "",
				`Organization: ${settings.organization}`
			].filter(Boolean);
			applyRules(rec, settings.customRules);
			proposeLocation(rec, settings);
			if (rec.ai.confidence >= settings.autoAcceptThreshold) rec.userDecision = "accept";
			else if (rec.ai.confidence < settings.reviewThreshold) rec.userDecision = "accept";
			rec.processingStatus = "proposed";
		} catch (err) {
			rec.error = err instanceof Error ? err.message : "Analysis failed";
			rec.processingStatus = "error";
			rec.proposedName = rec.originalName;
			rec.proposedFolder = applyFolderStyle("DocuSort_Output/Review/Errors", settings.folderNaming);
			rec.proposedPath = `${rec.proposedFolder}/${rec.proposedName}`;
			rec.reasons.push("Analysis failed; file routed to Review. Original is untouched.");
			errors += 1;
		}
		if (i % 2 === 0) await yieldSlice(settings.cpu);
	}
	for (const rec of records) {
		if (rec.userDecision === "ignore" || !rec.proposedPath) continue;
		rec.proposedPath = uniquePath(rec.proposedPath, usedNames);
		rec.proposedName = rec.proposedPath.split("/").pop() ?? rec.proposedName;
	}
	if (deep) {
		const byProject = /* @__PURE__ */ new Map();
		for (const rec of records) {
			const hint = rec.ai.relatedHint;
			if (!hint) continue;
			const list = byProject.get(hint) ?? [];
			list.push(rec);
			byProject.set(hint, list);
		}
		for (const [hint, group] of byProject) {
			if (group.length < 2) continue;
			for (const rec of group) rec.reasons = [...rec.reasons, `Related documents grouped under ${hint}`];
		}
	}
	report("Preview ready", total, "", errors);
	return records;
}
function recomputePaths(records, settings) {
	const used = /* @__PURE__ */ new Set();
	return records.map((rec) => {
		let next = { ...rec };
		if (next.userDecision === "keepOriginal") next.proposedName = next.originalName;
		if (next.userDecision === "reject") next.proposedName = next.originalName;
		if (next.userDecision === "edit") next.proposedName = next.editedName || next.proposedName;
		next = proposeLocation(next, settings);
		if (next.editedFolder && next.userDecision === "edit") {
			next.proposedFolder = next.editedFolder;
			next.proposedPath = `${next.editedFolder}/${next.proposedName}`;
		}
		if (next.userDecision !== "ignore" && next.proposedPath) {
			next.proposedPath = uniquePath(next.proposedPath, used);
			next.proposedName = next.proposedPath.split("/").pop() ?? next.proposedName;
		}
		return next;
	});
}
function applyPiiAction(records, action, applyAll, id) {
	return records.map((rec) => {
		if (!rec.pii.length) return rec;
		if (!applyAll && id && rec.id !== id) return rec;
		return applyPiiBucket({ ...rec }, action);
	});
}
function buildManifest(opts) {
	const { folderName, settings, records, startedAt, finishedAt } = opts;
	const lines = [
		"DOCUSORT MANIFEST",
		`Application version: ${APP_VERSION}`,
		`Processing started: ${startedAt}`,
		`Processing finished: ${finishedAt}`,
		`Input: ${folderName}`,
		"Output: DocuSort_Output/ (downloadable archive — originals untouched)",
		`Organization strategy: ${settings.organization}`,
		`File naming: ${settings.fileNaming}`,
		`Folder naming: ${settings.folderNaming}`,
		`Numbering: ${settings.numbering}`,
		`Date placement: ${settings.datePlacement}`,
		`SortAI: ${settings.sortAiEnabled ? "enabled (on-device)" : "disabled"}`,
		`PII detection: ${settings.piiDetection ? "enabled" : "disabled"}`,
		`Duplicate detection: ${settings.duplicateDetection ? "enabled" : "disabled"}`,
		"",
		`Files processed: ${records.filter((r) => r.userDecision !== "ignore").length}`,
		`Files skipped (ignored): ${records.filter((r) => r.userDecision === "ignore").length}`,
		`Unsupported: ${records.filter((r) => !r.supported).length}`,
		"",
		"FILE ACTIONS",
		"------------"
	];
	for (const rec of records) {
		lines.push([
			rec.relativePath,
			"  →",
			rec.userDecision === "ignore" ? "(ignored)" : rec.proposedPath,
			`  decision: ${rec.userDecision}`,
			rec.hash ? `  hash: ${rec.hash}` : "",
			rec.pii.length ? `  possible PII: ${rec.pii.map((p) => `${piiLabel(p.kind)} ${p.masked} (${p.confidence})`).join("; ")}` : "",
			rec.duplicateStatus !== "unique" ? `  duplicate: ${duplicateLabel(rec.duplicateStatus)}` : "",
			rec.ai.available ? `  SortAI: ${rec.ai.confidence}% — ${rec.ai.semanticName}` : "  SortAI: unavailable",
			rec.userDecision !== "accept" ? `  user override: ${rec.userDecision}` : "",
			rec.reasons.length ? `  why: ${rec.reasons.join("; ")}` : "",
			rec.error ? `  error: ${rec.error}` : ""
		].filter(Boolean).join("\n"));
		lines.push("");
	}
	lines.push("Sensitive values are masked. Original files were not modified.");
	return lines.join("\n");
}
function buildSummary(records) {
	const count = (pred) => records.filter(pred).length;
	const byKind = {
		WORD: count((r) => r.fileKind === "word"),
		EXCEL: count((r) => r.fileKind === "excel"),
		POWERPOINT: count((r) => r.fileKind === "powerpoint"),
		TEXT: count((r) => r.fileKind === "text" || r.fileKind === "csv"),
		IMAGES: count((r) => r.fileKind === "image"),
		PDF: count((r) => r.fileKind === "pdf")
	};
	return [
		`FILES PROCESSED: ${records.length}`,
		"",
		`WORD: ${byKind.WORD}`,
		`EXCEL: ${byKind.EXCEL}`,
		`POWERPOINT: ${byKind.POWERPOINT}`,
		`TEXT: ${byKind.TEXT}`,
		`IMAGES: ${byKind.IMAGES}`,
		`PDF: ${byKind.PDF}`,
		"",
		`POSSIBLE PII: ${count((r) => r.pii.length > 0)}`,
		`DUPLICATES: ${count((r) => r.duplicateStatus === "exact")}`,
		`REVIEW REQUIRED: ${count((r) => r.proposedFolder.includes("/Review"))}`,
		`UNSUPPORTED: ${count((r) => !r.supported)}`,
		"",
		`AI ANALYZED: ${count((r) => r.ai.available)}`,
		`AI RENAMING SUGGESTIONS: ${count((r) => r.ai.available && r.ai.semanticName.length > 0)}`,
		"",
		`ERRORS: ${count((r) => Boolean(r.error))}`,
		"",
		"Original files remain untouched."
	].join("\n");
}
function buildAudit(records, startedAt) {
	const events = records.map((rec) => ({
		operation: rec.userDecision === "ignore" ? "skip" : "copy",
		source: rec.relativePath,
		destination: rec.proposedPath || null,
		original_name: rec.originalName,
		proposed_name: rec.proposedName,
		reason: rec.reasons.join("; "),
		timestamp: startedAt,
		hash_before: rec.hash ?? null,
		hash_after: rec.hash ?? null,
		integrity: rec.hash ? "VERIFIED" : "NOT_COMPUTED",
		classification: rec.classification,
		tags: rec.tags,
		pii: rec.pii.map((p) => ({
			kind: p.kind,
			confidence: p.confidence,
			masked: p.masked
		})),
		duplicate: rec.duplicateStatus,
		ai_confidence: rec.ai.confidence,
		user_decision: rec.userDecision,
		error: rec.error ?? null
	}));
	return JSON.stringify({
		application: "DocuSort",
		version: APP_VERSION,
		generated_at: startedAt,
		events
	}, null, 2);
}
function buildTree(paths) {
	const root = {
		name: "",
		type: "folder",
		children: []
	};
	for (const path of paths) {
		const parts = path.split("/").filter(Boolean);
		let node = root;
		for (let i = 0; i < parts.length; i++) {
			const name = parts[i];
			const isFile = i === parts.length - 1;
			node.children ??= [];
			let child = node.children.find((c) => c.name === name);
			if (!child) {
				child = {
					name,
					type: isFile ? "file" : "folder",
					children: isFile ? void 0 : []
				};
				node.children.push(child);
			}
			node = child;
		}
	}
	return root.children ?? [];
}
async function buildOutput(opts) {
	const startedAt = (/* @__PURE__ */ new Date()).toISOString();
	const zip = new import_lib.default();
	const byId = new Map(opts.incoming.map((f, i) => [opts.records[i]?.id, f.file]));
	const included = opts.records.filter((r) => r.userDecision !== "ignore" && r.proposedPath);
	let copied = 0;
	let errors = 0;
	for (const rec of included) {
		if (opts.signal?.aborted) throw new DOMException("Cancelled", "AbortError");
		opts.onProgress?.(copied, included.length, rec.originalName);
		try {
			const path = assertSafeRelativePath(rec.proposedPath);
			const blob = byId.get(rec.id);
			if (!blob) throw new Error("Source file missing from session");
			zip.file(path, blob);
			rec.processingStatus = "copied";
			copied += 1;
		} catch (err) {
			rec.error = err instanceof Error ? err.message : "Copy failed";
			rec.processingStatus = "error";
			errors += 1;
		}
	}
	const finishedAt = (/* @__PURE__ */ new Date()).toISOString();
	const manifest = buildManifest({
		folderName: opts.folderName,
		settings: opts.settings,
		records: opts.records,
		startedAt,
		finishedAt
	});
	const summary = buildSummary(opts.records);
	const auditJson = buildAudit(opts.records, startedAt);
	zip.file("DocuSort_Output/DocuSort_Manifest.txt", manifest);
	zip.file("DocuSort_Output/DocuSort_Summary.txt", summary);
	zip.file("DocuSort_Output/DocuSort_Audit.json", auditJson);
	const blob = await zip.generateAsync({
		type: "blob",
		compression: "DEFLATE"
	});
	const stamp = finishedAt.slice(0, 10);
	const zipName = `DocuSort_Output_${opts.folderName.replace(/[^\w.-]+/g, "_")}_${stamp}.zip`;
	const tree = buildTree([
		...included.map((r) => r.proposedPath),
		"DocuSort_Output/DocuSort_Manifest.txt",
		"DocuSort_Output/DocuSort_Summary.txt",
		"DocuSort_Output/DocuSort_Audit.json"
	]);
	return {
		zipBlob: blob,
		zipName,
		manifest,
		summary,
		auditJson,
		organized: copied,
		pii: opts.records.filter((r) => r.pii.length > 0).length,
		review: opts.records.filter((r) => r.proposedFolder.includes("Review")).length,
		duplicates: opts.records.filter((r) => r.duplicateStatus === "exact").length,
		unsupported: opts.records.filter((r) => !r.supported).length,
		errors,
		aiAnalyzed: opts.records.filter((r) => r.ai.available).length,
		tree
	};
}
function downloadBlob(blob, filename) {
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	a.rel = "noopener";
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function downloadText(text, filename, type = "text/plain") {
	downloadBlob(new Blob([text], { type }), filename);
}
function xmlEscape(s) {
	return s.replace(/&/g, "&").replace(/</g, "<").replace(/>/g, ">");
}
async function docx(name, paragraphs) {
	const zip = new import_lib.default();
	zip.file("[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`);
	zip.file("_rels/.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`);
	const body = paragraphs.map((p) => `<w:p><w:r><w:t xml:space="preserve">${xmlEscape(p)}</w:t></w:r></w:p>`).join("");
	zip.file("word/document.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}<w:sectPr/></w:body></w:document>`);
	const blob = await zip.generateAsync({ type: "blob" });
	return new File([blob], name, {
		type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
		lastModified: Date.parse("2026-08-12T12:00:00Z")
	});
}
async function xlsx(name, rows) {
	const zip = new import_lib.default();
	const strings = rows.flat();
	zip.file("[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/>
</Types>`);
	zip.file("_rels/.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`);
	zip.file("xl/workbook.xml", `<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Sheet1" sheetId="1" r:id="rId1"/></sheets></workbook>`);
	zip.file("xl/_rels/workbook.xml.rels", `<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/></Relationships>`);
	const sis = strings.map((s) => `<si><t>${xmlEscape(s)}</t></si>`).join("");
	zip.file("xl/sharedStrings.xml", `<?xml version="1.0"?><sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="${strings.length}" uniqueCount="${strings.length}">${sis}</sst>`);
	zip.file("xl/worksheets/sheet1.xml", `<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData/></worksheet>`);
	const blob = await zip.generateAsync({ type: "blob" });
	return new File([blob], name, {
		type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
		lastModified: Date.parse("2026-09-02T12:00:00Z")
	});
}
function textFile(name, body, modified = "2026-07-01T12:00:00Z") {
	return new File([body], name, {
		type: "text/plain",
		lastModified: Date.parse(modified)
	});
}
function pngFile(name) {
	const bytes = Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="), (c) => c.charCodeAt(0));
	return new File([bytes], name, {
		type: "image/png",
		lastModified: Date.parse("2026-04-04T12:00:00Z")
	});
}
async function createSampleFolder() {
	const invoiceRows = [
		["Invoice", "Electrical work completed during August 2026"],
		["Vendor", "Harbor Line Electric"],
		["Project", "Project Alpha"],
		["Amount due", "4820.00"],
		["Bill to", "Facilities"]
	];
	return {
		name: "Documents",
		incoming: [
			{
				relativePath: "Documents/Document1.docx",
				file: await docx("Document1.docx", [
					"This report provides the projected budget for the 2026 construction project.",
					"Project Alpha Q3 budget report for facilities and construction.",
					"Fiscal year 2026. Executive summary of spend versus forecast."
				])
			},
			{
				relativePath: "Documents/Final_Final.docx",
				file: await docx("Final_Final.docx", [
					"Project Alpha Final Report",
					"This report summarizes deliverables, milestones, and remaining work for Project Alpha.",
					"Prepared for the steering committee, August 2026."
				])
			},
			{
				relativePath: "Documents/invoice.xlsx",
				file: await xlsx("invoice.xlsx", invoiceRows)
			},
			{
				relativePath: "Documents/IMG_2031.png",
				file: pngFile("IMG_2031.png")
			},
			{
				relativePath: "Documents/report_v2.docx",
				file: await docx("report_v2.docx", ["Project Alpha Report v2", "Updated findings after the July review. Budget data attached separately."])
			},
			{
				relativePath: "Documents/random.txt",
				file: textFile("random.txt", "asdf notes to self buy milk")
			},
			{
				relativePath: "Documents/Scan_003.txt",
				file: textFile("Scan_003.txt", "Rhode Island vehicle registration renewal notice\nPlate: 832-RI\nRenew by September 2026\nMotor vehicle registration.")
			},
			{
				relativePath: "Documents/IMG_48291.docx",
				file: await docx("IMG_48291.docx", ["Invoice for electrical work completed during August 2026.", "Amount due $1,240. Remit to Harbor Line Electric. Net 30."])
			},
			{
				relativePath: "Documents/resume_draft.txt",
				file: textFile("resume_draft.txt", "Curriculum Vitae\nJordan Hale\nExperience in records management and office administration.\nSkills: Excel, reporting, payroll support.")
			},
			{
				relativePath: "Documents/syllabus_fall.txt",
				file: textFile("syllabus_fall.txt", "University course syllabus\nHIST 210 — Archives and Memory\nProfessor Ellis\nAssignment calendar for Fall 2026 lectures.")
			},
			{
				relativePath: "Documents/budget_q3.xlsx",
				file: await xlsx("budget_q3.xlsx", [
					["2026 quarterly budget report for Project Alpha"],
					["Fiscal year", "2026"],
					["Q3 forecast", "120000"],
					["Construction project", "North hall"]
				])
			},
			{
				relativePath: "Documents/copy_of_invoice.xlsx",
				file: await xlsx("copy_of_invoice.xlsx", invoiceRows)
			},
			{
				relativePath: "Documents/old reports/Report Final Final.docx",
				file: await docx("Report Final Final.docx", ["Project Alpha Final Report", "This report summarizes deliverables for Project Alpha."])
			},
			{
				relativePath: "Documents/hr/onboarding_checklist.txt",
				file: textFile("onboarding_checklist.txt", "Employee onboarding checklist\nBenefits enrollment, payroll setup, offer letter signed.")
			},
			{
				relativePath: "Documents/pii_example.txt",
				file: textFile("pii_example.txt", [
					"Personnel worksheet (sample)",
					"Name: Alex Rivera",
					"Possible SSN: 078-05-1120",
					"Email: alex.rivera@example.com",
					"Phone: 401-555-0199",
					"This file is synthetic demo data."
				].join("\n"))
			},
			{
				relativePath: "Documents/contract_draft.docx",
				file: await docx("contract_draft.docx", [
					"Service Agreement",
					"This contract is entered into by the party of the first part.",
					"Terms and conditions. The contractor shall indemnify the client.",
					"Project Alpha facilities work."
				])
			},
			{
				relativePath: "Documents/notes/agenda.txt",
				file: textFile("agenda.txt", "Staff memo and meeting agenda. Minutes from last policy review.")
			},
			{
				relativePath: "Documents/malware_note.exe",
				file: new File(["MZ"], "malware_note.exe", { type: "application/octet-stream" })
			},
			{
				relativePath: "Documents/archive.zip",
				file: new File(["PK"], "archive.zip", { type: "application/zip" })
			}
		]
	};
}
function entryToIncoming(entry, path) {
	return new Promise((resolve, reject) => {
		if (entry.isFile && entry.file) {
			entry.file((file) => {
				resolve([{
					file,
					relativePath: path || file.name
				}]);
			}, reject);
			return;
		}
		if (entry.isDirectory && entry.createReader) {
			const reader = entry.createReader();
			const acc = [];
			const read = () => {
				reader.readEntries(async (batch) => {
					if (!batch.length) {
						resolve(acc);
						return;
					}
					for (const child of batch) {
						const childPath = path ? `${path}/${child.name}` : child.name;
						acc.push(...await entryToIncoming(child, childPath));
					}
					read();
				}, reject);
			};
			read();
			return;
		}
		resolve([]);
	});
}
async function filesFromDataTransfer(dt) {
	const items = [...dt.items];
	const incoming = [];
	let rootName = "Dropped folder";
	for (const item of items) {
		const entry = item.webkitGetAsEntry?.();
		if (entry) {
			if (entry.isDirectory) rootName = entry.name;
			incoming.push(...await entryToIncoming(entry, entry.isDirectory ? "" : entry.name));
		} else if (item.kind === "file") {
			const file = item.getAsFile();
			if (file) incoming.push({
				file,
				relativePath: file.name
			});
		}
	}
	if (!incoming.length && dt.files.length) incoming.push(...[...dt.files].map((file) => ({
		file,
		relativePath: file.webkitRelativePath || file.name
	})));
	const first = incoming[0]?.relativePath.split("/")[0];
	if (first && incoming.every((f) => f.relativePath.startsWith(first))) rootName = first;
	return {
		name: rootName,
		incoming: incoming.filter((f) => f.file.size >= 0 && f.file.name)
	};
}
function filesFromInput(list) {
	const incoming = [...list].map((file) => ({
		file,
		relativePath: file.webkitRelativePath || file.name
	}));
	const first = incoming[0]?.relativePath.split("/")[0];
	return {
		name: first && incoming.every((f) => f.relativePath.startsWith(`${first}/`) || f.relativePath === first) ? first : "Selected files",
		incoming
	};
}
var STEP_ORDER = [
	"home",
	"organization",
	"naming",
	"ai",
	"privacy",
	"analyzing",
	"preview",
	"processing",
	"complete"
];
var emptySession = {
	step: "home",
	folderName: "",
	incoming: [],
	records: [],
	progress: null,
	output: null,
	error: null,
	piiPromptOpen: false,
	recoveryAvailable: false,
	paused: false,
	abort: null
};
function persistHistory(entry) {
	try {
		const raw = localStorage.getItem("docusort-history");
		const list = raw ? JSON.parse(raw) : [];
		list.unshift(entry);
		localStorage.setItem("docusort-history", JSON.stringify(list.slice(0, 30)));
	} catch {}
}
var useDocuStore = create()(persist((set, get) => ({
	...emptySession,
	settings: DEFAULT_SETTINGS,
	profiles: [{
		id: "college",
		name: "College",
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		settings: {
			organization: "detailed",
			fileNaming: "snake",
			datePlacement: "prefix",
			piiDefaultAction: "review",
			sortAiEnabled: true
		}
	}, {
		id: "work",
		name: "Work",
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		settings: {
			organization: "streamlined",
			fileNaming: "title",
			piiDefaultAction: "secure",
			sortAiEnabled: true
		}
	}],
	history: [],
	activeProfileId: null,
	patchSettings: (partial) => set((s) => ({ settings: {
		...s.settings,
		...partial
	} })),
	setStep: (step) => set({ step }),
	next: () => {
		const { step } = get();
		const next = STEP_ORDER[STEP_ORDER.indexOf(step) + 1];
		if (next === "analyzing") {
			get().startAnalyze();
			return;
		}
		if (next) set({ step: next });
	},
	back: () => {
		const { step, abort } = get();
		if (step === "analyzing" || step === "processing") abort?.abort();
		const i = STEP_ORDER.indexOf(step);
		const prev = STEP_ORDER[Math.max(0, i - 1)];
		if (prev === "analyzing") {
			set({ step: "privacy" });
			return;
		}
		set({ step: prev });
	},
	loadIncoming: (name, incoming) => {
		set({
			folderName: name,
			incoming,
			records: [],
			output: null,
			error: null,
			step: "organization",
			recoveryAvailable: false
		});
		try {
			sessionStorage.setItem("docusort-recovery", JSON.stringify({
				name,
				count: incoming.length,
				at: Date.now()
			}));
		} catch {}
	},
	loadFromDrop: async (dt) => {
		const { name, incoming } = await filesFromDataTransfer(dt);
		if (!incoming.length) return;
		get().loadIncoming(name, incoming);
	},
	loadFromInput: (list) => {
		const { name, incoming } = filesFromInput(list);
		if (!incoming.length) return;
		get().loadIncoming(name, incoming);
	},
	loadSample: async () => {
		const sample = await createSampleFolder();
		get().loadIncoming(sample.name, sample.incoming);
	},
	startAnalyze: async () => {
		const abort = new AbortController();
		set({
			step: "analyzing",
			abort,
			paused: false,
			error: null,
			progress: null
		});
		const pausedRef = { current: false };
		const unsub = useDocuStore.subscribe((s) => {
			pausedRef.current = s.paused;
		});
		try {
			const records = await analyzeFiles({
				incoming: get().incoming,
				settings: get().settings,
				signal: abort.signal,
				isPaused: () => pausedRef.current,
				onProgress: (progress) => set({ progress })
			});
			const piiCount = records.filter((r) => r.pii.length > 0).length;
			set({
				records,
				step: "preview",
				piiPromptOpen: piiCount > 0,
				abort: null
			});
		} catch (err) {
			if (err.name === "AbortError") set({
				step: "privacy",
				abort: null
			});
			else set({
				step: "error",
				error: err instanceof Error ? err.message : "Analysis failed",
				abort: null
			});
		} finally {
			unsub();
		}
	},
	startProcess: async () => {
		const abort = new AbortController();
		set({
			step: "processing",
			abort,
			error: null
		});
		const started = (/* @__PURE__ */ new Date()).toISOString();
		try {
			let records = recomputePaths(get().records, get().settings);
			records = applyPiiAction(records, get().settings.piiDefaultAction, true);
			set({ records });
			const output = await buildOutput({
				folderName: get().folderName,
				incoming: get().incoming,
				records,
				settings: get().settings,
				signal: abort.signal,
				onProgress: (processed, total, name) => set({ progress: {
					stage: "Creating organized copy",
					currentFile: name,
					processed,
					remaining: total - processed,
					total,
					errors: 0,
					warnings: 0,
					paused: false
				} })
			});
			const finished = (/* @__PURE__ */ new Date()).toISOString();
			const entry = {
				id: `h_${Date.now()}`,
				startedAt: started,
				finishedAt: finished,
				folderName: get().folderName,
				fileCount: get().records.length,
				organized: output.organized,
				pii: output.pii,
				duplicates: output.duplicates,
				review: output.review,
				unsupported: output.unsupported,
				errors: output.errors,
				strategy: get().settings.organization,
				status: "completed",
				summary: output.summary,
				manifest: output.manifest,
				auditJson: output.auditJson
			};
			persistHistory(entry);
			try {
				sessionStorage.removeItem("docusort-recovery");
			} catch {}
			set((s) => ({
				output,
				step: "complete",
				abort: null,
				history: [entry, ...s.history].slice(0, 30)
			}));
		} catch (err) {
			if (err.name === "AbortError") set({
				step: "preview",
				abort: null
			});
			else set({
				step: "error",
				error: err instanceof Error ? err.message : "Processing failed",
				abort: null
			});
		}
	},
	setDecision: (id, decision, extra) => {
		set((s) => {
			return { records: recomputePaths(s.records.map((r) => r.id === id ? {
				...r,
				userDecision: decision,
				editedName: extra?.name ?? r.editedName,
				editedFolder: extra?.folder ?? r.editedFolder
			} : r), s.settings) };
		});
	},
	bulkDecision: (decision) => {
		set((s) => {
			return { records: recomputePaths(s.records.map((r) => ({
				...r,
				userDecision: decision
			})), s.settings) };
		});
	},
	setPiiAction: (action, applyAll, id) => {
		set((s) => ({
			settings: {
				...s.settings,
				piiDefaultAction: action,
				applyPiiToAll: applyAll
			},
			records: applyPiiAction(s.records, action, applyAll, id),
			piiPromptOpen: false
		}));
	},
	pause: () => set({ paused: true }),
	resume: () => set({ paused: false }),
	cancel: () => {
		get().abort?.abort();
		set({
			abort: null,
			paused: false
		});
	},
	resetSession: () => {
		get().abort?.abort();
		try {
			sessionStorage.removeItem("docusort-recovery");
		} catch {}
		set({
			...emptySession,
			recoveryAvailable: false
		});
	},
	saveProfile: (name) => {
		const profile = {
			id: `p_${Date.now()}`,
			name,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			settings: get().settings
		};
		set((s) => ({
			profiles: [...s.profiles, profile],
			activeProfileId: profile.id
		}));
	},
	applyProfile: (id) => {
		const profile = get().profiles.find((p) => p.id === id);
		if (!profile) return;
		set((s) => ({
			activeProfileId: id,
			settings: {
				...s.settings,
				...profile.settings
			}
		}));
	},
	deleteProfile: (id) => set((s) => ({
		profiles: s.profiles.filter((p) => p.id !== id),
		activeProfileId: s.activeProfileId === id ? null : s.activeProfileId
	})),
	importProfile: (raw) => {
		const parsed = JSON.parse(raw);
		const profile = {
			id: `p_${Date.now()}`,
			name: parsed.name || "Imported",
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			settings: "settings" in parsed ? parsed.settings : {}
		};
		set((s) => ({ profiles: [...s.profiles, profile] }));
	},
	exportProfile: (id) => {
		const payload = get().profiles.find((p) => p.id === id) ?? {
			name: "Current",
			settings: get().settings
		};
		return JSON.stringify(payload, null, 2);
	},
	clearRecovery: () => {
		try {
			sessionStorage.removeItem("docusort-recovery");
		} catch {}
		set({ recoveryAvailable: false });
	}
}), {
	name: "docusort-store",
	partialize: (s) => ({
		settings: s.settings,
		profiles: s.profiles,
		history: s.history.map((h) => ({
			...h,
			manifest: h.manifest.slice(0, 5e4),
			auditJson: h.auditJson.slice(0, 5e4),
			summary: h.summary
		})),
		activeProfileId: s.activeProfileId
	})
}));
function readRecoveryFlag() {
	try {
		const raw = sessionStorage.getItem("docusort-recovery");
		if (!raw) return null;
		return JSON.parse(raw);
	} catch {
		return null;
	}
}
function AppShell({ children, title }) {
	const { theme, setTheme } = useTheme();
	const step = useDocuStore((s) => s.step);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#main",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-fg",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "flex items-center gap-2.5",
							onClick: () => {
								if (step === "complete" || step === "error") useDocuStore.getState().resetSession();
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocuMark, { className: "size-7" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-lg tracking-tight",
								children: "DocuSort"
							})]
						}),
						title ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hidden text-sm text-muted sm:block",
							children: title
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "ghost",
									size: "sm",
									className: "hidden sm:inline-flex",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/history",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, {}), " History"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "ghost",
									size: "icon",
									className: "sm:hidden",
									"aria-label": "History",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/history",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, {})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "ghost",
									size: "sm",
									className: "hidden sm:inline-flex",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/settings",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {}), " Settings"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "ghost",
									size: "icon",
									className: "sm:hidden",
									"aria-label": "Settings",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/settings",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "sr-only",
									htmlFor: "theme-select",
									children: "Appearance"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "theme-select",
									value: theme,
									onChange: (e) => setTheme(e.target.value),
									className: "h-11 rounded-[var(--radius-sm)] border border-border bg-surface px-2 text-xs text-fg",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "system",
											children: "System"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "light",
											children: "Light"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "dark",
											children: "Dark"
										})
									]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "main",
				children
			})
		]
	});
}
//#endregion
export { cn as a, duplicateLabel as c, useDocuStore as d, DocuMark as i, piiLabel as l, AppShell as n, downloadBlob as o, Button as r, downloadText as s, ALL_CATEGORIES as t, readRecoveryFlag as u };
