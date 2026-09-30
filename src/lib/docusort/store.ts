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
  type UserDecision,
} from "./types.ts";
import { analyzeFiles, applyPiiAction, recomputePaths, type IncomingFile } from "./pipeline.ts";
import { buildOutput } from "./output.ts";
import { createSampleFolder } from "./demo.ts";
import { filesFromDataTransfer, filesFromInput } from "./scan-folder.ts";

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
}

interface AppStore extends SessionState {
  settings: AppSettings;
  profiles: Profile[];
  history: HistoryEntry[];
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
  startProcess: () => Promise<void>;
  setDecision: (id: string, decision: UserDecision, extra?: { name?: string; folder?: string }) => void;
  bulkDecision: (decision: UserDecision) => void;
  setPiiAction: (action: PiiAction, applyAll: boolean, id?: string) => void;
  pause: () => void;
  resume: () => void;
  cancel: () => void;
  resetSession: () => void;
  saveProfile: (name: string) => void;
  applyProfile: (id: string) => void;
  deleteProfile: (id: string) => void;
  importProfile: (raw: string) => void;
  exportProfile: (id: string) => string;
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
        set({ step: "analyzing", abort, paused: false, error: null, progress: null });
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
            onProgress: (progress) => set({ progress }),
          });
          const piiCount = records.filter((r) => r.pii.length > 0).length;
          set({
            records,
            step: "preview",
            piiPromptOpen: piiCount > 0,
            abort: null,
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
          unsub();
        }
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
            onProgress: (processed, total, name) =>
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
                },
              }),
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
