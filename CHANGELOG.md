# DocuSort Release Notes

This is a short guide to what changed for people using DocuSort. For source files and technical details, see [DEVELOPER_CHANGELOG.md](./DEVELOPER_CHANGELOG.md).

## Unreleased

- Simplified and documented the project code. The document-organizing workflow remains focused on creating a separate copy and leaving original files unchanged.
- SortAI organization is now the first, recommended choice. New setups select it automatically when Ollama and the configured model are ready; saved and manual choices are kept.

## 1.4.1

- Made processing progress and computer-resource use clearer while DocuSort works.
- Added a thank-you message between processing tips.

## 1.4.0

- Added offline English text recognition for images and scanned PDF pages.
- Improved document dates, categories, names, and review warnings when information is uncertain.
- Added more useful details and tags to supported Office document copies.
- Improved optional Ollama setup, update prompts, and uninstall choices.
- Expanded installation, privacy, and troubleshooting guidance.

Some limitations remain: OCR includes English only; PDF analysis is limited to 30 pages and text recognition to 10 scanned pages. Office document tags are included only for DOCX, XLSX, and PPTX copies.

## 1.3.0

- Added Ask Your Files, so you can search documents with a question.
- Added short document summaries, suggested tags, and category suggestions.
- Added review summaries and exportable reports.
- Improved search, setup guidance, and processing feedback.

## 1.2.0

- Made installation and optional Ollama setup easier to follow.
- Improved Settings and About pages.
- Made processing activity and resource use easier to understand.

## 1.1.0

- Added optional on-device AI suggestions using Ollama. If it is unavailable, DocuSort can still use its built-in rules.

## 1.0.0

- First Windows and Linux desktop release, with installers and automatic update checks.
- Added the local document-organizing workflow. Original files remain unchanged.