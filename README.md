# DocuSort

DocuSort is a local-first document organizer that helps you sort, label, summarize, and find files without uploading your personal documents to a cloud service.

It is designed to be simple:

1. Pick a folder
2. Review the suggestions
3. Export the organized copy

Your original files remain untouched.

## What do I need?

Before you start, make sure you have:

- Windows 11 or a recent Linux desktop
- A folder of files to organize
- Enough free space for optional Ollama model downloads
- A stable internet connection for the first-time Ollama install

## What is Ollama?

Ollama is a local AI tool that runs on your computer. It lets DocuSort use AI-powered suggestions without sending your documents to a remote cloud service.

Why Ollama is recommended:

- Your documents stay on your machine
- AI suggestions are faster for local use
- It improves categorization and tagging
- It works well with DocuSort for local analysis

## Install DocuSort

### Windows

#### Option 1: Use the installer

1. Download the Windows installer from the GitHub releases page.
2. Run the installer.
3. Follow the setup wizard.
4. If you are asked whether to install Ollama, choose the option that best fits your setup.
5. Complete the Ollama setup if prompted.

#### Option 2: PowerShell

Open PowerShell and run:

```powershell
# Example: run the installed app from its folder
& "C:\Path\To\DocuSort\DocuSort.exe"
```

If you are installing Ollama separately, follow the official Ollama Windows setup instructions.

### Linux

1. Download the AppImage from the releases page.
2. Open a terminal in the folder containing the downloaded file.
3. Run:

```bash
chmod +x DocuSort-*-x86_64.AppImage
./DocuSort-*-x86_64.AppImage
```

If your Linux system reports a missing FUSE dependency, install it first using your package manager, then try again.

## Ollama installation

### Windows

- Download Ollama from the official Ollama installer.
- Run the installer.
- Start Ollama when the setup finishes.
- Open DocuSort Settings and check that the app can connect to Ollama.

### Linux

Open a terminal and run:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

Then verify it is installed:

```bash
ollama --version
```

## First-run setup

When you open DocuSort for the first time:

1. Choose a folder to organize.
2. Confirm the app can read the files.
3. Review the suggested categories and tags.
4. Confirm or edit names and destinations.
5. Export the organized copy.

If Ollama is installed and enabled, DocuSort will use it for local AI suggestions. If it is unavailable, the app falls back to built-in rule-based analysis.

## Verifying it works

Use this quick check list:

- DocuSort opens without crashing
- The folder is detected and scanned
- File suggestions appear
- Categories and tags are generated
- The export completes successfully
- The original files are not changed

If you are using Ollama, verify it is running and the selected model is available.

## Troubleshooting

### DocuSort will not open

- Restart the app
- Check that your system meets the minimum requirements
- Verify the downloaded app is the correct one for your OS

### Ollama is not detected

- Check that Ollama is installed
- Make sure Ollama is running
- Open DocuSort Settings and click Check Ollama
- If needed, install the model from the model downloader

### Model download is slow

- This is normal on the first run
- Make sure your machine has enough free disk space
- Expect it to take several minutes depending on model size

### AppImage fails on Linux

- Make sure the file is executable
- Install FUSE support
- Try a fresh download if the file is corrupted

### Windows SmartScreen warning

- This can happen with unsigned desktop builds
- Confirm you downloaded the file from the official GitHub releases page
- Only run trusted release builds

## Recommended workflow

The ideal flow is:

Select Folder → Sort My Files → Review Results

Everything else happens in the background when possible.

## Privacy

DocuSort keeps the workflow local-first. Your files stay under your control, and the app does not require uploading them to a third-party cloud service.

## Local AI model note

If you choose to use Ollama, the app will check whether it is installed, running, and ready to use. It will recommend a model based on your environment and help with setup when possible.

## Project status

DocuSort is actively evolving. This release focuses on a cleaner local workflow, clearer setup guidance, and improved local AI support.
