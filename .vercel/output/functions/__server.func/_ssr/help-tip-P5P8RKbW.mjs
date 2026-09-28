import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { g as CircleHelp } from "../_libs/lucide-react.mjs";
import { a as Trigger, i as Root3, n as Portal, r as Provider, t as Content2 } from "../_libs/@radix-ui/react-tooltip+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/help-tip-P5P8RKbW.js
var import_jsx_runtime = require_jsx_runtime();
function HelpTip({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Provider, {
		delayDuration: 150,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Root3, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "inline-flex size-7 items-center justify-center rounded-[var(--radius-sm)] text-muted hover:bg-surface-2 hover:text-fg",
				"aria-label": `About ${title}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleHelp, { className: "size-4" })
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Content2, {
			side: "top",
			sideOffset: 8,
			className: "z-50 max-w-xs rounded-[var(--radius-md)] border border-border bg-surface px-3 py-2 text-xs leading-relaxed text-fg shadow-panel",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-1 font-medium",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted",
				children
			})]
		}) })] })
	});
}
function FieldLabel({ children, hint, hintTitle }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm font-medium",
			children
		}), hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HelpTip, {
			title: hintTitle ?? children,
			children: hint
		}) : null]
	});
}
//#endregion
export { FieldLabel as t };
