# DocuSort roadmap

## Implemented

- Local-first Windows/Linux desktop app with separate-copy output and unchanged originals.
- Ask Your Files search, summaries, review queue, activity dashboard, and export audit reports.
- Conservative multi-signal categories, confidence-based review routing, contextual dates, and contextual PII detection.
- Optional local Ollama engine with a built-in rules provider, status indicator, explicit enable/disable controls, and documented fallback.
- Offline English OCR for images and scanned PDF pages; OCR confidence and failures are visible and low-confidence files go to review.
- Labeled extraction of invoice numbers, amounts, organizations, and project/case names.
- Office Keywords embedding in copied DOCX, XLSX, and PPTX files, with manifest-only tags for other formats.
- User-controlled Windows removal of DocuSort settings/logs; update failures preserve the current installation.

## Remaining work

- Add reviewed OCR language packs beyond English, with a clear offline installation path.
- Extend embedded metadata to formats where Explorer exposes dependable, interoperable keyword properties.
- Expand the labeled entity schema and multi-format fixtures without inferring personal names from unlabeled text.
- Test the Windows installer/uninstaller and in-place update lifecycle on supported Windows versions, including interrupted installation recovery.
- Continue testing PDF scans, large/rotated images, encrypted or damaged files, and mixed text/image documents.
- Add user-facing controls for OCR image-size/page limits if larger document workflows need them.

DocuSort will keep original files untouched, local analysis opt-in, and uncertain results reviewable. It will not be deployed as a hosted web app.
