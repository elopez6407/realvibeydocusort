# DocuSort

DocuSort is a local-first desktop application for reviewing and organizing personal documents. It creates a separate organized copy; it does not move, rename, or delete your original files.

DocuSort is distributed for Windows and Linux. The local development page is only a preview of the desktop interface, not a hosted web service.

## What are DocuSort, SortAI, and Ollama?

- **DocuSort** is the application that scans files, prepares suggestions, lets you review them, and creates an organized copy.
- **SortAI** is DocuSort's document-understanding feature. It suggests document names, categories, tags, and summaries.
- **Ollama** is an optional local program that runs an AI model on your computer.
- **The local AI model** is the model Ollama runs. DocuSort sends text extracted from your documents to the local Ollama service for analysis; it does not send the text to a cloud AI provider.

If SortAI and Ollama are enabled and the selected model is available, SortAI uses the local model. If Ollama is stopped, missing, or unavailable, DocuSort continues with cautious built-in rules and sends uncertain classifications to review. You can turn SortAI off in Settings; when it is off, DocuSort does not contact Ollama.

For copied DOCX, XLSX, and PPTX files, DocuSort writes tags to the Office Keywords property, which compatible Windows property handlers may show in File Explorer. Other formats keep tags in DocuSort's results and exported manifest. DocuSort does not rename files to simulate metadata.

## Requirements

### Required for DocuSort

- Windows 11, or a recent 64-bit Linux desktop.
- A folder containing files you want to organize.
- Free disk space for the application and a separate output archive.

### Optional for SortAI with Ollama

- Ollama installed and running on the same computer.
- A downloaded Ollama model. The default model name is `qwen2.5:3b`; model downloads can require several gigabytes of disk space.
- Internet access for the initial Ollama/model download and for checking official DocuSort updates. Document analysis itself stays local.

## Install DocuSort on Windows

1. Open the [official GitHub Releases page](https://github.com/elopez6407/realvibeydocusort/releases).
2. Download the latest `DocuSort-Setup-<version>-x64.exe` installer.
3. Double-click the downloaded installer and follow its prompts. Choose an install folder if asked.
4. Ollama is optional. If the installer asks about it, choose **No** to use DocuSort's cautious local rules instead.
5. Open DocuSort from the Start menu.

If you prefer PowerShell, download the installer in your browser, then run the downloaded file from PowerShell, for example:

```powershell
Start-Process "$HOME\Downloads\DocuSort-Setup-1.4.0-x64.exe"
```

## Install DocuSort on Linux

The published Linux build is an AppImage for 64-bit Linux.

1. Download the latest `DocuSort-<version>-x86_64.AppImage` from the [official GitHub Releases page](https://github.com/elopez6407/realvibeydocusort/releases).
2. Open a terminal in your Downloads folder.
3. Make the file executable and start it:

```bash
chmod +x DocuSort-*-x86_64.AppImage
./DocuSort-*-x86_64.AppImage
```

If Ubuntu says FUSE is missing, install its AppImage runtime dependency and retry:

```bash
sudo apt update
sudo apt install libfuse2
```

The exact FUSE package name can vary by Linux distribution. Use that distribution's package manager if `libfuse2` is not available.

## Optional: install and configure Ollama

### Windows

1. Download and install Ollama from [ollama.com/download](https://ollama.com/download).
2. Start Ollama from the Start menu. It normally runs in the background.
3. Open DocuSort **Settings** and make sure **Enable SortAI analysis** and **Use Ollama as the local SortAI engine** are enabled.
4. Keep the model name as `qwen2.5:3b` or enter a model installed in Ollama.
5. Select **Check Ollama**. If the model is missing, select **Download selected model**.

### Linux

1. Install Ollama using the official Linux instructions at [ollama.com/download/linux](https://ollama.com/download/linux). On supported distributions the official installer can also be run with:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

2. Start the Ollama service using your distribution's service manager. On a systemd distribution:

```bash
sudo systemctl start ollama
```

3. Download the default model:

```bash
ollama pull qwen2.5:3b
```

4. Open DocuSort **Settings**, enable SortAI and its Ollama engine, then select **Check Ollama**.

The small SortAI status indicator in DocuSort shows whether Ollama is detected, running, and has the selected model. Select the indicator to open Settings for more information.

## First use

1. Select a folder or drop it into DocuSort.
2. Choose how you want the separate copy organized.
3. Review names, categories, tags, confidence, and any possible sensitive-information warnings.
4. Keep, edit, or reject individual suggestions.
5. Process the files and download the organized copy.

If confidence is low, DocuSort routes the file to **Needs Review** rather than guessing. Exact duplicates are identified for review; DocuSort does not delete them. Always review the proposed output before using it.

## Scanned files and OCR

DocuSort bundles the Tesseract.js engine and English recognition data for offline OCR; image data and extracted text stay on the computer. It attempts OCR on supported images and image-only PDF pages. It analyzes at most 30 PDF pages and OCRs at most 10 image-only pages per PDF. OCR confidence is shown in the review card; low-confidence or unreadable content is sent to **Needs Review**. Verify recognized text against the source before relying on names, dates, amounts, or PII warnings. Other OCR languages are not bundled.

## Updates

Packaged desktop builds check the official GitHub release feed using Electron's updater. When an update is downloaded, DocuSort asks before restarting to install it. Updates require internet access; the updater does not access or upload your documents.

On Linux, download a newer AppImage from the official Releases page if automatic updating is unavailable. Replace the old AppImage only after the new one starts successfully.

## Uninstall

- **Windows:** use Windows **Settings → Apps → Installed apps** (or the uninstaller in the DocuSort install folder).
- **Linux:** remove the AppImage file and any shortcut you created.

Removing the application does not remove documents you selected or the organized copies you downloaded. DocuSort's application settings and logs are kept separately under its application-data folder; remove that folder manually only if you also want to delete settings and logs. Ollama and its downloaded models are separate and are not removed by uninstalling DocuSort.

The Windows uninstaller asks whether to remove DocuSort settings and diagnostic logs. The default choice keeps them; choosing removal deletes only DocuSort's application-data folder and its setup-choice registry entry. It does not remove source files or downloaded output archives.

## Troubleshooting

### SortAI says Ollama is not installed

Install Ollama using the official instructions above, then restart Ollama and DocuSort. SortAI is optional; DocuSort can still use its local rules.

### Ollama is installed but disconnected

Start Ollama and select **Check Ollama** in Settings. DocuSort checks the local Ollama service at `127.0.0.1:11434`. A firewall, custom Ollama address, or stopped service can prevent the connection.

### The selected model is missing

In Settings, confirm the model name and select **Download selected model**, or use `ollama pull <model-name>` in a terminal. The model name in DocuSort must match the installed model.

### The model download is slow

Model downloads can be large. Keep the computer connected to the internet, allow the download to finish, and check that enough disk space is available.

### Linux AppImage will not start

Confirm the file is executable, install the FUSE dependency required by your distribution, and download the AppImage again if it may be incomplete.

### Windows SmartScreen appears

Unsigned builds may show a SmartScreen warning. Only continue if you downloaded the installer from the official DocuSort GitHub Releases page.

### A suggestion looks wrong

Edit or reject it in the review screen. Low-confidence decisions are routed to review; originals are left unchanged. If SortAI is enabled, check its status indicator and configured model in Settings.

## Privacy

Files are analyzed locally. When Ollama is enabled, its model runs on the same computer and receives document text over the local Ollama service. DocuSort does not use a cloud AI service for document analysis. Internet access is used for downloading the application/model and checking official application updates, not for uploading document contents. PII warning values are masked; exported manifests and audit reports may include extracted document values such as invoice numbers, amounts, organizations, and project names. Review reports before sharing them.

## Version

The current application version is shown on the About page and in Settings when Developer mode is enabled. See [CHANGELOG.md](./CHANGELOG.md) for user-facing release notes, [DEVELOPER_CHANGELOG.md](./DEVELOPER_CHANGELOG.md) for technical changes, and [ROADMAP.md](./ROADMAP.md) for planned work.
See [ERROR_CODES.md](./ERROR_CODES.md) for explanations of documented error codes.
See [scripts/THIRD_PARTY_NOTICES.txt](./scripts/THIRD_PARTY_NOTICES.txt) for OCR/PDF component attribution and licenses.
See [CODEMAP.md](./CODEMAP.md) for the source tree and the purpose of each code area.
