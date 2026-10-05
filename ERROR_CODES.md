# DocuSort error codes

DocuSort pairs codes with a plain-language explanation and a next step. Errors during analysis or update checks do not modify original documents. The packaged updater installs only official releases from the configured GitHub repository.

| Code | Subsystem | Meaning | Suggested action |
| --- | --- | --- | --- |
| `DS-OLLAMA-1001` | Ollama | The local Ollama service returned an error or could not serve the requested operation. | Start/restart Ollama, check available disk space for model downloads, then retry. SortAI can be disabled in Settings. |
| `DS-OLLAMA-1002` | Ollama | Ollama did not answer before the request timed out. | Check that Ollama is running and that the computer has enough resources, then retry. |
| `DS-OLLAMA-1003` | Ollama | The configured model is not installed. | Download the configured model from DocuSort Settings or run `ollama pull <model-name>`. |
| `DS-AI-1001` | SortAI | Ollama returned an empty, incomplete, or unreadable structured analysis. | Check the selected model and retry. DocuSort falls back to cautious local rules for that file. |
| `DS-CONFIG-1001` | Configuration | The configured Ollama model name has unsupported characters or is malformed. | Enter a valid local model name in Settings and retry. |
| `DS-UPDATE-1001` | Update | DocuSort could not check or download an official update. | Continue using the installed version and retry on the next launch. Check your internet connection. |
| `DS-OCR-1001` | OCR | The bundled offline English recognition model is missing or could not be loaded. | Repair or reinstall DocuSort. OCR does not upload image data. |
| `DS-OCR-1002` | OCR | An image is empty, invalid, or exceeds the 20 MB processing limit. | Select a valid image smaller than 20 MB and retry. |
| `DS-OCR-1003` | OCR | The local OCR engine could not read the image or scanned page. | Check image quality; rotate, crop, or rescan the document, then retry. Verify any recognized text manually. |
| `DS-OCR-1004` | OCR | OCR was requested outside the supported desktop app. | Open the file in the DocuSort desktop application. |
| `DS-EXTRACT-1001` | Extraction | A supported text or Office document could not be read. | Verify that the file opens correctly and is not password-protected or damaged. The original was not modified. |
| `DS-METADATA-1001` | File metadata | The Office document's metadata XML is incomplete or invalid. | Tags remain in the DocuSort manifest; open and resave the output copy in Office if embedded keywords are needed. |

## Privacy and recovery notes

- Error messages and logs must not contain document text, unmasked PII, passwords, or authentication tokens.
- Ollama and updater errors occur before originals are modified. File processing creates a separate output archive.
- A failed update leaves the currently installed version available; restart/install only occurs after the updater reports the release is downloaded.
- Codes not listed above are not currently part of the supported error-code catalog. DocuSort should not display an undocumented code as if it were actionable.
