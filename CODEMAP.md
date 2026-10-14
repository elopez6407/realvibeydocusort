# Code Map

This guide explains what each code file does, where to find it, and what it may affect. Start with the task you have in mind; you do not need to read every file first.

## How The Main Workflow Fits Together

1. `src/components/screens/home-screen.tsx` lets a person choose a folder. `src/lib/docusort/scan-folder.ts` gathers the selected files.
2. `src/components/screens/setup-steps.tsx` shows choices for folder layout, file names, and analysis.
3. `src/lib/docusort/store.ts` remembers the current step and choices, starts the work, and saves settings, profiles, and recent history on this computer.
4. `src/lib/docusort/pipeline.ts` coordinates document analysis. It uses smaller files for reading text, making suggestions, finding duplicates, and checking sensitive information.
5. `src/components/screens/preview-screen.tsx` shows suggestions and lets the person search, edit, accept, or reject them.
6. `src/lib/docusort/output.ts` prepares the separate organized copy and its reports. It does not change the original files.

## What To Change

| If you want to change... | Start here | What it may affect |
| --- | --- | --- |
| The order of the main steps | `src/routes/index.tsx` and `src/lib/docusort/store.ts` | The path through the whole organizing process. |
| Words, buttons, or layout on a screen | The matching file under `src/components/screens/` | What people see and can do on that screen. Shared controls are under `src/components/`. |
| What details are read from files | `src/lib/docusort/extract.ts`, `pdf-extract.ts`, or `desktop/ocr.cjs` | The information available to later analysis and suggestions. |
| Suggested names, categories, or folders | `classify.ts`, `naming.ts`, `organize.ts`, or `pipeline.ts` under `src/lib/docusort/` | The proposals shown for files. Check related tests before changing rules. |
| Duplicate or sensitive-information checks | `duplicates.ts` or `pii.ts` under `src/lib/docusort/` | Which files are flagged for review or special handling. |
| The organized copy or reports | `src/lib/docusort/output.ts` | The files and reports created at the end. Test carefully to protect original files. |
| A setting | `src/routes/settings.tsx` or `setup-steps.tsx`, then `src/lib/docusort/types.ts` | Where the choice appears, how it is saved, and whether it changes the analysis. More than one file may need an update. |
| Desktop OCR or local Ollama | `desktop/ocr.cjs`, `desktop/preload.cjs`, and `src/lib/docusort/local-llm.ts` | How the screen requests work from the desktop program. The request and reply must continue to match. |
| Colors, spacing, or general appearance | `src/styles.css` | The appearance of many or all screens. |

## Source File Guide

The list below covers the project's source code, tests, build scripts, and configuration files. A test checks the behavior of a feature. A `.tsx` file usually describes a screen or visible control; `.ts` files usually contain app rules or data handling; `.cjs` files run in the desktop program.

### App Pages And Shared Screen Parts

| File | What it does |
| --- | --- |
| `src/router.tsx` | Connects the app's pages to the page system. |
| `src/routeTree.gen.ts` | Automatically generated list of pages. Change page files, not this generated file. |
| `src/routes/__root.tsx` | Sets up the shared page frame, theme, and notifications. |
| `src/routes/index.tsx` | Shows the correct main workflow screen for the current step. |
| `src/routes/about.tsx` | Shows app information and version details. |
| `src/routes/history.tsx` | Shows saved summaries of completed organizing sessions. |
| `src/routes/settings.tsx` | Shows appearance, analysis, and other app settings. |
| `src/components/app-shell.tsx` | Provides the shared frame around app pages. |
| `src/components/help-tip.tsx` | Provides field labels and small help explanations. |
| `src/components/mark.tsx` | Draws the DocuSort mark used in the interface. |
| `src/components/option-card.tsx` | Shows a selectable choice card and optional recommendation label. |
| `src/components/theme-provider.tsx` | Applies the selected light, dark, or high-contrast appearance. |
| `src/components/wizard-chrome.tsx` | Provides shared titles and back/continue controls for workflow steps. |
| `src/components/ui/button.tsx` | Defines reusable button styles and options. |
| `src/components/screens/home-screen.tsx` | Lets the person choose a folder and begin organizing. |
| `src/components/screens/setup-steps.tsx` | Shows organization, file-name, AI, and privacy choices. SortAI moves to the top and is selected for new or unchosen setups when Ollama and its model are ready. |
| `src/components/screens/progress-screen.tsx` | Shows progress while files are analyzed or copied. |
| `src/components/screens/preview-screen.tsx` | Shows suggestions and review controls before creating the copy. |
| `src/components/screens/complete-screen.tsx` | Shows finished results and download controls. |
| `src/components/screens/error-screen.tsx` | Shows a problem and available recovery action. |

### Document Reading And Organization (`src/lib/docusort/`)

| File | What it does |
| --- | --- |
| `ask.ts` | Finds documents that match a search or question. |
| `ask.test.ts` | Checks document search and question matching. |
| `classify.ts` | Suggests a document category from its name and readable text. |
| `demo.ts` | Creates sample documents for the demonstration workflow. |
| `document-date.ts` | Finds and compares possible dates in a document or file name. |
| `document-metadata.ts` | Reads or writes supported document properties, such as Office keywords. |
| `document-metadata.test.ts` | Checks document-property handling. |
| `duplicates.ts` | Compares files and marks possible duplicates or versions. |
| `engine.test.ts` | Checks the document-analysis engine and its recommendations. |
| `entities.ts` | Finds clearly labeled details such as invoice numbers and amounts. |
| `entities.test.ts` | Checks which labeled details are found and ignored. |
| `extract.ts` | Chooses how to read text and basic details from supported files. |
| `extract.test.ts` | Checks text reading for supported file types. |
| `hash.ts` | Creates a file fingerprint used to compare exact duplicates. |
| `local-llm.ts` | Requests optional on-device suggestions from Ollama and handles its status. |
| `naming.ts` | Applies the chosen style to proposed file and folder names. |
| `ocr.test.ts` | Checks image and scanned-document text-recognition behavior. |
| `organize.ts` | Chooses destination folders and handles special review folders. |
| `organize.test.ts` | Checks folder and organization choices. |
| `output.ts` | Builds the separate organized copy, summary, and audit information. |
| `paths.ts` | Cleans proposed paths and prevents name collisions. |
| `pdf-extract.ts` | Reads text from PDFs and sends scanned pages for text recognition when needed. |
| `pdf-extract.test.ts` | Checks PDF text extraction and scan handling. |
| `pii.ts` | Looks for possible sensitive information and masks values in warnings. |
| `pipeline.ts` | Runs analysis steps in order and combines their results. Changes here can affect most suggestions. |
| `progress.ts` | Summarizes how many files were analyzed, skipped, or left unfinished. |
| `progress.test.ts` | Checks progress counts and summaries. |
| `reports.ts` | Creates the reports included with results. |
| `rules.ts` | Provides cautious built-in analysis when optional AI is off or unavailable. |
| `scan-folder.ts` | Collects files chosen through the folder picker or drag-and-drop. |
| `sortai.ts` | Makes built-in SortAI suggestions from document text and file details. |
| `store.ts` | Connects screen actions to analysis and output, saves settings, profiles, and recent history, and protects a person's organization choice from automatic changes. |
| `store.test.ts` | Checks automatic SortAI recommendations and preservation of chosen strategies. |
| `summary.ts` | Creates a short description of a document. |
| `summary.test.ts` | Checks document summaries. |
| `types.ts` | Describes data shared between document features. Changes may require updates in several files. |

### Other App Support

| File | What it does |
| --- | --- |
| `src/lib/error-component.tsx` | Shows a shared error page when a page cannot load. |
| `src/lib/utils.ts` | Holds small helpers used by screen components. |
| `src/lib/og/site.json` | Stores title and link-preview details; it is data, not app behavior. |
| `src/styles.css` | Sets global colors, text styles, spacing, and screen appearance. |

### Desktop Program And Installers

| File | What it does |
| --- | --- |
| `desktop/main.cjs` | Starts the desktop window, manages local services and Ollama, and handles requests from the screen. |
| `desktop/preload.cjs` | Exposes a small approved set of desktop features to the screen. |
| `desktop/ocr.cjs` | Runs local text recognition for images. |
| `desktop/updater.cjs` | Checks for app updates and asks before installing them. |
| `installers/linux/install-ollama.sh` | Helps install Ollama on supported Linux systems. |
| `installers/windows/install-ollama.ps1` | Helps install Ollama on Windows. |
| `installers/windows/ollama-nsis.nsh` | Adds Ollama setup choices to the Windows installer. |
| `startup.sh` | Starts DocuSort from the project during development. |

### Build, Test, And Project Settings

| File | What it does |
| --- | --- |
| `.github/workflows/desktop-release.yml` | Tells GitHub how to build and publish desktop releases. |
| `scripts/build-desktop.mjs` | Prepares server files for desktop packaging. |
| `scripts/ocr.test.mjs` | Checks desktop OCR behavior. |
| `scripts/updater.test.mjs` | Checks update prompts and failure handling. |
| `scripts/uninstaller.test.mjs` | Checks what the Windows uninstaller removes or keeps. |
| `scripts/browser-smoke.mjs` | Opens the app at desktop and mobile sizes and records problems. |
| `scripts/browser-guard.mjs` | Restricts the pages and file locations browser checks can use. |
| `scripts/browser-smoke-verdict.mjs` | Compares browser-check results and decides whether the check passed. |
| `scripts/browser-smoke-verdict.test.mjs` | Checks browser-check comparison and result rules. |
| `scripts/brand-check.mjs` | Checks that link-preview images and their settings are present and usable. |
| `scripts/brand-check.test.mjs` | Checks link-preview image rules and messages. |
| `scripts/og-site.mjs` | Reads and checks the link-preview settings file. |
| `scripts/preview.mjs` | Starts or stops a local preview of a completed build. |
| `scripts/preview.test.mjs` | Checks preview start, stop, and process handling. |
| `scripts/write-atomic.mjs` | Safely replaces an asset file without leaving a half-written result. |
| `scripts/write-atomic.test.mjs` | Checks safe asset replacement. |
| `scripts/THIRD_PARTY_NOTICES.txt` | Lists notices for software included in DocuSort. |
| `package.json` | Lists project commands and software the project uses. |
| `package-lock.json` | Records exact software versions for repeatable installs; normally update it with npm, not by hand. |
| `vite.config.ts` | Configures the development server and production build. |
| `tsconfig.json` | Sets the TypeScript checks used by the project. |
| `eslint.config.mjs` | Sets automatic code-quality rules. |
| `.prettierrc` | Sets automatic code-formatting preferences. |

## How To Make A Change

1. Find the closest file in the list above. To change visible wording, search for the words shown on screen.
2. Change the file that owns the behavior. A screen controls what people see; document-processing files control what happens to selected files.
3. Check nearby tests and update them when behavior changes. Tests are automatic checks that help catch breakages.
4. Run `npm test`, `npm run typecheck`, and `npm run lint`.
5. Run `npm run dev` and try the change. For analysis or output changes, use sample files and confirm the originals remain untouched.

Changes to `types.ts`, `pipeline.ts`, `store.ts`, or `output.ts` can affect several screens. Check those screens and the related tests too.

## Useful Commands

- `npm run dev`: Start a local copy of the app for testing changes.
- `npm test`: Run automatic feature checks.
- `npm run typecheck`: Check that code uses the expected kinds of values.
- `npm run lint`: Check for common problems and inconsistent formatting.
- `npm run build`: Prepare app files for a release.
- `npm run desktop:package:linux` or `npm run desktop:package:windows`: Make a desktop installer.
