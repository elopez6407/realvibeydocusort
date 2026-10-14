# Developer Changelog

This file records implementation details for developers. For a short user-focused summary, see [CHANGELOG.md](./CHANGELOG.md). The complete current file inventory is in [CODEMAP.md](./CODEMAP.md).

## Unreleased

No additional changes recorded yet.

## 1.4.2

### Version

- Updated `package.json`, both root package entries in `package-lock.json`, and `APP_VERSION` in `src/lib/docusort/types.ts` to `1.4.2` so packaged metadata and the in-app version display stay aligned.

### Repository cleanup and documentation

- Removed unused sign-in, connector, database, preview-host, and multiplayer code. These features were not part of the active DocuSort screens or document workflow.
- Removed their supporting files: `src/lib/auth/` (client, server, provider, gate, preview, and test files); `src/lib/app-data/` (connector client, types, login, readiness, and tests); `src/lib/db.ts`; `src/lib/env.server.ts`; `src/components/preview-host-bridge.tsx`; `src/lib/preview-embedder-origin.ts`; `src/lib/preview-host-bridge.ts`; `src/lib/multiplayer/index.ts`; `src/lib/multiplayer/p2p.ts`; and `migrations/auth/0001_auth.sql`.
- Removed integration-only scripts and tests: `scripts/app-env-plugin.mjs`, `scripts/check-auth-invariant.mjs`, `scripts/check-auth-invariant.test.mjs`, `scripts/migrate.mjs`, `scripts/migration-plan.mjs`, `scripts/migration-plan.test.mjs`, `scripts/preview-thumbnail.mjs`, `scripts/sign-out-plan.mjs`, `scripts/sign-out-plan.test.mjs`, `scripts/with-app-env.mjs`, and `scripts/with-app-env.test.mjs`.
- Updated `src/routes/__root.tsx` and `vite.config.ts` to remove integration mounts and build plugins. Updated `package.json` and `package-lock.json` to remove related commands and dependencies.
- Updated `scripts/browser-smoke.mjs` so browser checks no longer depend on auth diagnostics. Updated `scripts/brand-check.mjs`, `scripts/brand-check.test.mjs`, `scripts/write-atomic.mjs`, `scripts/write-atomic.test.mjs`, and `scripts/preview.mjs` to use project-owned documentation and scratch paths.
- Renamed the Open Graph helper to `scripts/og-site.mjs`; moved link-preview guidance into `.github/skills/og/`; removed the local app-environment file.
- Added `CODEMAP.md` with an explanation of every current source, test, build, and configuration file. Added this technical changelog and simplified `CHANGELOG.md` for end users.
- Verification: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` passed for the cleanup. The build reported existing dependency bundler warnings.

### SortAI organization recommendation

- Reordered the organization choices and added a recommendation badge in `src/components/screens/setup-steps.tsx` and `src/components/option-card.tsx`.
- The setup screen checks `getLocalLlmStatus()` and selects `aiRecommended` only when Ollama is installed, running, and has the configured model available. If the check fails, the existing default and built-in rules remain available.
- Added `organizationChoiceMade` and `recommendAiOrganization()` in `src/lib/docusort/store.ts`. Manual choices and applied profiles are persisted and cannot be replaced by a delayed availability check. Older saved preferences are treated as explicit choices.
- Added `src/lib/docusort/store.test.ts` for recommendation, manual-choice, and profile-choice behavior; included it in the `npm test` command in `package.json`.

## 1.4.1

- Added processing resource and session lifecycle handling in `desktop/main.cjs`, `desktop/preload.cjs`, and `src/lib/docusort/local-llm.ts`.
- Updated progress and review displays in `src/components/screens/progress-screen.tsx` and `src/components/screens/preview-screen.tsx`.
- Extended analysis state and status reporting in `src/lib/docusort/store.ts`, `pipeline.ts`, `progress.ts`, and `types.ts`; added `progress.test.ts`.

## 1.4.0

- Added local OCR and update handling in `desktop/ocr.cjs`, `desktop/updater.cjs`, `desktop/main.cjs`, and `desktop/preload.cjs`; added `scripts/ocr.test.mjs` and `scripts/updater.test.mjs`.
- Expanded document processing in `src/lib/docusort/document-date.ts`, `document-metadata.ts`, `entities.ts`, `extract.ts`, `pdf-extract.ts`, `pii.ts`, `pipeline.ts`, `sortai.ts`, and `types.ts`, with nearby tests.
- Updated review, progress, Settings, and About screens under `src/components/screens/` and `src/routes/`.
- Updated Windows setup in `installers/windows/ollama-nsis.nsh` and `package.json`; documented error identifiers in `ERROR_CODES.md`.

## 1.3.0

- Added question-based document search in `src/lib/docusort/ask.ts`, summaries in `summary.ts`, and report generation in `reports.ts`.
- Updated document recommendations and review/search screens in `classify.ts`, `pipeline.ts`, `types.ts`, and `src/components/screens/preview-screen.tsx`.
- Added or extended tests for search, summaries, classification, extraction, and review behavior under `src/lib/docusort/`.

## 1.2.0

- Focused on installation guidance, Settings, About, and processing feedback. The project history records these as usability and local-AI transparency improvements.
- Main code areas include `README.md`, `src/routes/about.tsx`, `src/routes/settings.tsx`, `src/components/screens/progress-screen.tsx`, and `src/lib/docusort/local-llm.ts`.

## 1.1.0

- Added optional local-model analysis in `src/lib/docusort/local-llm.ts`; connected it to the analysis flow in `pipeline.ts` and `store.ts`.
- Added desktop communication in `desktop/main.cjs` and `desktop/preload.cjs`, model settings in `src/routes/settings.tsx`, and analysis tests in `src/lib/docusort/engine.test.ts`.

## 1.0.0

- Added the first Windows and Linux desktop packaging path through `desktop/main.cjs`, `scripts/build-desktop.mjs`, `.github/workflows/desktop-release.yml`, `package.json`, and `vite.config.ts`.
- Added release and installation documentation in `DESKTOP_RELEASES.md`.
