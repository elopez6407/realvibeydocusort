import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  DEFAULT_SETTINGS,
  type AppSettings,
  type FileRecord,
  type HistoryEntry,
  type OrganizationStrategy,
  type OutputBundle,
  type PiiAction,
  type Profile,
  type ScanProgress,
  type TaggedDocumentRecord,
  type UserDecision,
} from "./types.ts";
import { analyzeFiles, applyPiiAction, recomputePaths, type IncomingFile } from "./pipeline.ts";
import { buildOutput } from "./output.ts";
import { createSampleFolder } from "./demo.ts";
import { filesFromDataTransfer, filesFromInput } from "./scan-folder.ts";
import { summarizeAnalysisProgress } from "./progress.ts";
import { beginOllamaAnalysis, finishOllamaAnalysis, type OllamaSession } from "./local-llm.ts";

export type WizardStep =
  | "home"
  | "organization"
  | "naming"
  | "ai"
  | "privacy"
  | "analyzing"
  | "preview"
  | "processing"
  | "complete"
  | "error";

const STEP_ORDER: WizardStep[] = [
  "home",
  "organization",
  "naming",
  "ai",
  "privacy",
  "analyzing",
  "preview",
  "processing",
  "complete",
];

interface SessionState {
  step: WizardStep;
  folderName: string;
  incoming: IncomingFile[];
  records: FileRecord[];
  progress: ScanProgress | null;
  output: OutputBundle | null;
  error: string | null;
  piiPromptOpen: boolean;
  recoveryAvailable: boolean;
  paused: boolean;
  abort: AbortController | null;
  finishRequested: boolean;
  analysisSummary: {
    analyzed: number;
    partial: number;
    skipped: number;
    errors: number;
    unprocessed: number;
    total: number;
  } | null;
  ollamaSession: OllamaSession | null;
  resourceMessage: string | null;
}

interface AppStore extends SessionState {
  settings: AppSettings;
  profiles: Profile[];
  history: HistoryEntry[];
  taggedDocuments: TaggedDocumentRecord[];
  activeProfileId: string | null;
  patchSettings: (partial: Partial<AppSettings>) => void;
  setStep: (step: WizardStep) => void;
  next: () => void;
  back: () => void;
  loadIncoming: (name: string, incoming: IncomingFile[]) => void;
  loadFromDrop: (dt: DataTransfer) => Promise<void>;
  loadFromInput: (list: FileList | File[]) => void;
  loadSample: () => Promise<void>;
  startAnalyze: () => Promise<void>;
  analyzeRemaining: () => Promise<void>;
  startProcess: () => Promise<void>;
  setDecision: (id: string, decision: UserDecision, extra?: { name?: string; folder?: string }) => void;
  bulkDecision: (decision: UserDecision) => void;
  setPiiAction: (action: PiiAction, applyAll: boolean, id?: string) => void;
  pause: () => void;
  resume: () => void;
  cancel: () => void;
  finishAnalysis: () => void;
  resetSession: () => void;
  saveProfile: (name: string) => void;
  applyProfile: (id: string) => void;
  deleteProfile: (id: string) => void;
  importProfile: (raw: string) => void;
  exportProfile: (id: string) => string;
  addDocumentTag: (docId: string, tag: string) => void;
  removeDocumentTag: (docId: string, tag: string) => void;
  deleteTaggedDocument: (docId: string) => void;
  clearRecovery: () => void;
}

const emptySession: SessionState = {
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
  abort: null,
  finishRequested: false,
  analysisSummary: null,
  ollamaSession: null,
  resourceMessage: null,
};

function persistHistory(entry: HistoryEntry) {
  try {
    const raw = localStorage.getItem("docusort-history");
    const list: HistoryEntry[] = raw ? JSON.parse(raw) : [];
    list.unshift(entry);
    localStorage.setItem("docusort-history", JSON.stringify(list.slice(0, 30)));
  } catch {
    /* ignore quota */
  }
}

function toTaggedDocumentRecords(
  records: FileRecord[],
  historyId: string,
  folderName: string,
  taggedAt: string,
): TaggedDocumentRecord[] {
  return records
    .filter((r) => r.userDecision !== "reject" && r.userDecision !== "ignore")
    .map((r) => {
      // Merge rule tags and AI tags into a single deduplicated list
      const mergedTags = Array.from(
        new Set(
          [...(r.tags ?? []), ...(r.ai?.tags ?? []), r.classification, r.ai?.category]
            .map((t) => t?.trim())
            .filter((t): t is string => Boolean(t)),
        ),
      );

      return {
        id: `${historyId}_${r.id}`,
        historyId,
        folderName,
        taggedAt,
        originalName: r.originalName,
        proposedName: r.editedName ?? r.proposedName,
        proposedFolder: r.editedFolder ?? r.proposedFolder,
        proposedPath: r.proposedPath,
        extension: r.extension,
        size: r.size,
        fileKind: r.fileKind,
        classification: r.classification,
        tags: mergedTags,
        entities: r.entities,
        dateUsed: r.dateUsed,
        // Keep up to 1,500 chars so askFiles() can search document content without filling localStorage
        extractedTextSnippet: r.extractedText?.slice(0, 1500),
        ai: r.ai
          ? {
              semanticName: r.ai.semanticName,
              documentType: r.ai.documentType,
              category: r.ai.category,
              tags: r.ai.tags,
            }
          : undefined,
      };
    });
}

export const useDocuStore = create<AppStore>()(
  persist(
    (set, get) => ({
      ...emptySession,
      settings: DEFAULT_SETTINGS,
      profiles: [
        {
          id: "college",
          name: "College",
          createdAt: new Date().toISOString(),
          settings: {
            organization: "detailed" as OrganizationStrategy,
            fileNaming: "snake",
            datePlacement: "prefix",
            piiDefaultAction: "review",
            sortAiEnabled: true,
          },
        },
        {
          id: "work",
          name: "Work",
          createdAt: new Date().toISOString(),
          settings: {
            organization: "streamlined",
            fileNaming: "title",
            piiDefaultAction: "secure",
            sortAiEnabled: true,
          },
        },
      ],
      history: [],
      taggedDocuments: [],
      activeProfileId: null,
      patchSettings: (partial) =>  
        set((s) => ({ settings: { ...s.settings, ...partial } })),
      setStep: (step) => set({ step }),
      next: () => {
        const { step } = get();
        const i = STEP_ORDER.indexOf(step);
        const next = STEP_ORDER[i + 1];
        if (next === "analyzing") {
          void get().startAnalyze();
          return;
        }
        if (next) set({ step: next });
      },
      back: () => {
        const { step, abort } = get();
        if (step === "analyzing" || step === "processing") {
          abort?.abort();
        }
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
          recoveryAvailable: false,
        });
        try {
          sessionStorage.setItem("docusort-recovery", JSON.stringify({ name, count: incoming.length, at: Date.now() }));
        } catch {
          /* ignore */
        }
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
        const startedAt = Date.now();
        const autoClose = get().settings.autoCloseOllama && !get().settings.leaveOllamaRunning;
        set({ step: "analyzing", abort, paused: false, error: null, progress: null, finishRequested: false, analysisSummary: null, ollamaSession: null, resourceMessage: null });
        const pausedRef = { current: false };
        const finishRef = { current: false };
        const unsub = useDocuStore.subscribe((s) => {
          pausedRef.current = s.paused;
          finishRef.current = s.finishRequested;
        });
        let ollamaSession: OllamaSession | null = null;
        try {
          if (get().settings.sortAiEnabled && get().settings.localLlmEnabled) {
            ollamaSession = await beginOllamaAnalysis(get().settings.localLlmModel);
            set({ ollamaSession });
          }
          const records = await analyzeFiles({
            incoming: get().incoming,
            settings: get().settings,
            signal: abort.signal,
            isPaused: () => pausedRef.current,
            existingRecords: get().records,
            shouldFinish: () => finishRef.current,
            onProgress: (progress) => set({ progress }),
            startedAt,
          });
          const piiCount = records.filter((r) => r.pii.length > 0).length;
          const partial = records.filter((r) => r.processingStatus === "scanned" || r.processingStatus === "analyzed").length;
          const skipped = records.filter((r) => r.processingStatus === "skipped").length;
          const errors = records.filter((r) => r.processingStatus === "error").length;
          const summary = summarizeAnalysisProgress({
            total: records.length,
            processed: records.filter((r) => r.processingStatus === "proposed" || r.processingStatus === "analyzed").length,
            errors,
            skipped,
            partiallyProcessed: partial,
            elapsedMs: Date.now() - startedAt,
          });
          const cleanupMessage = ollamaSession?.startedByDocuSort
            ? autoClose
              ? "Document analysis complete. Ollama has been closed to free system resources."
              : "Document analysis complete. Ollama was left running for reuse."
            : ollamaSession
              ? "Document analysis complete. The existing Ollama session was left running."
              : "Document analysis complete. Temporary resources have been cleaned up.";
          set({
            records,
            step: "preview",
            piiPromptOpen: piiCount > 0,
            abort: null,
            analysisSummary: {
              analyzed: summary.analyzed,
              partial,
              skipped,
              errors,
              unprocessed: summary.unprocessed,
              total: records.length,
            },
            resourceMessage: cleanupMessage,
          });
        } catch (err) {
          if ((err as DOMException).name === "AbortError") {
            set({ step: "privacy", abort: null });
          } else {
            set({
              step: "error",
              error: err instanceof Error ? err.message : "Analysis failed",
              abort: null,
            });
          }
        } finally {
          if (ollamaSession?.startedByDocuSort) {
            const cleanup = await finishOllamaAnalysis(autoClose);
            set({ ollamaSession: cleanup?.running ? { ...ollamaSession, startedByDocuSort: false, running: true } : null });
          }
          unsub();
        }
      },
      analyzeRemaining: () => get().startAnalyze(),
      finishAnalysis: async () => {
        set({ finishRequested: true });
        await get().startProcess();
      },
      startProcess: async () => {
        const abort = new AbortController();
        set({ step: "processing", abort, error: null });
        const started = new Date().toISOString();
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
            onProgress: (processed, total, name) => {
              const elapsedMs = Date.now() - new Date(started).getTime();
              set({
                progress: {
                  stage: "Creating organized copy",
                  currentFile: name,
                  processed,
                  remaining: total - processed,
                  total,
                  errors: 0,
                  warnings: 0,
                  paused: false,
                  analyzed: processed,
                  skipped: 0,
                  partiallyProcessed: 0,
                  elapsedMs,
                  estimatedRemainingMs: processed > 0 && processed < total
                    ? Math.round((elapsedMs / processed) * (total - processed))
                    : null,
                  speed: processed > 0 && elapsedMs > 0 ? Math.round(processed / (elapsedMs / 1000)) : null,
                  startedAt: new Date(started).getTime(),
                },
              });
            },
          });
          const finished = new Date().toISOString();
          const entry: HistoryEntry = {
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
            auditJson: output.auditJson,
          };
          const newTaggedDocs = toTaggedDocumentRecords(
            records,
            entry.id,
            get().folderName,
            finished,
          );
          persistHistory(entry);
          try {
            sessionStorage.removeItem("docusort-recovery");
          } catch {
            /* ignore */
          }
          set((s) => ({
            output,
            step: "complete",
            abort: null,
            history: [entry, ...s.history].slice(0, 30),
            taggedDocuments: [...newTaggedDocs, ...s.taggedDocuments].slice(0, 500),
          }));
        } catch (err) {
          if ((err as DOMException).name === "AbortError") {
            set({ step: "preview", abort: null });
          } else {
            set({
              step: "error",
              error: err instanceof Error ? err.message : "Processing failed",
              abort: null,
            });
          }
        }
      },
      setDecision: (id, decision, extra) => {
        set((s) => {
          const records = s.records.map((r) =>
            r.id === id
              ? {
                  ...r,
                  userDecision: decision,
                  editedName: extra?.name ?? r.editedName,
                  editedFolder: extra?.folder ?? r.editedFolder,
                }
              : r,
          );
          return { records: recomputePaths(records, s.settings) };
        });
      },
      bulkDecision: (decision) => {
        set((s) => {
          const records = s.records.map((r) => ({ ...r, userDecision: decision }));
          return { records: recomputePaths(records, s.settings) };
        });
      },
      setPiiAction: (action, applyAll, id) => {
        set((s) => ({
          settings: { ...s.settings, piiDefaultAction: action, applyPiiToAll: applyAll },
          records: applyPiiAction(s.records, action, applyAll, id),
          piiPromptOpen: false,
        }));
      },
      pause: () => set({ paused: true }),
      resume: () => set({ paused: false }),
      cancel: () => {
        get().abort?.abort();
        set({ abort: null, paused: false });
      },
      resetSession: () => {
        get().abort?.abort();
        try {
          sessionStorage.removeItem("docusort-recovery");
        } catch {
          /* ignore */
        }
        set({ ...emptySession, recoveryAvailable: false });
      },
      saveProfile: (name) => {
        const profile: Profile = {
          id: `p_${Date.now()}`,
          name,
          createdAt: new Date().toISOString(),
          settings: get().settings,
        };
        set((s) => ({ profiles: [...s.profiles, profile], activeProfileId: profile.id }));
      },
      applyProfile: (id) => {
        const profile = get().profiles.find((p) => p.id === id);
        if (!profile) return;
        set((s) => ({
          activeProfileId: id,
          settings: { ...s.settings, ...profile.settings },
        }));
      },
      deleteProfile: (id) =>
        set((s) => ({
          profiles: s.profiles.filter((p) => p.id !== id),
          activeProfileId: s.activeProfileId === id ? null : s.activeProfileId,
        })),
      importProfile: (raw) => {
        const parsed = JSON.parse(raw) as Profile | { name: string; settings: Partial<AppSettings> };
        const profile: Profile = {
          id: `p_${Date.now()}`,
          name: parsed.name || "Imported",
          createdAt: new Date().toISOString(),
          settings: "settings" in parsed ? parsed.settings : {},
        };
        set((s) => ({ profiles: [...s.profiles, profile] }));
      },
      exportProfile: (id) => {
        const profile = get().profiles.find((p) => p.id === id);
        const payload = profile ?? { name: "Current", settings: get().settings };
        return JSON.stringify(payload, null, 2);
      },
      addDocumentTag: (docId, tag) => {
        const clean = tag.trim().toLowerCase();
        if (!clean) return;
        set((s) => ({
          taggedDocuments: s.taggedDocuments.map((doc) =>
            doc.id === docId && !doc.tags.includes(clean)
              ? { ...doc, tags: [...doc.tags, clean] }
              : doc,
          ),
        }));
      },
      removeDocumentTag: (docId, tag) =>
        set((s) => ({
          taggedDocuments: s.taggedDocuments.map((doc) =>
            doc.id === docId
              ? { ...doc, tags: doc.tags.filter((t) => t !== tag) }
              : doc,
          ),
        })),
      deleteTaggedDocument: (docId) =>
        set((s) => ({
          taggedDocuments: s.taggedDocuments.filter((doc) => doc.id !== docId),
        })),
      clearRecovery: () => {
        try {
          sessionStorage.removeItem("docusort-recovery");
        } catch {
          /* ignore */
        }
        set({ recoveryAvailable: false });
      },
    }),
    {
      name: "docusort-store",
      partialize: (s) => ({
        settings: s.settings,
        profiles: s.profiles,
        history: s.history.map((h) => ({
          ...h,
          manifest: h.manifest.slice(0, 50_000),
          auditJson: h.auditJson.slice(0, 50_000),
          summary: h.summary,
        })),
        taggedDocuments: s.taggedDocuments.slice(0, 500),
        activeProfileId: s.activeProfileId,
      }),
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<AppStore> | undefined;
        return {
          ...currentState,
          ...persisted,
          settings: { ...currentState.settings, ...persisted?.settings },
        };
      },
    },
  ),
);

export function readRecoveryFlag(): { name: string; count: number } | null {
  try {
    const raw = sessionStorage.getItem("docusort-recovery");
    if (!raw) return null;
    return JSON.parse(raw) as { name: string; count: number };
  } catch {
    return null;
  }
}
