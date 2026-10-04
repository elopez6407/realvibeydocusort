export function summarizeDocument(text: string, filename: string, category = "Unknown"): string {
  const cleanName = filename.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
  const source = (text ?? "").replace(/\s+/g, " ").trim();

  if (!source) {
    return `${category}: ${cleanName || "document"} appears to be a ${category.toLowerCase()} item.`;
  }

  const sentence = source
    .split(/(?<=[.!?])\s+/)
    .map((piece) => piece.trim())
    .find((piece) => piece.length >= 20) ?? source;

  const clipped = sentence.length > 180 ? `${sentence.slice(0, 177).trim()}...` : sentence;
  return `${category}: ${clipped}`;
}
