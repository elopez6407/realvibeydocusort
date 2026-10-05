import assert from "node:assert/strict";
import { test } from "node:test";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { createOcrService } = require("../desktop/ocr.cjs");

const FONT = {
  " ": ["00000", "00000", "00000", "00000", "00000", "00000", "00000"],
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  C: ["01111", "10000", "10000", "10000", "10000", "10000", "01111"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  V: ["10001", "10001", "10001", "10001", "10001", "01010", "00100"],
};

function invoiceBitmap() {
  const text = "INVOICE 2026";
  const scale = 12;
  const margin = 36;
  const glyphWidth = 5;
  const glyphHeight = 7;
  const width = margin * 2 + text.length * (glyphWidth + 1) * scale;
  const height = margin * 2 + glyphHeight * scale;
  const stride = Math.ceil((width * 3) / 4) * 4;
  const bitmap = Buffer.alloc(54 + stride * height, 255);
  bitmap.write("BM", 0);
  bitmap.writeUInt32LE(bitmap.length, 2);
  bitmap.writeUInt32LE(54, 10);
  bitmap.writeUInt32LE(40, 14);
  bitmap.writeInt32LE(width, 18);
  bitmap.writeInt32LE(height, 22);
  bitmap.writeUInt16LE(1, 26);
  bitmap.writeUInt16LE(24, 28);
  bitmap.writeUInt32LE(stride * height, 34);

  const setPixel = (x, y) => {
    const row = height - 1 - y;
    const offset = 54 + row * stride + x * 3;
    bitmap[offset] = 0;
    bitmap[offset + 1] = 0;
    bitmap[offset + 2] = 0;
  };

  [...text].forEach((char, charIndex) => {
    const glyph = FONT[char];
    glyph.forEach((line, row) => {
      [...line].forEach((pixel, column) => {
        if (pixel !== "1") return;
        for (let dy = 0; dy < scale; dy += 1) {
          for (let dx = 0; dx < scale; dx += 1) {
            setPixel(
              margin + charIndex * (glyphWidth + 1) * scale + column * scale + dx,
              margin + row * scale + dy,
            );
          }
        }
      });
    });
  });
  return bitmap;
}

test("bundled offline OCR reads a local image without network access", { timeout: 120_000 }, async (t) => {
  const service = createOcrService({ isPackaged: false }, "");
  t.after(() => service.close());
  const result = await service.recognizeImage(invoiceBitmap());
  assert.ok(result.text.length >= 4, `OCR returned too little text: ${result.text}`);
  assert.ok(result.confidence > 0);
});

test("OCR rejects invalid image sizes with an actionable code", async (t) => {
  const service = createOcrService({ isPackaged: false }, "");
  t.after(() => service.close());
  await assert.rejects(service.recognizeImage(new Uint8Array()), /DS-OCR-1002/);
});
