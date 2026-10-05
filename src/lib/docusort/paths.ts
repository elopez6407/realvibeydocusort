const WINDOWS_RESERVED = new Set([
  "CON",
  "PRN",
  "AUX",
  "NUL",
  "COM1",
  "COM2",
  "COM3",
  "COM4",
  "COM5",
  "COM6",
  "COM7",
  "COM8",
  "COM9",
  "LPT1",
  "LPT2",
  "LPT3",
  "LPT4",
  "LPT5",
  "LPT6",
  "LPT7",
  "LPT8",
  "LPT9",
]);

const INVALID_CHARS = /[<>:"/\\|?*]/g;

export function sanitizeSegment(input: string, maxLength = 80): string {
  let name = [...input.normalize("NFKC")]
    .map((char) => char.charCodeAt(0) <= 31 || char.charCodeAt(0) === 127 ? "-" : char)
    .join("")
    .replace(INVALID_CHARS, "-")
    .replace(/\s+/g, " ")
    .trim();
  name = name.replace(/^\.+/, "").replace(/\.+$/, "");
  name = name.replace(/-+/g, "-").replace(/_+/g, "_");
  if (!name) name = "untitled";
  const stem = name.replace(/\.[^.]+$/, "");
  if (WINDOWS_RESERVED.has(stem.toUpperCase())) name = `_${name}`;
  if (name.length > maxLength) {
    const extMatch = name.match(/(\.[a-z0-9]{1,8})$/i);
    const ext = extMatch?.[1] ?? "";
    name = name.slice(0, Math.max(8, maxLength - ext.length)).trim() + ext;
  }
  return name;
}

export function joinPath(...parts: string[]): string {
  return parts
    .flatMap((p) => p.split(/[/\\]+/))
    .filter((p) => p && p !== ".")
    .map((p) => sanitizeSegment(p, 80))
    .filter((p) => p !== ".." && p !== ".")
    .join("/");
}

export function assertSafeRelativePath(path: string): string {
  const cleaned = joinPath(path);
  if (!cleaned) throw new Error("Empty path");
  if (cleaned.startsWith("/") || cleaned.includes(":")) {
    throw new Error("Absolute paths are not allowed");
  }
  if (cleaned.split("/").some((p) => p === "..")) {
    throw new Error("Path traversal is not allowed");
  }
  return cleaned;
}

export function splitName(filename: string): { stem: string; ext: string } {
  const idx = filename.lastIndexOf(".");
  if (idx <= 0) return { stem: filename, ext: "" };
  return { stem: filename.slice(0, idx), ext: filename.slice(idx).toLowerCase() };
}

export function uniquePath(desired: string, used: Set<string>): string {
  const safe = assertSafeRelativePath(desired);
  if (!used.has(safe.toLowerCase())) {
    used.add(safe.toLowerCase());
    return safe;
  }
  const { stem, ext } = splitName(safe);
  const dirIdx = stem.lastIndexOf("/");
  const dir = dirIdx >= 0 ? stem.slice(0, dirIdx + 1) : "";
  const base = dirIdx >= 0 ? stem.slice(dirIdx + 1) : stem;
  for (let i = 2; i < 10000; i++) {
    const next = `${dir}${base}_${i}${ext}`;
    if (!used.has(next.toLowerCase())) {
      used.add(next.toLowerCase());
      return next;
    }
  }
  throw new Error("Could not allocate a unique filename");
}
