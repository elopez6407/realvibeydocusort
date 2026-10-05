/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs");
const path = require("node:path");
const { createWorker } = require("tesseract.js");

const MAX_IMAGE_BYTES = 20 * 1024 * 1024;
let workerPromise;

function languageDataPath(app, resourcesPath) {
  if (app.isPackaged) return path.join(resourcesPath, "ocr-data");
  const packageLangPath = require("@tesseract.js-data/eng").langPath;
  return path.join(path.dirname(packageLangPath), "4.0.0_best_int");
}

async function createOcrWorker(app, resourcesPath) {
  const langPath = languageDataPath(app, resourcesPath);
  const trainedData = path.join(langPath, "eng.traineddata.gz");
  if (!fs.existsSync(trainedData)) {
    throw new Error("DS-OCR-1001: The bundled English OCR model is missing. Repair or reinstall DocuSort.");
  }
  try {
    return await createWorker("eng", 1, {
      langPath,
      gzip: true,
      cacheMethod: "none",
      logger: () => {},
    });
  } catch {
    throw new Error("DS-OCR-1001: The local OCR engine could not start. Repair or reinstall DocuSort and try again.");
  }
}

function createOcrService(app, resourcesPath) {
  async function recognizeImage(input) {
    const bytes = input instanceof Uint8Array ? input : Buffer.isBuffer(input) ? input : null;
    if (!bytes || bytes.byteLength === 0 || bytes.byteLength > MAX_IMAGE_BYTES) {
      throw new Error("DS-OCR-1002: This image is empty or too large for OCR (20 MB maximum). Use a smaller image and retry.");
    }

    workerPromise ??= createOcrWorker(app, resourcesPath);
    let worker;
    try {
      worker = await workerPromise;
      const result = await worker.recognize(Buffer.from(bytes));
      const text = result.data.text.replace(/\s+/g, " ").trim();
      if (!text) {
        return { text: "", confidence: 0 };
      }
      return {
        text: text.slice(0, 80000),
        confidence: Math.max(0, Math.min(100, Math.round(result.data.confidence))),
      };
    } catch (error) {
      if (error instanceof Error && error.message.startsWith("DS-OCR-")) throw error;
      workerPromise = undefined;
      throw new Error("DS-OCR-1003: OCR could not read this image. Check that it is a valid, clear image and retry.");
    }
  }

  async function close() {
    const pendingWorker = workerPromise;
    workerPromise = undefined;
    if (!pendingWorker) return;
    const worker = await pendingWorker.catch(() => undefined);
    if (worker) await worker.terminate();
  }

  return { recognizeImage, close };
}

module.exports = { createOcrService };
