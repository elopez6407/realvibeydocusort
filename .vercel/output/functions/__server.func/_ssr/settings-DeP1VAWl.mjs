import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as useTheme } from "./router-DVpFuuT6.mjs";
import { d as useDocuStore, n as AppShell, r as Button, s as downloadText, t as ALL_CATEGORIES } from "./app-shell-CTkQbRyM.mjs";
import { t as FieldLabel } from "./help-tip-P5P8RKbW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-DeP1VAWl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SettingsPage() {
	const settings = useDocuStore((s) => s.settings);
	const patch = useDocuStore((s) => s.patchSettings);
	const profiles = useDocuStore((s) => s.profiles);
	const applyProfile = useDocuStore((s) => s.applyProfile);
	const saveProfile = useDocuStore((s) => s.saveProfile);
	const deleteProfile = useDocuStore((s) => s.deleteProfile);
	const exportProfile = useDocuStore((s) => s.exportProfile);
	const importProfile = useDocuStore((s) => s.importProfile);
	const { theme, setTheme, scale, setScale } = useTheme();
	const [profileName, setProfileName] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("");
	const [rule, setRule] = (0, import_react.useState)({
		name: "",
		category: "Finance",
		enabled: true
	});
	const importRef = (0, import_react.useRef)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Settings",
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
					children: "Settings"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-muted",
					children: "Advanced controls stay here so the main workflow stays simple."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					title: "Appearance",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex flex-col gap-2 text-sm",
						children: ["Theme", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3",
							value: theme,
							onChange: (e) => {
								const t = e.target.value;
								setTheme(t);
								patch({ theme: t });
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "system",
									children: "System default"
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
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 flex flex-col gap-2 text-sm",
						children: ["Interface scale", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3",
							value: scale,
							onChange: (e) => {
								const s = e.target.value;
								setScale(s);
								patch({ scale: s });
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "90",
									children: "90%"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "100",
									children: "100%"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "110",
									children: "110%"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "125",
									children: "125%"
								})
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					title: "Profiles",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-3 text-sm text-muted",
							children: "Save an organization setup and reuse it. Profile → folder → review → process."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "grid gap-2",
							children: profiles.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-md)] border border-border bg-surface px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium",
									children: p.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex flex-wrap gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "secondary",
											onClick: () => applyProfile(p.id),
											children: "Apply"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "ghost",
											onClick: () => downloadText(exportProfile(p.id), "DocuSort_Profile.json", "application/json"),
											children: "Export"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "danger",
											onClick: () => deleteProfile(p.id),
											children: "Delete"
										})
									]
								})]
							}, p.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-col gap-2 sm:flex-row",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "h-11 flex-1 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm",
									placeholder: "New profile name",
									value: profileName,
									onChange: (e) => setProfileName(e.target.value)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "secondary",
									disabled: !profileName.trim(),
									onClick: () => {
										saveProfile(profileName.trim());
										setProfileName("");
									},
									children: "Save current as profile"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									onClick: () => importRef.current?.click(),
									children: "Import"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: importRef,
									type: "file",
									accept: "application/json",
									className: "sr-only",
									onChange: async (e) => {
										const file = e.target.files?.[0];
										if (!file) return;
										importProfile(await file.text());
										e.target.value = "";
									}
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					title: "Categories",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mb-3 text-sm text-muted",
							children: [
								"Built-in: ",
								ALL_CATEGORIES.join(", "),
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "h-11 flex-1 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm",
								placeholder: "Custom category",
								value: category,
								onChange: (e) => setCategory(e.target.value)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								disabled: !category.trim(),
								onClick: () => {
									patch({ customCategories: [...settings.customCategories, category.trim()] });
									setCategory("");
								},
								children: "Add"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 flex flex-wrap gap-2",
							children: settings.customCategories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "rounded-full border border-border px-3 py-1 text-xs",
								children: c
							}, c))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					title: "Custom rules",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-3 text-sm text-muted",
							children: "Evaluated after scanning and classification. First match wins."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm",
									placeholder: "Rule name",
									value: rule.name ?? "",
									onChange: (e) => setRule({
										...rule,
										name: e.target.value
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm",
									placeholder: "Filename contains, e.g. invoice",
									value: rule.filenameContains ?? "",
									onChange: (e) => setRule({
										...rule,
										filenameContains: e.target.value
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm",
									placeholder: "Extension, e.g. xlsx",
									value: rule.extension ?? "",
									onChange: (e) => setRule({
										...rule,
										extension: e.target.value
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm",
									placeholder: "Category path",
									value: rule.category ?? "",
									onChange: (e) => setRule({
										...rule,
										category: e.target.value
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "mt-3",
							variant: "secondary",
							disabled: !rule.name || !rule.category,
							onClick: () => {
								const next = {
									id: `r_${Date.now()}`,
									enabled: true,
									name: rule.name,
									category: rule.category,
									filenameContains: rule.filenameContains,
									extension: rule.extension
								};
								patch({ customRules: [...settings.customRules, next] });
								setRule({
									name: "",
									category: "Finance",
									enabled: true
								});
							},
							children: "Add rule"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 grid gap-2",
							children: settings.customRules.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center justify-between rounded-[var(--radius-md)] border border-border bg-surface px-3 py-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									r.name,
									" → ",
									r.category
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => patch({ customRules: settings.customRules.filter((x) => x.id !== r.id) }),
									children: "Remove"
								})]
							}, r.id))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					title: "Resources",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-sm",
								children: ["CPU", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: "mt-1 h-11 w-full rounded-[var(--radius-md)] border border-border bg-surface px-3",
									value: settings.cpu,
									onChange: (e) => patch({ cpu: e.target.value }),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "low",
											children: "Low"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "balanced",
											children: "Balanced"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "maximum",
											children: "Maximum"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-sm",
								children: ["Memory", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: "mt-1 h-11 w-full rounded-[var(--radius-md)] border border-border bg-surface px-3",
									value: settings.memory,
									onChange: (e) => patch({ memory: e.target.value }),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "conservative",
											children: "Conservative"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "balanced",
											children: "Balanced"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "maximum",
											children: "Maximum"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-sm",
								children: ["Threads", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 1,
									max: 16,
									className: "mt-1 h-11 w-full rounded-[var(--radius-md)] border border-border bg-surface px-3",
									value: settings.threads,
									onChange: (e) => patch({ threads: Number(e.target.value) })
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					title: "Advanced",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center justify-between gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
							hint: "Verbose diagnostics stay in the session. Never logs full document contents or unmasked PII.",
							children: "Developer mode"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							className: "size-5 accent-fg",
							checked: settings.developerMode,
							onChange: (e) => patch({ developerMode: e.target.checked })
						})]
					}), settings.developerMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 font-mono text-xs text-muted",
						children: [
							"Version 1.0.0 · engine local · hashing ",
							settings.hashing ? "on" : "off",
							" · SortAI",
							" ",
							settings.sortAiEnabled ? "on" : "off"
						]
					}) : null]
				})
			]
		})
	});
}
function Section({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-10 border-t border-border pt-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-2xl",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children
		})]
	});
}
//#endregion
export { SettingsPage as component };
