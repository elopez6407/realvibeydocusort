# DocuSort

DocuSort is a local-first document organizer for Ubuntu Linux and Windows 11. It scans a selected folder, suggests categories, filenames, and tags, lets you review those suggestions, and creates a separate ZIP copy. It does not move, rename, overwrite, or delete the original files.

## Is SortAI a true LLM?

Yes, in the desktop app when Ollama is installed, running, and the selected model is available. The default model is `qwen2.5:3b`. SortAI sends the filename and up to 20,000 characters of extracted document text to that local model and asks it for structured suggestions: a filename stem, category, tags, confidence estimate, reasons, document type, related project, and date. The result is validated against DocuSort's category list and field limits before it is used.

This is a single-turn LLM analyzer, not an autonomous agent framework: it does not plan multiple steps or call tools. It has no cloud-model integration. On a regular browser tab the Electron bridge is not available, so analysis uses the built-in rule-based analyzer. If Ollama is unavailable or the configured model is missing, desktop analysis also falls back to those rules and adds a reason to the file review.

The fallback analyzer uses deterministic TypeScript rules and heuristics, including:

- Keyword matching against a built-in document-category taxonomy.
- Pattern matching for document types, dates, project names, and likely title lines.
- Frequent-term counting to suggest descriptive tags.
- A heuristic confidence score and explanations based on the signals it found.
- A basic safeguard that treats some instruction-like text as document data rather than commands.

Rule-based fallback recommendations are deterministic. LLM recommendations can vary and may contain mistakes; the model's confidence estimate is not a calibrated probability. Review proposed names, folders, tags, and sensitive-information flags before accepting the results.

LLM requests go only to Ollama at `127.0.0.1:11434`. Document content is not sent to DocuSort's server or a hosted model provider. Ollama must be installed on each user's computer. The model is stored by Ollama outside the app installation, so DocuSort updates do not download model weights again. Supported text extraction currently includes DOCX, PPTX, XLSX, TXT, CSV, Markdown, JSON, XML, HTML, and log files. PDF files are recognized, but a dedicated PDF text extractor is not included. Image OCR is not included.

## How Desktop Mode Works

The desktop app uses Electron to open a window and starts the bundled Nitro/Node server on a loopback address on the same computer. The app's interface and document analysis run locally; the server serves the bundled app and is not a shared cloud processing service. The original files remain untouched, and the organized output is downloaded as a ZIP.

Settings, profiles, and history are stored in that user's local app storage. They are not shared across computers. An internet connection is not required to launch the installed app or process files after Ollama and the model have been installed. Internet is needed to download the installer, install Ollama/model updates, and check for DocuSort updates.

## Languages and Main Technologies

- **TypeScript and TSX:** application logic, data types, React screens, and document processing.
- **JavaScript:** Node build and utility scripts, plus the Electron CommonJS main process.
- **CSS:** Tailwind CSS v4 and the app's theme and motion styles.
- **SQL:** optional database migrations used by server-side account/data features; the core file-sorting flow does not require a hosted database.
- **YAML:** GitHub Actions release workflow.
- **Markdown:** project documentation.

Main libraries and tools include React, TanStack Start and Router, Vite, Nitro, Zustand, JSZip, Electron, electron-builder, and electron-updater.

## Install a Release

Release installers are published on the [GitHub Releases page](https://github.com/elopez6407/realvibeydocusort/releases). Download the asset for your operating system:

### Ubuntu Linux

1. Download the `DocuSort-<version>-x86_64.AppImage` file.
2. In a terminal, go to the download folder and allow it to run:

   ```bash
   chmod +x DocuSort-*-x86_64.AppImage
   ./DocuSort-*-x86_64.AppImage
   ```

If Ubuntu reports that FUSE is unavailable, install the AppImage runtime dependency for your Ubuntu version (commonly `libfuse2`) and try again.

### Windows 11

1. Download `DocuSort-Setup-<version>-x64.exe` from Releases.
2. Run the installer and follow its prompts.

The installer is not currently code-signed. Windows SmartScreen may show a warning; users should install only a release they trust.

## Install the Local LLM

Each user installs Ollama and downloads the model once. Use Ollama's official installer for [Ubuntu/Linux](https://ollama.com/download/linux) or [Windows](https://ollama.com/download/windows), then open a terminal and run:

```bash
ollama pull qwen2.5:3b
```

Keep Ollama running while using SortAI. Open DocuSort Settings, enable **Use Ollama for document analysis**, enter the installed model name (`qwen2.5:3b` by default), and select **Check Ollama**. A different Ollama model can be used by entering its exact model name, provided it supports Ollama's structured JSON output.

The model is several gigabytes depending on its quantization. A smaller quantized model uses less memory but may produce weaker suggestions. Check the model's Ollama library page and the computer's available RAM/storage before choosing a larger model. In the browser-only web version, Ollama integration is not available; it uses the built-in rule-based analyzer.

## Run from Source

Install Node.js 22 and Git, then clone the repository:

```bash
git clone https://github.com/elopez6407/realvibeydocusort.git
cd realvibeydocusort
npm ci
```

Run the browser development app at `http://localhost:8080/`:

```bash
npm run dev
```

To test the Electron shell during development, leave the Vite server running and run this in a second terminal:

```bash
npm run desktop:dev
```

## Build an Installer Locally

Build on the operating system you are targeting. The GitHub Actions workflow builds both platforms on their native runners.

On Ubuntu:

```bash
npm ci
npm run desktop:package:linux
```

On Windows PowerShell:

```powershell
npm ci
npm run desktop:package:windows
```

Installers and updater metadata are written to `release/`. The generated AppImage and installer are large because each bundles the desktop runtime and local app server.

## Updates and Releases

Electron checks GitHub Releases for updates when the installed app starts. When an update is downloaded, the app asks whether to restart and install it. The update check requires internet; the app remains usable offline between updates.

To publish an update:

1. Increment `version` in `package.json` (for example, from `1.1.0` to `1.1.1`).
2. Commit and push the changes to `main`.
3. Create and push a matching version tag:

   ```bash
   git tag -a v1.1.1 -m "DocuSort desktop 1.1.1"
   git push origin v1.1.1
   ```

The `Desktop Release` GitHub Actions workflow builds an Ubuntu AppImage and a Windows installer, then attaches them and their update metadata to a GitHub Release. The tag must match the package version. Users need access to the repository to download private releases. The automatic updater is configured for GitHub Releases; private-repository update access requires additional authenticated update hosting and should not be implemented by embedding a personal access token in the app.

Ollama and model downloads are separate from GitHub releases. Users keep their installed model when DocuSort is updated, unless they remove it from Ollama themselves.

## Checks

```bash
npm run typecheck
node --experimental-strip-types --test src/lib/docusort/engine.test.ts
npm audit
```