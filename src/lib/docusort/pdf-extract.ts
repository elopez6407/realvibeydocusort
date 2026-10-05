import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";

const pdfWorkerUrl = new URL(
  "../../../node_modules/pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).href;

export interface PdfExtraction {
  text: string;
  ocrPages: number;
  confidence?: number;
  truncated: boolean;
}

interface OcrResult {
  text: string;
  confidence: number;
}

export async function extractPdf(
  file: File,
  recognizeImage: (image: Blob) => Promise<OcrResult>,
  limits: { textCap: number; pageCap: number; ocrPageCap: number },
): Promise<PdfExtraction> {
  GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
  const loadingTask = getDocument({
    data: new Uint8Array(await file.arrayBuffer()),
  });
  const chunks: string[] = [];
  const ocrConfidence: number[] = [];
  let ocrPages = 0;
  let pdf: Awaited<typeof loadingTask.promise>;
  try {
    pdf = await loadingTask.promise;
    let truncated = pdf.numPages > limits.pageCap;
    const pageLimit = Math.min(pdf.numPages, limits.pageCap);
    for (let pageNumber = 1; pageNumber <= pageLimit; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();
      const pageText = content.items
        .map((item) => ("str" in item ? item.str : ""))
        .filter(Boolean)
        .join(" ")
        .trim();
      if (pageText) {
        chunks.push(pageText);
        continue;
      }
      if (ocrPages >= limits.ocrPageCap) {
        truncated = true;
        continue;
      }

      const viewport = page.getViewport({ scale: 1.5 });
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      const context = canvas.getContext("2d");
      if (!context) throw new Error("DS-OCR-1003: The local PDF renderer could not prepare a scanned page.");
      await page.render({ canvasContext: context, viewport }).promise;
      const image = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
          else reject(new Error("DS-OCR-1003: The scanned PDF page could not be rendered as an image."));
        }, "image/png");
      });
      const result = await recognizeImage(image);
      if (result.text) chunks.push(result.text);
      ocrConfidence.push(result.confidence);
      ocrPages += 1;
    }
    const confidence = ocrConfidence.length
      ? Math.round(ocrConfidence.reduce((sum, item) => sum + item, 0) / ocrConfidence.length)
      : undefined;
    const text = chunks.join(" ").replace(/\s+/g, " ").trim();
    if (text.length > limits.textCap) truncated = true;
    return {
      text: text.slice(0, limits.textCap),
      ocrPages,
      confidence,
      truncated,
    };
  } finally {
    await loadingTask.destroy();
  }
}
