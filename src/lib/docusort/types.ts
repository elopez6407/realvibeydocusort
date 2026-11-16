export const APP_VERSION = "1.4.1";

export type ThemeMode = "system" | "light" | "dark" | "high-contrast";
export type UiScale = "90" | "100" | "110" | "125";

export type OrganizationStrategy =
  | "streamlined"
  | "detailed"
  | "fileType"
  | "date"
  | "aiRecommended";

export type DateLayout = "yearMonth" | "yearQuarter";

export type NamingStyle =
  | "keep"
  | "title"
  | "upper"
  | "lower"
  | "snake"
  | "kebab";

export type DatePlacement = "none" | "prefix" | "suffix" | "monthYear";

export type DateSource =
  | "content"
  | "modified"
  | "created"
  | "metadata"
  | "ai";

export type NumberingMode = "disabled" | "sequential" | "category";
export type NumberPadding = 2 | 3 | 4 | 5;

export type PerformanceMode = "quick" | "standard" | "deep";
export type CpuMode = "low" | "balanced" | "maximum";
export type MemoryMode = "conservative" | "balanced" | "maximum";

export type PiiAction = "secure" | "normal" | "review";
export type UserDecision = "accept" | "edit" | "reject" | "keepOriginal" | "ignore";

export type DuplicateStatus =
  | "unique"
  | "exact"
  | "sameNameDifferentContent"
  | "similarFilename"
  | "possibleVersion";

export type PiiKind =
  | "ssn"
  | "creditCard"
  | "taxId"
  | "passport"
  | "driverLicense"
  | "bankAccount"
  | "email"
  | "phone"
  | "address";

export type PiiConfidence = "HIGH" | "MEDIUM" | "LOW";

export type FileKind =
  | "word"
  | "excel"
  | "powerpoint"
  | "text"
  | "csv"
  | "image"
  | "pdf"
  | "unsupported";

export type ProcessingStatus =
  | "pending"
  | "scanned"
  | "analyzed"
  | "proposed"
  | "copied"
  | "skipped"
  | "error";

export interface PiiDetection {
  kind: PiiKind;
  confidence: PiiConfidence;
  masked: string;
  count: number;
}

export interface DocumentEntity {
  kind: "invoiceNumber" | "amount" | "organization" | "project";
  value: string;
  confidence: "high";
}

export interface AiRecommendation {
  semanticName: string;
  category: string;
  tags: string[];
  confidence: number;
  reasons: string[];
  documentType: string;
  relatedHint?: string;
  engine?: "ollama" | "rules" | "disabled";
  available: boolean;
}

export interface FileRecord {
  id: string;
  sourcePath: string;
  relativePath: string;
  originalName: string;
  extension: string;
  size: number;
  createdDate?: string;
  modifiedDate?: string;
  fileKind: FileKind;
  supported: boolean;
  hash?: string;
  extractedText?: string;
  extractedContentStatus: "none" | "partial" | "ok" | "unsupported" | "failed";
  metadata: Record<string, string>;
  classification: string;
  classificationConfidence: number;
  tags: string[];
  entities?: DocumentEntity[];
  pii: PiiDetection[];
  duplicateStatus: DuplicateStatus;
  duplicateOf?: string;
  versionLabel?: string;
  ai: AiRecommendation;
  proposedName: string;
  proposedFolder: string;
  proposedPath: string;
  userDecision: UserDecision;
  editedName?: string;
  editedFolder?: string;
  processingStatus: ProcessingStatus;
  error?: string;
  reasons: string[];
  dateUsed?: string;
  dateSource?: string;
  selected: boolean;
}

export interface CustomRule {
  id: string;
  enabled: boolean;
  name: string;
  filenameContains?: string;
  extension?: string;
  piiHigh?: boolean;
  duplicateExact?: boolean;
  category: string;
}

export interface AppSettings {
  theme: ThemeMode;
  scale: UiScale;
  reducedMotion: boolean;
  organization: OrganizationStrategy;
  dateLayout: DateLayout;
  folderNaming: NamingStyle;
  fileNaming: NamingStyle;
  datePlacement: DatePlacement;
  dateSource: DateSource;
  numbering: NumberingMode;
  numberPadding: NumberPadding;
  maxFilenameLength: number;
  sortAiEnabled: boolean;
  localLlmEnabled: boolean;
  localLlmModel: string;
  autoCloseOllama: boolean;
  leaveOllamaRunning: boolean;
  piiDetection: boolean;
  duplicateDetection: boolean;
  hashing: boolean;
  previewEnabled: boolean;
  piiDefaultAction: PiiAction;
  applyPiiToAll: boolean;
  performance: PerformanceMode;
  cpu: CpuMode;
  threads: number;
  memory: MemoryMode;
  customCategories: string[];
  customRules: CustomRule[];
  developerMode: boolean;
}

export interface Profile {
  id: string;
  name: string;
  settings: Partial<AppSettings>;
  createdAt: string;
}

export interface HistoryEntry {
  id: string;
  startedAt: string;
  finishedAt: string;
  folderName: string;
  fileCount: number;
  organized: number;
  pii: number;
  duplicates: number;
  review: number;
  unsupported: number;
  files?: TaggedDocumentRecord[];
  errors: number;
  strategy: OrganizationStrategy;
  status: "completed" | "interrupted" | "failed";
  summary: string;
  manifest: string;
  auditJson: string;
}

export interface TaggedDocumentRecord {
  id: string;
  historyId: string;
  folderName: string;
  taggedAt: string;
  originalName: string;
  proposedName: string;
  proposedFolder: string;
  proposedPath: string;
  extension: string;
  size: number;
  fileKind: FileKind;
  classification: string;
  tags: string[];
  entities?: DocumentEntity[];
  dateUsed?: string;
  extractedTextSnippet?: string;
  ai?: {
    semanticName?: string;
    documentType?: string;
    category?: string;
    tags?: string[];
  };
}

export interface ScanProgress {
  stage: string;
  currentFile: string;
  processed: number;
  remaining: number;
  total: number;
  errors: number;
  warnings: number;
  paused: boolean;
  analyzed: number;
  skipped: number;
  partiallyProcessed: number;
  elapsedMs: number;
  estimatedRemainingMs: number | null;
  speed: number | null;
  startedAt: number;
}

export interface OutputBundle {
  zipBlob: Blob;
  zipName: string;
  manifest: string;
  summary: string;
  auditJson: string;
  organized: number;
  pii: number;
  review: number;
  duplicates: number;
  unsupported: number;
  errors: number;
  aiAnalyzed: number;
  tree: OutputNode[];
}

export interface OutputNode {
  name: string;
  type: "file" | "folder";
  children?: OutputNode[];
}

export const DEFAULT_SETTINGS: AppSettings = {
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
  localLlmEnabled: true,
  localLlmModel: "qwen2.5:3b",
  autoCloseOllama: true,
  leaveOllamaRunning: false,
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
  developerMode: false,
};
