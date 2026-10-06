import { ALL_CATEGORIES } from "./classify.ts";
import { runSortAi } from "./sortai.ts";
import type { AiRecommendation } from "./types.ts";

export interface LocalLlmRecommendation extends AiRecommendation {
  dateIso?: string;
}

export interface OllamaStatus {
  installed: boolean;
  running: boolean;
  models: string[];
  modelAvailable: boolean;
  error?: string;
}

export interface OllamaSession {
  startedByDocuSort: boolean;
  running: boolean;
  modelAvailable: boolean;
  model: string;
  status: OllamaStatus;
}

interface OllamaBridge {
  recognizeImage: (input: { bytes: Uint8Array }) => Promise<{ text: string; confidence: number }>;
  getStatus: (input: { model: string }) => Promise<OllamaStatus>;
  listModels: () => Promise<string[]>;
  analyze: (input: { model: string; filename: string; text: string }) => Promise<unknown>;
  beginAnalysis: (input: { model: string }) => Promise<OllamaSession>;
  finishAnalysis: (input: { autoClose: boolean }) => Promise<{ stopped: boolean; running: boolean }>;
  pullModel: (input: { model: string }) => Promise<{ model: string; status: string }>;
  getSetupChoice: () => Promise<string | null>;
  installOllama: () => Promise<string>;
}

export interface AnalysisRequest {
  filename: string;
  text: string;
  model: string;
}

export interface AnalysisProvider {
  readonly id: "rules" | "ollama";
  analyze(request: AnalysisRequest): Promise<LocalLlmRecommendation>;
}

declare global {
  interface Window {
    docusortOllama?: OllamaBridge;
  }
}

export function parseLocalLlmRecommendation(value: unknown): LocalLlmRecommendation {
  if (!value || typeof value !== "object") {
    throw new Error("DS-AI-1001: Ollama returned an empty or unreadable analysis. Check the selected model and retry.");
  }
  const result = value as Record<string, unknown>;
  const semanticName = typeof result.semanticName === "string" ? result.semanticName.trim() : "";
  const category = typeof result.category === "string" ? result.category : "";
  const confidence = Number(result.confidence);
  if (!semanticName || !ALL_CATEGORIES.includes(category) || !Number.isFinite(confidence)) {
    throw new Error("DS-AI-1001: Local model result is missing required fields. Check the selected model and retry.");
  }

  const tags = Array.isArray(result.tags)
    ? result.tags.filter((tag): tag is string => typeof tag === "string").map((tag) => tag.trim()).filter(Boolean).slice(0, 6)
    : [];
  const reasons = Array.isArray(result.reasons)
    ? result.reasons.filter((reason): reason is string => typeof reason === "string").map((reason) => reason.slice(0, 240)).slice(0, 6)
    : [];
  const relatedHint = typeof result.relatedHint === "string" ? result.relatedHint.slice(0, 120) : undefined;
  const dateIso = typeof result.dateIso === "string" && /^\d{4}-\d{2}-\d{2}$/.test(result.dateIso)
    ? result.dateIso
    : undefined;

  return {
    semanticName: semanticName.slice(0, 120),
    category,
    tags,
    confidence: Math.max(0, Math.min(100, Math.round(confidence))),
    reasons,
    documentType: typeof result.documentType === "string" ? result.documentType.slice(0, 80) : category,
    relatedHint,
    dateIso,
    engine: "ollama",
    available: true,
  };
}

export async function listLocalLlmModels(): Promise<string[]> {
  if (typeof window === "undefined" || !window.docusortOllama) {
    throw new Error("Ollama is available from the DocuSort desktop app, not a regular browser tab.");
  }
  return window.docusortOllama.listModels();
}

export async function getLocalLlmStatus(model: string): Promise<OllamaStatus> {
  if (typeof window === "undefined" || !window.docusortOllama) {
    throw new Error("SortAI connection status is available from the DocuSort desktop app.");
  }
  return window.docusortOllama.getStatus({ model });
}

export async function beginOllamaAnalysis(model: string): Promise<OllamaSession | null> {
  if (typeof window === "undefined" || !window.docusortOllama) return null;
  return window.docusortOllama.beginAnalysis({ model });
}

export async function finishOllamaAnalysis(autoClose: boolean): Promise<{ stopped: boolean; running: boolean } | null> {
  if (typeof window === "undefined" || !window.docusortOllama) return null;
  return window.docusortOllama.finishAnalysis({ autoClose });
}

function desktopBridge(): OllamaBridge {
  if (typeof window === "undefined" || !window.docusortOllama) {
    throw new Error("Ollama setup is available from the DocuSort desktop app, not a regular browser tab.");
  }
  return window.docusortOllama;
}

export async function getOllamaSetupChoice(): Promise<string | null> {
  return desktopBridge().getSetupChoice();
}

export async function installLocalOllama(): Promise<string> {
  return desktopBridge().installOllama();
}

export async function pullLocalLlmModel(model: string): Promise<void> {
  await desktopBridge().pullModel({ model });
}

const rulesProvider: AnalysisProvider = {
  id: "rules",
  async analyze(request) {
    return runSortAi({
      filename: request.filename,
      text: request.text,
      enabled: true,
    });
  },
};

function ollamaProvider(bridge: OllamaBridge): AnalysisProvider {
  return {
    id: "ollama",
    async analyze(request) {
      const setupChoice = await bridge.getSetupChoice();
      if (setupChoice === "skip") {
        throw new Error("Ollama setup was skipped.");
      }
      return parseLocalLlmRecommendation(
        await bridge.analyze({
          model: request.model.trim(),
          filename: request.filename,
          text: request.text.slice(0, 20000),
        }),
      );
    },
  };
}

export async function analyzeWithLocalLlm(options: {
  filename: string;
  text: string;
  enabled: boolean;
  localLlmEnabled: boolean;
  model: string;
}): Promise<LocalLlmRecommendation> {
  const request = {
    filename: options.filename,
    text: options.text,
    model: options.model,
  };
  const ruleBased = async (reason?: string) => {
    const result = await rulesProvider.analyze(request);
    return reason ? { ...result, reasons: [...result.reasons, reason] } : result;
  };

  if (!options.enabled) {
    return runSortAi({
      filename: options.filename,
      text: options.text,
      enabled: false,
    });
  }
  if (!options.localLlmEnabled) {
    return ruleBased("Ollama is disabled; used built-in rule-based analysis.");
  }
  if (typeof window === "undefined" || !window.docusortOllama) {
    return ruleBased("Ollama is available in the DocuSort desktop app; used built-in rule-based analysis.");
  }

  try {
    return await ollamaProvider(window.docusortOllama).analyze(request);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Ollama analysis failed.";
    return ruleBased(`${message} Used built-in rule-based analysis instead.`);
  }
}