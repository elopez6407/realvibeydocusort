import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { askFiles } from "@/lib/docusort/ask";
import { downloadText } from "@/lib/docusort/output";
import { useDocuStore } from "@/lib/docusort/store";

export const Route = createFileRoute("/history")({ component: HistoryPage });

function HistoryPage() {
  const history = useDocuStore((s) => s.history);
  const taggedDocuments = useDocuStore((s) => s.taggedDocuments);
  const addDocumentTag = useDocuStore((s) => s.addDocumentTag);
  const removeDocumentTag = useDocuStore((s) => s.removeDocumentTag);

  const [tab, setTab] = useState<"documents" | "sessions">("documents");
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [newTagInputs, setNewTagInputs] = useState<Record<string, string>>({});
  const [open, setOpen] = useState<string | null>(null);

  const entry = history.find((h) => h.id === open);

  // Collect all unique tags across previously processed files
  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const doc of taggedDocuments) {
      for (const tag of doc.tags) {
        const normalized = tag.toLowerCase();
        counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag, count]) => ({ tag, count }));
  }, [taggedDocuments]);

  // Collect all unique classifications
  const allCategories = useMemo(() => {
    const set = new Set<string>();
    for (const doc of taggedDocuments) {
      if (doc.classification) set.add(doc.classification);
    }
    return Array.from(set).sort();
  }, [taggedDocuments]);

  // Filter and rank documents using askFiles() from ask.ts
  const results = useMemo(() => {
    const prefiltered = taggedDocuments.filter((doc) => {
      if (selectedCategory !== "all" && doc.classification !== selectedCategory) {
        return false;
      }
      if (selectedTag && !doc.tags.some((t) => t.toLowerCase() === selectedTag)) {
        return false;
      }
      return true;
    });

    if (!query.trim()) {
      return prefiltered.map((doc) => ({
        doc,
        reason: null as string | null,
        score: 100,
      }));
    }

    const matches = askFiles(
      prefiltered.map((doc) => ({
        id: doc.id,
        originalName: doc.originalName,
        classification: doc.classification,
        tags: doc.tags,
        extractedText: [
          doc.extractedTextSnippet ?? "",
          doc.proposedPath,
          ...(doc.entities?.map((e) => `${e.kind} ${e.value}`) ?? []),
        ].join(" "),
        proposedName: doc.proposedName,
        ai: doc.ai,
      })),
      query,
    );

    const docMap = new Map(prefiltered.map((d) => [d.id, d]));
    return matches
      .map((m) => {
        const doc = docMap.get(m.id);
        return doc ? { doc, reason: m.reason, score: m.score } : null;
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [taggedDocuments, query, selectedTag, selectedCategory]);

  return (
    <AppShell title="History & Tagged Files">
      <div className="mx-auto max-w-4xl px-4 py-10">
        <p className="text-sm">
          <Link to="/" className="text-ink underline-offset-2 hover:underline">
            Home
          </Link>
        </p>
        <h1 className="mt-4 font-display text-4xl">Previously Tagged Documents</h1>
        <p className="mt-2 text-muted">
          Search across your previously sorted files by tag, category, entity, or keywords.
        </p>

        {/* View Switcher */}
        <div className="mt-6 flex gap-2 border-b border-border pb-3">
          <Button
            size="sm"
            variant={tab === "documents" ? "default" : "ghost"}
            onClick={() => setTab("documents")}
          >
            Tagged Documents ({taggedDocuments.length})
          </Button>
          <Button
            size="sm"
            variant={tab === "sessions" ? "default" : "ghost"}
            onClick={() => setTab("sessions")}
          >
            Processing Sessions ({history.length})
          </Button>
        </div>

        {tab === "documents" ? (
          <div className="mt-6">
            {/* Search and Category Controls */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by tag, filename, invoice #, organization, or content..."
                className="flex-1 rounded-[var(--radius-md)] border border-border bg-surface px-3 py-2 text-sm"
              />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="rounded-[var(--radius-md)] border border-border bg-surface px-3 py-2 text-sm"
              >
                <option value="all">All Categories</option>
                {allCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Tag Filter Pills */}
            {allTags.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-xs text-muted">Filter by tag:</span>
                {selectedTag && (
                  <button
                    type="button"
                    onClick={() => setSelectedTag(null)}
                    className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted hover:bg-surface"
                  >
                    Clear filter ✕
                  </button>
                )}
                {allTags.slice(0, 20).map(({ tag, count }) => {
                  const active = selectedTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSelectedTag(active ? null : tag)}
                      className={`rounded-full border px-2.5 py-0.5 text-xs transition ${
                        active
                          ? "border-ink bg-ink text-surface"
                          : "border-border bg-surface hover:border-ink/50"
                      }`}
                    >
                      #{tag} <span className="opacity-70">({count})</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Document List */}
            {taggedDocuments.length === 0 ? (
              <p className="mt-8 rounded-[var(--radius-lg)] border border-border bg-surface p-6 text-sm text-muted">
                No tagged documents saved yet. Process a folder to index its files and tags here.
              </p>
            ) : results.length === 0 ? (
              <p className="mt-8 rounded-[var(--radius-lg)] border border-border bg-surface p-6 text-sm text-muted">
                No tagged documents match your current search or tag filter.
              </p>
            ) : (
              <ul className="mt-6 grid gap-3">
                {results.map(({ doc, reason }) => (
                  <li
                    key={doc.id}
                    className="rounded-[var(--radius-lg)] border border-border bg-surface p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-medium">{doc.proposedName}</p>
                        <p className="text-xs text-muted">
                          Original: {doc.originalName} · Sorted to:{" "}
                          <span className="font-mono">{doc.proposedPath}</span>
                        </p>
                      </div>
                      <span className="rounded-md border border-border px-2 py-0.5 text-xs font-medium">
                        {doc.classification}
                      </span>
                    </div>

                    {reason && query.trim() && (
                      <p className="mt-2 text-xs text-ink/80">
                        Search match: <span className="font-medium">{reason}</span>
                      </p>
                    )}

                    {/* Entities */}
                    {doc.entities && doc.entities.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted">
                        {doc.entities.map((ent, idx) => (
                          <span key={idx} className="rounded bg-fg/5 px-1.5 py-0.5">
                            {ent.kind}: {ent.value}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Tags & Custom Tag Input */}
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {doc.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-0.5 text-xs"
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedTag(tag.toLowerCase())}
                            className="hover:underline"
                          >
                            #{tag}
                          </button>
                          <button
                            type="button"
                            aria-label={`Remove tag ${tag}`}
                            onClick={() => removeDocumentTag(doc.id, tag)}
                            className="text-muted hover:text-ink"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          const val = newTagInputs[doc.id] ?? "";
                          if (val.trim()) {
                            addDocumentTag(doc.id, val);
                            setNewTagInputs((prev) => ({ ...prev, [doc.id]: "" }));
                          }
                        }}
                        className="inline-flex items-center"
                      >
                        <input
                          type="text"
                          value={newTagInputs[doc.id] ?? ""}
                          onChange={(e) =>
                            setNewTagInputs((prev) => ({ ...prev, [doc.id]: e.target.value }))
                          }
                          placeholder="+ Add tag"
                          className="w-24 rounded-full border border-dashed border-border bg-transparent px-2.5 py-0.5 text-xs"
                        />
                      </form>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          /* Existing Sessions View */
          <>
            {history.length === 0 ? (
              <p className="mt-8 rounded-[var(--radius-lg)] border border-border bg-surface p-6 text-sm text-muted">
                No sessions yet. Process a folder to record a manifest, summary, and audit log here.
              </p>
            ) : (
              <ul className="mt-6 grid gap-3">
                {history.map((h) => (
                  <li key={h.id} className="rounded-[var(--radius-lg)] border border-border bg-surface p-4">
                    <p className="font-medium">
                      {new Date(h.finishedAt).toLocaleString(undefined, {
                        dateStyle: "long",
                        timeStyle: "short",
                      })}
                    </p>
                    <p className="text-sm text-muted">
                      {h.fileCount} files · {h.strategy} · {h.pii} possible PII · {h.status}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Button size="sm" variant="secondary" onClick={() => setOpen(h.id)}>
                        View manifest
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => downloadText(h.summary, "DocuSort_Summary.txt")}
                      >
                        Summary
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {entry ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-fg/40 p-4" role="dialog" aria-modal>
            <div className="flex max-h-[85dvh] w-full max-w-3xl flex-col rounded-[var(--radius-xl)] border border-border bg-surface">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <h2 className="font-medium">Manifest · {entry.folderName}</h2>
                <Button size="sm" variant="ghost" onClick={() => setOpen(null)}>
                  Close
                </Button>
              </div>
              <pre className="overflow-auto p-4 text-xs">{entry.manifest}</pre>
            </div>
          </div>
        ) : null}
      </div>
    </AppShell>
  );
}