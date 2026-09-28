import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { _ as CircleCheck, c as Pencil, d as House, f as FolderOpen, i as ShieldAlert, l as Pause, m as FileSearch, n as TriangleAlert, o as RotateCcw, p as FileText, r as ShieldCheck, s as Play, t as X, u as Lock, v as Check } from "../_libs/lucide-react.mjs";
import { a as cn, c as duplicateLabel, d as useDocuStore, i as DocuMark, l as piiLabel, n as AppShell, o as downloadBlob, r as Button, s as downloadText, u as readRecoveryFlag } from "./app-shell-CTkQbRyM.mjs";
import { t as FieldLabel } from "./help-tip-P5P8RKbW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-rS6qJifY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CompleteScreen() {
	const output = useDocuStore((s) => s.output);
	const reset = useDocuStore((s) => s.resetSession);
	const [view, setView] = (0, import_react.useState)("none");
	if (!output) return null;
	const text = view === "manifest" ? output.manifest : view === "summary" ? output.summary : view === "audit" ? output.auditJson : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex items-center gap-2 text-ok",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-5" }), " Completed"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl",
				children: "Processing complete"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: "A clean organized copy is ready to download. Your original files were not modified."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Files processed",
						value: useDocuStore.getState().records.length
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Files organized",
						value: output.organized
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Possible PII",
						value: output.pii
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Review required",
						value: output.review
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Duplicates",
						value: output.duplicates
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Unsupported",
						value: output.unsupported
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-6 space-y-1 text-sm text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "✓ Manifest generated" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "✓ Summary generated" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "✓ Audit log generated" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-2 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => downloadBlob(output.zipBlob, output.zipName),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, {}), " Download organized copy"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "secondary",
						onClick: () => setView("manifest"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {}), " View manifest"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						onClick: () => setView("summary"),
						children: "View summary"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						onClick: () => setView("audit"),
						children: "View audit log"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "secondary",
						onClick: reset,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), " Process another folder"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						onClick: reset,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, {}), " Return home"]
					})
				]
			}),
			output.tree.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "Output tree"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 max-h-80 overflow-auto rounded-[var(--radius-lg)] border border-border bg-surface p-4 font-mono text-xs",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tree, { nodes: output.tree })
				})]
			}) : null,
			view !== "none" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-fg/40 p-4",
				role: "dialog",
				"aria-modal": true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex max-h-[85dvh] w-full max-w-3xl flex-col rounded-[var(--radius-xl)] border border-border bg-surface shadow-panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-border px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-medium",
							children: view === "manifest" ? "Manifest" : view === "summary" ? "Summary" : "Audit"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "secondary",
								onClick: () => downloadText(text, view === "audit" ? "DocuSort_Audit.json" : view === "summary" ? "DocuSort_Summary.txt" : "DocuSort_Manifest.txt", view === "audit" ? "application/json" : "text/plain"),
								children: "Download"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => setView("none"),
								children: "Close"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "flex-1 overflow-auto p-4 text-xs leading-relaxed",
						children: text
					})]
				})
			}) : null
		]
	});
}
function Metric({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-[var(--radius-lg)] border border-border bg-surface p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "font-display text-3xl tabular-nums",
			children: value
		})]
	});
}
function Tree({ nodes, depth = 0 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: depth ? "pl-4" : "",
		children: nodes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted",
				children: n.type === "folder" ? "▸ " : "  "
			}),
			n.name,
			n.children ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tree, {
				nodes: n.children,
				depth: depth + 1
			}) : null
		] }, n.name + depth))
	});
}
function ErrorScreen() {
	const error = useDocuStore((s) => s.error);
	const reset = useDocuStore((s) => s.resetSession);
	const startAnalyze = useDocuStore((s) => s.startAnalyze);
	const incoming = useDocuStore((s) => s.incoming);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex min-h-[calc(100dvh-3.5rem)] max-w-lg flex-col justify-center px-4 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mx-auto size-10 text-danger" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 font-display text-3xl",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: "Your original files have not been modified."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 break-words text-sm text-muted",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-col gap-2 sm:flex-row sm:justify-center",
				children: [incoming.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: startAnalyze,
					children: "Try again"
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					onClick: reset,
					children: "Return home"
				})]
			})
		]
	});
}
function HomeScreen() {
	const loadFromDrop = useDocuStore((s) => s.loadFromDrop);
	const loadFromInput = useDocuStore((s) => s.loadFromInput);
	const loadSample = useDocuStore((s) => s.loadSample);
	const inputRef = (0, import_react.useRef)(null);
	const [dragging, setDragging] = (0, import_react.useState)(false);
	const [loadingSample, setLoadingSample] = (0, import_react.useState)(false);
	const [recovery, setRecovery] = (0, import_react.useState)(null);
	const [pickerReady, setPickerReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setRecovery(readRecoveryFlag());
		setPickerReady(true);
	}, []);
	const onDrop = (0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		setDragging(false);
		await loadFromDrop(e.dataTransfer);
	}, [loadFromDrop]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "ds-grid min-h-[calc(100dvh-3.5rem)]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex w-full max-w-4xl flex-col px-4 py-10 sm:py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-3.5" }), "Local-first · originals never move"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocuMark, { className: "size-10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-5xl tracking-tight sm:text-6xl",
						children: "DocuSort"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-lg text-muted",
					children: "Organize your files. Understand your documents. Keep your originals safe."
				}),
				recovery ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 rounded-[var(--radius-lg)] border border-warn/40 bg-surface p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: "Recovery available"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: [
								"A previous session with ",
								recovery.count,
								" files in “",
								recovery.name,
								"” was interrupted. Source files were not modified. Drop the folder again to continue, or start over."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							size: "sm",
							className: "mt-3",
							onClick: () => {
								sessionStorage.removeItem("docusort-recovery");
								setRecovery(null);
							},
							children: "Start over"
						})
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onDragOver: (e) => {
						e.preventDefault();
						setDragging(true);
					},
					onDragLeave: () => setDragging(false),
					onDrop,
					className: cn("mt-10 flex min-h-[240px] flex-col items-center justify-center rounded-[var(--radius-2xl)] border-2 border-dashed bg-surface px-6 py-12 text-center shadow-panel", dragging ? "border-fg bg-surface-2" : "border-border-strong"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "mb-4 size-10 text-ink" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl",
							children: "Drop a folder here"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-md text-sm text-muted",
							children: "Files stay in this browser tab. DocuSort reads them locally, proposes a clean copy, and never uploads a document."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-col gap-2 sm:flex-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => inputRef.current?.click(),
								children: "Browse folder"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								disabled: loadingSample,
								onClick: async () => {
									setLoadingSample(true);
									try {
										await loadSample();
									} finally {
										setLoadingSample(false);
									}
								},
								children: loadingSample ? "Preparing sample…" : "Try a sample messy folder"
							})]
						}),
						pickerReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: inputRef,
							type: "file",
							className: "sr-only",
							multiple: true,
							webkitdirectory: "",
							onChange: (e) => {
								if (e.target.files?.length) loadFromInput(e.target.files);
							}
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-10 grid gap-3 sm:grid-cols-3",
					children: [
						{
							icon: ShieldCheck,
							title: "Originals stay put",
							body: "DocuSort only builds a separate organized copy you can download."
						},
						{
							icon: FileSearch,
							title: "SortAI reads content",
							body: "Names and folders come from what the document actually says — on this device."
						},
						{
							icon: Lock,
							title: "Private by design",
							body: "No account. No cloud AI. Sensitive values are masked in reports."
						}
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-[var(--radius-lg)] border border-border bg-surface p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "mb-3 size-5 text-ink" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: item.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: item.body
							})
						]
					}, item.title))
				})
			]
		})
	});
}
var STEPS = [
	{
		id: "organization",
		label: "Organize"
	},
	{
		id: "naming",
		label: "Naming"
	},
	{
		id: "ai",
		label: "SortAI"
	},
	{
		id: "privacy",
		label: "Privacy"
	},
	{
		id: "preview",
		label: "Preview"
	}
];
function WizardChrome({ current, title, subtitle, children, onBack, onContinue, continueLabel = "Continue", continueDisabled, extra }) {
	const idx = STEPS.findIndex((s) => s.id === current);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mb-8 flex gap-2 overflow-x-auto",
				"aria-label": "Progress",
				children: STEPS.map((step, i) => {
					const state = i < idx ? "done" : i === idx ? "current" : "upcoming";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex min-w-0 flex-1 items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex size-7 shrink-0 items-center justify-center rounded-full border text-xs tabular-nums " + (state === "current" ? "border-fg bg-fg text-bg" : state === "done" ? "border-ink text-ink" : "border-border text-muted"),
								children: i + 1
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate text-xs " + (state === "current" ? "text-fg" : "text-muted"),
								children: step.label
							}),
							i < STEPS.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden h-px flex-1 bg-border sm:block" }) : null
						]
					}, step.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-6 max-w-2xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl sm:text-4xl",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-muted",
					children: subtitle
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "ds-enter",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky bottom-0 mt-8 flex flex-col gap-3 border-t border-border bg-bg/95 py-4 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					onClick: onBack,
					children: "Back"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col-reverse gap-2 sm:flex-row sm:items-center",
					children: [extra, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: onContinue,
						disabled: continueDisabled,
						children: continueLabel
					})]
				})]
			})
		]
	});
}
function PreviewScreen() {
	const records = useDocuStore((s) => s.records);
	const startProcess = useDocuStore((s) => s.startProcess);
	const back = useDocuStore((s) => s.back);
	const setDecision = useDocuStore((s) => s.setDecision);
	const bulkDecision = useDocuStore((s) => s.bulkDecision);
	const piiPromptOpen = useDocuStore((s) => s.piiPromptOpen);
	const setPiiAction = useDocuStore((s) => s.setPiiAction);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [q, setQ] = (0, import_react.useState)("");
	const visible = (0, import_react.useMemo)(() => {
		return records.filter((r) => {
			if (filter === "pii" && !r.pii.length) return false;
			if (filter === "dup" && r.duplicateStatus === "unique") return false;
			if (filter === "review" && !r.proposedFolder.includes("Review")) return false;
			if (filter === "unsupported" && r.supported) return false;
			if (q) {
				if (!`${r.originalName} ${r.proposedName} ${r.classification} ${r.tags.join(" ")}`.toLowerCase().includes(q.toLowerCase())) return false;
			}
			return true;
		});
	}, [
		records,
		filter,
		q
	]);
	const piiCount = records.filter((r) => r.pii.length).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(WizardChrome, {
		current: "preview",
		title: "Review proposed changes",
		subtitle: "Nothing has been written yet. Accept, edit, or keep originals. Then DocuSort builds a separate copy.",
		onBack: back,
		onContinue: startProcess,
		continueLabel: "Process files",
		extra: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "secondary",
			onClick: () => bulkDecision("accept"),
			children: "Accept all"
		}),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-col gap-3 lg:flex-row lg:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "search",
				placeholder: "Filter files",
				value: q,
				onChange: (e) => setQ(e.target.value),
				className: "h-11 flex-1 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-1",
				children: [
					["all", `All ${records.length}`],
					["pii", `Possible PII ${piiCount}`],
					["dup", "Duplicates"],
					["review", "Review"],
					["unsupported", "Unsupported"]
				].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setFilter(id),
					className: cn("h-11 rounded-full border px-3 text-xs", filter === id ? "border-fg bg-fg text-bg" : "border-border bg-surface text-fg"),
					children: label
				}, id))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
			className: "grid gap-3",
			children: [visible.map((rec) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCard, {
				rec,
				editing: editing === rec.id,
				onEdit: () => setEditing(rec.id),
				onCloseEdit: () => setEditing(null),
				onDecision: (d, extra) => {
					setDecision(rec.id, d, extra);
					if (d !== "edit") setEditing(null);
				}
			}, rec.id)), visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "rounded-[var(--radius-lg)] border border-border bg-surface p-6 text-sm text-muted",
				children: "No files match this filter."
			}) : null]
		})]
	}), piiPromptOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-end justify-center bg-fg/40 p-4 sm:items-center",
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "pii-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-[var(--radius-xl)] border border-border bg-surface p-5 shadow-panel",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-2 font-medium",
					id: "pii-title",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-4 text-warn" }), "Possible sensitive information detected"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: [
						piiCount,
						" ",
						piiCount === 1 ? "file may" : "files may",
						" contain sensitive information. Values are masked. Originals remain untouched."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setPiiAction("secure", true),
							children: "Move copies to Possible_PII"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							onClick: () => setPiiAction("review", true),
							children: "Send copies to Review"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => setPiiAction("normal", true),
							children: "Organize normally"
						})
					]
				})
			]
		})
	}) : null] });
}
function FileCard({ rec, editing, onEdit, onCloseEdit, onDecision }) {
	const [name, setName] = (0, import_react.useState)(rec.proposedName);
	const [folder, setFolder] = (0, import_react.useState)(rec.proposedFolder);
	const conf = rec.ai.confidence;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "rounded-[var(--radius-lg)] border border-border bg-surface p-4 shadow-panel",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-wide text-muted",
						children: "Before"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate font-mono text-sm",
						children: rec.relativePath
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs uppercase tracking-wide text-muted",
						children: "After"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate font-mono text-sm",
						children: rec.userDecision === "ignore" ? "(will not be copied)" : rec.proposedPath
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { children: rec.classification }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, { children: [
								conf,
								"% ",
								conf >= 90 ? "high confidence" : conf >= 60 ? "review" : "low confidence"
							] }),
							rec.pii.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, {
								warn: true,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-3" }), " Possible PII"]
							}) : null,
							rec.duplicateStatus !== "unique" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { children: duplicateLabel(rec.duplicateStatus) }) : null,
							!rec.supported ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								warn: true,
								children: "Unsupported"
							}) : null,
							rec.tags.slice(0, 4).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, { children: ["#", t] }, t))
						]
					}),
					rec.reasons.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 list-disc pl-4 text-sm text-muted",
						children: rec.reasons.slice(0, 4).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: r }, r))
					}) : null,
					rec.pii.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 text-xs text-muted",
						children: rec.pii.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							piiLabel(p.kind),
							": ",
							p.masked,
							" (",
							p.confidence,
							")"
						] }, p.masked + p.kind))
					}) : null
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-1 lg:w-44 lg:flex-col",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
						action: "Accept",
						icon: Check,
						current: rec.userDecision === "accept",
						onClick: () => onDecision("accept")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
						action: "Edit",
						icon: Pencil,
						current: rec.userDecision === "edit",
						onClick: onEdit
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
						action: "Keep original",
						current: rec.userDecision === "keepOriginal",
						onClick: () => onDecision("keepOriginal")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
						action: "Reject name",
						current: rec.userDecision === "reject",
						onClick: () => onDecision("reject")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
						action: "Ignore",
						icon: X,
						current: rec.userDecision === "ignore",
						onClick: () => onDecision("ignore")
					})
				]
			})]
		}), editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-4 grid gap-2 border-t border-border pt-4",
			onSubmit: (e) => {
				e.preventDefault();
				onDecision("edit", {
					name,
					folder
				});
				onCloseEdit();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs text-muted",
					children: ["Proposed filename", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "mt-1 h-11 w-full rounded-[var(--radius-sm)] border border-border bg-bg px-3 font-mono text-sm",
						value: name,
						onChange: (e) => setName(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs text-muted",
					children: ["Proposed folder", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "mt-1 h-11 w-full rounded-[var(--radius-sm)] border border-border bg-bg px-3 font-mono text-sm",
						value: folder,
						onChange: (e) => setFolder(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						type: "submit",
						children: "Save"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "secondary",
						type: "button",
						onClick: onCloseEdit,
						children: "Cancel"
					})]
				})
			]
		}) : null]
	});
}
function Chip({ children, warn }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 " + (warn ? "border-warn/40 text-warn" : "border-border text-muted"),
		children
	});
}
function Mini({ action, icon: Icon, current, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: cn("inline-flex h-10 items-center justify-center gap-1 rounded-[var(--radius-sm)] border px-2 text-xs", current ? "border-fg bg-fg text-bg" : "border-border bg-bg hover:bg-surface-2"),
		children: [Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3.5" }) : null, action]
	});
}
function ProgressScreen({ mode }) {
	const progress = useDocuStore((s) => s.progress);
	const paused = useDocuStore((s) => s.paused);
	const pause = useDocuStore((s) => s.pause);
	const resume = useDocuStore((s) => s.resume);
	const cancel = useDocuStore((s) => s.cancel);
	const total = progress?.total ?? useDocuStore.getState().incoming.length;
	const processed = progress?.processed ?? 0;
	const pct = total ? Math.round(processed / total * 100) : 8;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex min-h-[calc(100dvh-3.5rem)] max-w-xl flex-col justify-center px-4 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs uppercase tracking-[0.2em] text-muted",
				children: mode === "analyzing" ? "Understanding files" : "Creating organized copy"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl",
				children: paused ? "Paused" : mode === "analyzing" ? "Reading documents" : "Copying safely"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-muted",
				children: ["Originals are not being changed. ", progress?.stage ?? "Starting…"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-2 overflow-hidden rounded-full bg-surface-2",
					role: "progressbar",
					"aria-valuemin": 0,
					"aria-valuemax": 100,
					"aria-valuenow": pct,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full bg-fg transition-[width] duration-[var(--motion-fast)]",
						style: { width: `${Math.max(4, pct)}%` }
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 grid grid-cols-2 gap-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Processed",
							value: processed
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Remaining",
							value: progress?.remaining ?? total
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Current",
							value: progress?.currentFile || "—",
							wide: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Errors",
							value: progress?.errors ?? 0
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-wrap gap-2",
				children: [mode === "analyzing" ? paused ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: resume,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {}), " Resume"]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "secondary",
					onClick: pause,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {}), " Pause"]
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "danger",
					onClick: () => {
						cancel();
						if (mode === "processing") useDocuStore.setState({ step: "preview" });
						else useDocuStore.setState({ step: "privacy" });
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}), " Cancel"]
				})]
			})
		]
	});
}
function Stat({ label, value, wide }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: wide ? "col-span-2" : "",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "truncate font-mono text-sm tabular-nums",
			children: value
		})]
	});
}
function OptionCard({ selected, title, description, example, onSelect, name, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: cn("flex cursor-pointer flex-col gap-2 rounded-[var(--radius-lg)] border bg-surface p-4 shadow-panel transition-[border-color,background-color] duration-[var(--motion-quick)]", selected ? "border-fg" : "border-border hover:border-border-strong"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-start gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "radio",
				name,
				value,
				checked: selected,
				onChange: onSelect,
				className: "mt-1 size-4 accent-fg"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-sm font-medium",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 block text-sm text-muted",
				children: description
			})] })]
		}), example ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: "rounded-[var(--radius-sm)] bg-surface-2 px-3 py-2 font-mono text-[11px] leading-relaxed text-fg",
			children: example
		}) : null]
	});
}
function OrganizationStep() {
	const settings = useDocuStore((s) => s.settings);
	const patch = useDocuStore((s) => s.patchSettings);
	const next = useDocuStore((s) => s.next);
	const back = useDocuStore((s) => s.back);
	const folderName = useDocuStore((s) => s.folderName);
	const count = useDocuStore((s) => s.incoming.length);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(WizardChrome, {
		current: "organization",
		title: "How should this folder be organized?",
		subtitle: `${count} files from “${folderName}”. Only one primary strategy is used per session. Originals stay untouched.`,
		onBack: back,
		onContinue: next,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3",
			children: [
				{
					value: "streamlined",
					title: "Streamlined",
					description: "Fewer folders, broad categories, faster to browse.",
					example: "Work/\nFinance/\nProjects/\nPersonal/"
				},
				{
					value: "detailed",
					title: "Detailed",
					description: "More subfolders for invoices, reports, contracts, and projects.",
					example: "Finance/Invoices/\nProjects/Active/\nLegal/Contracts/"
				},
				{
					value: "fileType",
					title: "File type",
					description: "Group by Word, Excel, PowerPoint, images, and PDF.",
					example: "Word/\nExcel/\nImages/"
				},
				{
					value: "date",
					title: "Date",
					description: "Group by year, then month or quarter.",
					example: "2026/August/\nor 2026/Q3/"
				},
				{
					value: "aiRecommended",
					title: "SortAI recommended",
					description: "Let on-device analysis propose a structure from document content.",
					example: "Projects/Project_Alpha/\nFinance/Invoices/"
				}
			].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OptionCard, {
				name: "org",
				value: opt.value,
				selected: settings.organization === opt.value,
				title: opt.title,
				description: opt.description,
				example: opt.example,
				onSelect: () => patch({ organization: opt.value })
			}, opt.value))
		}), settings.organization === "date" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
			className: "mt-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, { children: "Date folders" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex h-11 items-center gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "radio",
						name: "dateLayout",
						checked: settings.dateLayout === "yearMonth",
						onChange: () => patch({ dateLayout: "yearMonth" })
					}), "Year / Month"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex h-11 items-center gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "radio",
						name: "dateLayout",
						checked: settings.dateLayout === "yearQuarter",
						onChange: () => patch({ dateLayout: "yearQuarter" })
					}), "Year / Quarter"]
				})]
			})]
		}) : null]
	});
}
var NAME_STYLES = [
	{
		value: "keep",
		label: "Keep original",
		sample: "Document1.docx"
	},
	{
		value: "title",
		label: "Title Case",
		sample: "Project Alpha Budget.docx"
	},
	{
		value: "snake",
		label: "snake_case",
		sample: "project_alpha_budget.docx"
	},
	{
		value: "kebab",
		label: "kebab-case",
		sample: "project-alpha-budget.docx"
	},
	{
		value: "lower",
		label: "lowercase",
		sample: "project alpha budget.docx"
	},
	{
		value: "upper",
		label: "ALL CAPS",
		sample: "PROJECT ALPHA BUDGET.DOCX"
	}
];
function NamingStep() {
	const settings = useDocuStore((s) => s.settings);
	const patch = useDocuStore((s) => s.patchSettings);
	const next = useDocuStore((s) => s.next);
	const back = useDocuStore((s) => s.back);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WizardChrome, {
		current: "naming",
		title: "Filename rules",
		subtitle: "SortAI suggests the meaning. These rules only control formatting.",
		onBack: back,
		onContinue: next,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
					hint: "SortAI still proposes a semantic name. This setting controls how that name is written.",
					children: "File naming"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid gap-2 sm:grid-cols-2",
					children: NAME_STYLES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex h-12 items-center justify-between gap-3 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "radio",
								name: "fileNaming",
								checked: settings.fileNaming === s.value,
								onChange: () => patch({ fileNaming: s.value })
							}), s.label]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate font-mono text-[11px] text-muted",
							children: s.sample
						})]
					}, s.value))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, { children: "Folder naming" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid gap-2 sm:grid-cols-3",
					children: NAME_STYLES.filter((s) => s.value !== "keep").concat({
						value: "keep",
						label: "Keep original",
						sample: ""
					}).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex h-11 items-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							name: "folderNaming",
							checked: settings.folderNaming === s.value,
							onChange: () => patch({ folderNaming: s.value })
						}), s.label]
					}, s.value))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
					hint: "When several dates exist, DocuSort records which one was used.",
					children: "Date in filename"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid gap-2 sm:grid-cols-2",
					children: [
						["none", "No date"],
						["prefix", "Prefix  2026-09-24_budget.xlsx"],
						["suffix", "Suffix  budget_2026-09-24.xlsx"],
						["monthYear", "Month-year  budget_sep_2026.xlsx"]
					].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex h-11 items-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							name: "datePlace",
							checked: settings.datePlacement === value,
							onChange: () => patch({ datePlacement: value })
						}), label]
					}, value))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex flex-col gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, { children: "Numbering" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3",
							value: settings.numbering,
							onChange: (e) => patch({ numbering: e.target.value }),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "disabled",
									children: "Disabled"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "sequential",
									children: "Sequential 0001_…"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "category",
									children: "Category FIN-0001"
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex flex-col gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, { children: "Max filename length" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 24,
							max: 120,
							className: "h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3",
							value: settings.maxFilenameLength,
							onChange: (e) => patch({ maxFilenameLength: Number(e.target.value) })
						})]
					})]
				})
			]
		})
	});
}
function AiStep() {
	const settings = useDocuStore((s) => s.settings);
	const patch = useDocuStore((s) => s.patchSettings);
	const next = useDocuStore((s) => s.next);
	const back = useDocuStore((s) => s.back);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WizardChrome, {
		current: "ai",
		title: "SortAI",
		subtitle: "On-device document understanding. SortAI never uploads files and cannot change originals.",
		onBack: back,
		onContinue: next,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-start justify-between gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex items-center gap-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
							hint: "Allows SortAI to analyze readable document content and recommend meaningful filenames, categories, and tags. Processing occurs locally.",
							children: "AI content analysis"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-muted",
						children: "Reads supported documents, proposes names and folders, and explains why."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						className: "mt-1 size-5 accent-fg",
						checked: settings.sortAiEnabled,
						onChange: (e) => patch({ sortAiEnabled: e.target.checked })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex flex-col gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
							hint: "90–100% can be pre-accepted. You still review everything before files are copied.",
							children: "Auto-accept threshold"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 50,
							max: 100,
							className: "h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3",
							value: settings.autoAcceptThreshold,
							disabled: !settings.sortAiEnabled,
							onChange: (e) => patch({ autoAcceptThreshold: Number(e.target.value) })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex flex-col gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
							hint: "Below this score, files go to Review/ unless you override them.",
							children: "Review threshold"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 0,
							max: 89,
							className: "h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3",
							value: settings.reviewThreshold,
							disabled: !settings.sortAiEnabled,
							onChange: (e) => patch({ reviewThreshold: Number(e.target.value) })
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
					hint: "Deeper analysis takes longer. Quick scan uses names and types only.",
					children: "Performance mode"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid gap-2",
					children: [
						[
							"quick",
							"Quick scan",
							"Filename, type, size, basic metadata"
						],
						[
							"standard",
							"Standard",
							"Content extraction, hashing, PII, classification, SortAI"
						],
						[
							"deep",
							"Deep analysis",
							"Full content, related documents, extra duplicate signals"
						]
					].map(([value, title, body]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-start gap-3 rounded-[var(--radius-md)] border border-border bg-surface p-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							name: "perf",
							className: "mt-1",
							checked: settings.performance === value,
							onChange: () => patch({ performance: value })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-muted",
							children: body
						})] })]
					}, value))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-[var(--radius-md)] border border-border bg-surface-2 px-3 py-2 text-sm text-muted",
					children: "If SortAI cannot read a file, organization continues with metadata and naming rules. AI is an enhancement, not a single point of failure."
				})
			]
		})
	});
}
function PrivacyStep() {
	const settings = useDocuStore((s) => s.settings);
	const patch = useDocuStore((s) => s.patchSettings);
	const startAnalyze = useDocuStore((s) => s.startAnalyze);
	const back = useDocuStore((s) => s.back);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(WizardChrome, {
		current: "privacy",
		title: "Privacy and safety",
		subtitle: "Possible sensitive information is flagged with uncertainty. Values are masked in reports.",
		onBack: back,
		onContinue: startAnalyze,
		continueLabel: "Analyze files",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
						title: "Detect possible PII",
						body: "Pattern matching for SSNs, cards, emails, phones, and similar. Never claimed as confirmed.",
						checked: settings.piiDetection,
						onChange: (v) => patch({ piiDetection: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
						title: "Detect duplicates",
						body: "SHA-256 hashing plus filename comparison. Exact copies go to Duplicates/.",
						checked: settings.duplicateDetection,
						onChange: (v) => patch({ duplicateDetection: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
						title: "File integrity hashes",
						body: "Record original SHA-256 so the organized copy can be verified.",
						checked: settings.hashing,
						onChange: (v) => patch({ hashing: v })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, { children: "If possible sensitive information is found" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid gap-2",
					children: [
						["secure", "Move copies to Possible_PII"],
						["review", "Send copies to Review"],
						["normal", "Organize normally (still flag in the manifest)"]
					].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex h-11 items-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							name: "piiAction",
							checked: settings.piiDefaultAction === value,
							onChange: () => patch({ piiDefaultAction: value })
						}), label]
					}, value))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-sm text-muted",
				children: "DocuSort will never delete, overwrite, rename, or move the files you dropped. The next step is a dry-run preview."
			})
		]
	});
}
function ToggleRow({ title, body, checked, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex items-start justify-between gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-medium",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mt-1 block text-sm text-muted",
			children: body
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "checkbox",
			className: "mt-1 size-5 accent-fg",
			checked,
			onChange: (e) => onChange(e.target.checked)
		})]
	});
}
function Home() {
	const step = useDocuStore((s) => s.step);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		step === "home" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeScreen, {}) : null,
		step === "organization" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrganizationStep, {}) : null,
		step === "naming" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NamingStep, {}) : null,
		step === "ai" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiStep, {}) : null,
		step === "privacy" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrivacyStep, {}) : null,
		step === "analyzing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressScreen, { mode: "analyzing" }) : null,
		step === "preview" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewScreen, {}) : null,
		step === "processing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressScreen, { mode: "processing" }) : null,
		step === "complete" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompleteScreen, {}) : null,
		step === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorScreen, {}) : null
	] });
}
//#endregion
export { Home as component };
