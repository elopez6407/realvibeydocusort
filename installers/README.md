# Installer helpers

DocuSort does not bundle Ollama or model weights. Windows NSIS asks during installation; the Ubuntu AppImage asks on first launch because AppImage has no install wizard. Users can opt in to run the official OS-specific helper or skip Ollama and use the built-in rule-based analyzer. The choice is persisted and does not prompt again after app updates.

- Ubuntu: `linux/install-ollama.sh` downloads and runs Ollama's official install script from `https://ollama.com/install.sh`. It opens in a terminal because the official installer may request sudo authentication.
- Windows 11: `windows/ollama-nsis.nsh` asks Yes/No and persists the choice in `HKCU\Software\DocuSort`. If Yes, `windows/install-ollama.ps1` downloads `https://ollama.com/download/OllamaSetup.exe`, verifies its Authenticode signature, then starts its interactive setup. The download is approximately 1.5 GB; allow time and disk space.

No third-party installer copy or model file is stored in this repository. Model weights are an additional download performed from DocuSort Settings after Ollama is installed.

Choosing No does not block installing or launching DocuSort. Ubuntu's first-run choice is stored in the per-user app-data config; Windows also stores the NSIS choice under HKCU. Users can launch the installer again from DocuSort Settings.