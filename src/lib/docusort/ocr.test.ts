import assert from "node:assert/strict";
import { test } from "node:test";
import { extractContent } from "./extract.ts";

test("image scans do not pretend filename words are recognized content when OCR is unavailable", async () => {
  const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  Reflect.deleteProperty(globalThis, "window");
  try {
    const file = new File(["not an image"], "invoice_scan.png", { type: "image/png" });
    const result = await extractContent(file, ".png");
    assert.equal(result.text, "");
    assert.equal(result.status, "unsupported");
    assert.equal(result.metadata.extractionError, "DS-OCR-1004");
  } finally {
    if (originalWindow) Object.defineProperty(globalThis, "window", originalWindow);
  }
});

test("image extraction uses the local OCR bridge and marks recognized text partial", async () => {
  const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  let receivedBytes = 0;
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      docusortOllama: {
        recognizeImage: async ({ bytes }: { bytes: Uint8Array }) => {
          receivedBytes = bytes.byteLength;
          return { text: "Invoice number 123", confidence: 91 };
        },
      },
    },
  });
  try {
    const file = new File(["image-bytes"], "invoice_scan.png", { type: "image/png" });
    const result = await extractContent(file, ".png");
    assert.equal(receivedBytes, file.size);
    assert.equal(result.text, "Invoice number 123");
    assert.equal(result.status, "partial");
    assert.equal(result.metadata.ocrConfidence, "91");
  } finally {
    if (originalWindow) Object.defineProperty(globalThis, "window", originalWindow);
    else Reflect.deleteProperty(globalThis, "window");
  }
});
