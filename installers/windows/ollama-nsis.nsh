!macro customInstall
  ReadRegStr $0 HKCU "Software\DocuSort" "OllamaSetupChoice"
  StrCmp $0 "" docusort_ollama_prompt docusort_ollama_done

  docusort_ollama_prompt:
    MessageBox MB_YESNO|MB_ICONQUESTION "Would you like to install Ollama for local LLM features? This downloads the official installer (about 1.5 GB). Choose No to use DocuSort without Ollama." IDYES docusort_ollama_install IDNO docusort_ollama_skip

  docusort_ollama_install:
    WriteRegStr HKCU "Software\DocuSort" "OllamaSetupChoice" "install-requested"
    DetailPrint "Starting the official Ollama setup..."
    ExecWait '"$SYSDIR\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy Bypass -File "$INSTDIR\resources\ollama-installers\windows\install-ollama.ps1"' $1
    IntCmp $1 0 docusort_ollama_done docusort_ollama_failed docusort_ollama_failed
    Goto docusort_ollama_done

  docusort_ollama_skip:
    WriteRegStr HKCU "Software\DocuSort" "OllamaSetupChoice" "skip"
    Goto docusort_ollama_done

  docusort_ollama_failed:
    MessageBox MB_OK|MB_ICONEXCLAMATION "Ollama setup did not complete. DocuSort will still run using its built-in analyzer. You can try again from Settings."

  docusort_ollama_done:
!macroend

!macro customUnInstall
  MessageBox MB_YESNO|MB_ICONQUESTION "Also remove DocuSort settings and diagnostic logs? Your source documents and downloaded output archives are outside this folder and will not be removed." IDNO docusort_keep_user_data
  RMDir /r "$APPDATA\DocuSort"
  DeleteRegKey HKCU "Software\DocuSort"
  Goto docusort_done_user_data

  docusort_keep_user_data:
    DetailPrint "Keeping DocuSort settings and diagnostic logs."

  docusort_done_user_data:
!macroend