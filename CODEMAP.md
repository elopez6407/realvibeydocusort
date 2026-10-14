# Code Map

DocuSort is a local-first desktop application. The main workflow runs in the renderer; Electron provides desktop integration, OCR workers, and update handling.

## Application Source

- `src/routes/`: TanStack Router pages. `index.tsx` hosts the organize workflow; `history.tsx`, `settings.tsx`, and `about.tsx` provide the supporting views. `__root.tsx` sets up the shared document, theme, and notifications.
- `src/components/`: App shell, reusable controls, and workflow screens grouped under `screens/`.
- `src/lib/docusort/`: Core document workflow: scanning, extraction/OCR, classification, metadata, duplicate detection, privacy checks, naming, organization, reports, and persistent UI state. Most domain tests live beside this code.
- `src/lib/utils.ts` and `src/lib/error-component.tsx`: Shared UI utilities and route-level error display.
- `src/styles.css`: Global design tokens and application styles.
- `src/routeTree.gen.ts`: Generated route registry. Edit route files, not this generated file.

## Desktop and Assets

- `desktop/main.cjs`: Electron main process, local service lifecycle, Ollama integration, and IPC.
- `desktop/preload.cjs`: Narrow IPC API exposed to the renderer.
- `desktop/ocr.cjs`: Desktop OCR worker setup.
- `desktop/updater.cjs`: Release update configuration.
- `installers/`: Windows and Linux Ollama installation helpers and installer documentation.
- `public/`: Static assets served by the app, including the favicon and share card.

## Build and Quality

- `scripts/build-desktop.mjs`: Builds the server bundle needed by packaged desktop releases.
- `scripts/ocr.test.mjs`, `scripts/updater.test.mjs`, and `scripts/uninstaller.test.mjs`: Desktop behavior tests.
- `scripts/browser-smoke.mjs` and `scripts/browser-smoke-verdict.mjs`: Desktop/mobile browser smoke capture and verdict comparison.
- `scripts/brand-check.mjs`, `scripts/og-site.mjs`, and `.github/skills/og/`: Share-card metadata checks and their authoring guidance.
- `scripts/preview.mjs`: Starts or stops the local built-output preview; `scripts/preview.test.mjs` tests its process and port handling.
- Other scripts under `scripts/` support atomic asset writes and environment-safe desktop builds.

## Project Configuration and Documentation

- `package.json`: Commands and runtime/development dependencies.
- `vite.config.ts`, `tsconfig.json`, and `eslint.config.mjs`: Build, type, and lint configuration.
- `.github/workflows/`: GitHub Actions release automation.
- `README.md`: User installation and operation guide.
- `CHANGELOG.md`, `DESKTOP_RELEASES.md`, `ERROR_CODES.md`, `PROJECT_HISTORY.md`, and `ROADMAP.md`: Release, troubleshooting, and project records.
- `scripts/THIRD_PARTY_NOTICES.txt`: Third-party component notices.

## Common Commands

- `npm run dev`: Start the development server.
- `npm test`: Run script and document-workflow tests.
- `npm run typecheck`: Check TypeScript.
- `npm run lint`: Run ESLint.
- `npm run build`: Build the web/server bundle.
- `npm run desktop:package:linux` or `npm run desktop:package:windows`: Package a desktop release.
