import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { d as useDocuStore, n as AppShell, r as Button, s as downloadText } from "./app-shell-CTkQbRyM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/history-CcXvzaI0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HistoryPage() {
	const history = useDocuStore((s) => s.history);
	const [open, setOpen] = (0, import_react.useState)(null);
	const entry = history.find((h) => h.id === open);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "History",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-3xl px-4 py-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "text-ink underline-offset-2 hover:underline",
						children: "Home"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 font-display text-4xl",
					children: "Processing history"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-muted",
					children: "Local only. Open a past manifest without exposing original files."
				}),
				history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-10 rounded-[var(--radius-lg)] border border-border bg-surface p-6 text-sm text-muted",
					children: "No sessions yet. Process a folder to record a manifest, summary, and audit log here."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-8 grid gap-3",
					children: history.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-[var(--radius-lg)] border border-border bg-surface p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: new Date(h.finishedAt).toLocaleString(void 0, {
									dateStyle: "long",
									timeStyle: "short"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [
									h.fileCount,
									" files · ",
									h.strategy,
									" · ",
									h.pii,
									" possible PII · ",
									h.status
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "secondary",
									onClick: () => setOpen(h.id),
									children: "View manifest"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => downloadText(h.summary, "DocuSort_Summary.txt"),
									children: "Summary"
								})]
							})
						]
					}, h.id))
				}),
				entry ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 flex items-center justify-center bg-fg/40 p-4",
					role: "dialog",
					"aria-modal": true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex max-h-[85dvh] w-full max-w-3xl flex-col rounded-[var(--radius-xl)] border border-border bg-surface",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-border px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-medium",
								children: ["Manifest · ", entry.folderName]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => setOpen(null),
								children: "Close"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "overflow-auto p-4 text-xs",
							children: entry.manifest
						})]
					})
				}) : null
			]
		})
	});
}
//#endregion
export { HistoryPage as component };
