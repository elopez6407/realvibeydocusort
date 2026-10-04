import { ALL_CATEGORIES } from "./classify.ts";
import { runSortAi } from "./sortai.ts";
import type { AiRecommendation } from "./types.ts";

export interface LocalLlmRecommendation extends AiRecommendation {
  dateIso?: string;
}

interface OllamaBridge {
  listModels: () => Promise<string[]>;
  analyze: (input: { model: string; filename: string; text: string }) => Promise<unknown>;
  pullModel: (input: { model: string }) => Promise<{ model: string; status: string }>;
  getSetupChoice: () => Promise<string | null>;
  installOllama: () => Promise<string>;
}

declare global {
  interface Window {
    docusortOllama?: OllamaBridge;
  }
}

export function parseLocalLlmRecommendation(value: unknown): LocalLlmRecommendation {
  if (!value || typeof value !== "object") throw new Error("Invalid local model result.");
  const result = value as Record<string, unknown>;
  const semanticName = typeof result.semanticName === "string" ? result.semanticName.trim() : "";
  const category = typeof result.category === "string" ? result.category : "";
  const confidence = Number(result.confidence);
  if (!semanticName || !ALL_CATEGORIES.includes(category) || !Number.isFinite(confidence)) {
    throw new Error("Local model result is missing required fields.");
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
    available: true,
  };
}

export async function listLocalLlmModels(): Promise<string[]> {
  if (typeof window === "undefined" || !window.docusortOllama) {
    throw new Error("Ollama is available from the DocuSort desktop app, not a regular browser tab.");
  }
  return window.docusortOllama.listModels();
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

export async function analyzeWithLocalLlm(options: {
  filename: string;
  text: string;
  enabled: boolean;
  localLlmEnabled: boolean;
  model: string;
}): Promise<LocalLlmRecommendation> {
  const ruleBased = (reason?: string) => {
    const result = runSortAi({
      filename: options.filename,
      text: options.text,
      enabled: options.enabled,
    });
    return reason ? { ...result, reasons: [...result.reasons, reason] } : result;
  };

  if (!options.enabled) return ruleBased();
  if (!options.localLlmEnabled) return ruleBased("Ollama is disabled; used built-in rule-based analysis.");
  if (typeof window === "undefined" || !window.docusortOllama) {
    return ruleBased("Ollama is available in the DocuSort desktop app; used built-in rule-based analysis.");
  }

  try {
    const setupChoice = await window.docusortOllama.getSetupChoice();
    if (setupChoice === "skip") {
      return ruleBased("Ollama setup was skipped; used built-in rule-based analysis.");
    }
    const result = await window.docusortOllama.analyze({
      model: options.model.trim(),
      filename: options.filename,
      text: options.text.slice(0, 20000),
    });
    return parseLocalLlmRecommendation(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Ollama analysis failed.";
    return ruleBased(`${message} Used built-in rule-based analysis instead.`);
  }
}