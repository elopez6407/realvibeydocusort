# Changelog

## 1.4.1

### Changed

- Expanded the processing screen with a clear resource and heat notice, including CPU, memory, storage, and local AI usage.
- Added a visible thank-you message between rotating processing tips.

## 1.4.0

### Added

- Added a SortAI connection indicator for Ollama installation, service, and configured-model status.
- Added a SortAI master switch that prevents Ollama checks and analysis when turned off.
- Added installed-version display to the About page and more informative update prompts.
- Added documented user-facing error messages for common Ollama and update failures.
- Added offline English OCR for image scans and scanned PDF pages, with confidence shown for review.
- Added extracted invoice number, amount, organization, and project details when explicitly labeled in document text.
- Embedded SortAI tags into the Keywords property of copied DOCX, XLSX, and PPTX files.
- Added an analysis-provider boundary for the built-in rules and optional local Ollama engine.
- Added opt-in Windows removal of DocuSort settings/logs during uninstall; originals and downloaded archives stay untouched.
- Prevented updates selected for "Later" from installing automatically at application exit.

### Changed

- Made keyword categorization require multiple signals before assigning a category; uncertain files go to Needs Review.
- Use contextual, unambiguous document dates for names and organization instead of the first year/date found.
- Require contextual evidence for phone, tax ID, address, and unformatted SSN PII signals to reduce false positives.
- Retain original filenames when naming confidence is low.
- Rewrote desktop installation, Ollama, privacy, update, and Linux AppImage guidance.

### Known limitations

- OCR currently bundles the English language model. Scanned PDFs OCR at most 10 image-only pages (and analyze at most 30 pages); low-confidence results require manual review.
- Embedded Office keywords are supported for DOCX, XLSX, and PPTX output copies only. Other file formats keep tags in the DocuSort manifest.
- User/account name extraction is intentionally not attempted. Entity extraction is limited to explicitly labeled amounts, invoice numbers, vendors, and project/case names.

## 1.3.0

### Added

- Added Ask Your Files question flow for natural-language document lookup.
- Added concise document summaries to review and search.
- Added SortAI tags and category suggestions.
- Added review summaries and export reports.

### Changed

- Improved beginner setup guidance and optional Ollama onboarding.
- Improved local document search and processing feedback.

### Fixed

- Fixed document search tests and search matching behavior.

### Security and privacy

- Document analysis remains local; no cloud AI provider receives document text.

### Performance

- Added progress feedback and optional local model resource settings.

### Breaking changes

- None.

### Installation and upgrade

- Windows: download and run `DocuSort-Setup-1.3.0-x64.exe` from the official GitHub Releases page.
- Linux: download the x86_64 AppImage, make it executable with `chmod +x`, then run it.
- Packaged builds check for official GitHub updates. User documents and exported copies are not changed by the updater.

### SortAI/Ollama

- Ollama is optional. Without a usable local model, DocuSort continues with built-in analysis rules.

### Known issues

- OCR for languages other than English is not bundled.
- Embedded Windows Explorer keywords depend on compatible Office property handlers.

## 1.2.0

- Added beginner-friendly installation guidance
- Improved local Ollama setup flow
- Added a cleaner settings experience
- Added About page and clearer processing feedback
- Added local AI resource management preferences
