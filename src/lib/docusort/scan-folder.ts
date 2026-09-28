import type { IncomingFile } from "./pipeline.ts";

interface FileSystemEntryLike {
  isFile: boolean;
  isDirectory: boolean;
  name: string;
  file?: (ok: (f: File) => void, err: (e: Error) => void) => void;
  createReader?: () => {
    readEntries: (ok: (entries: FileSystemEntryLike[]) => void, err: (e: Error) => void) => void;
  };
}

function entryToIncoming(entry: FileSystemEntryLike, path: string): Promise<IncomingFile[]> {
  return new Promise((resolve, reject) => {
    if (entry.isFile && entry.file) {
      entry.file((file) => {
        resolve([{ file, relativePath: path || file.name }]);
      }, reject);
      return;
    }
    if (entry.isDirectory && entry.createReader) {
      const reader = entry.createReader();
      const acc: IncomingFile[] = [];
      const read = () => {
        reader.readEntries(async (batch) => {
          if (!batch.length) {
            resolve(acc);
            return;
          }
          for (const child of batch) {
            const childPath = path ? `${path}/${child.name}` : child.name;
            acc.push(...(await entryToIncoming(child, childPath)));
          }
          read();
        }, reject);
      };
      read();
      return;
    }
    resolve([]);
  });
}

export async function filesFromDataTransfer(dt: DataTransfer): Promise<{ name: string; incoming: IncomingFile[] }> {
  const items = [...dt.items];
  const incoming: IncomingFile[] = [];
  let rootName = "Dropped folder";

  for (const item of items) {
    const entry = (item as DataTransferItem & { webkitGetAsEntry?: () => FileSystemEntryLike | null }).webkitGetAsEntry?.();
    if (entry) {
      if (entry.isDirectory) rootName = entry.name;
      incoming.push(...(await entryToIncoming(entry, entry.isDirectory ? "" : entry.name)));
    } else if (item.kind === "file") {
      const file = item.getAsFile();
      if (file) incoming.push({ file, relativePath: file.name });
    }
  }

  if (!incoming.length && dt.files.length) {
    incoming.push(
      ...[...dt.files].map((file) => ({
        file,
        relativePath: (file as File & { webkitRelativePath?: string }).webkitRelativePath || file.name,
      })),
    );
  }

  const first = incoming[0]?.relativePath.split("/")[0];
  if (first && incoming.every((f) => f.relativePath.startsWith(first))) rootName = first;
  return { name: rootName, incoming: incoming.filter((f) => f.file.size >= 0 && f.file.name) };
}

export function filesFromInput(list: FileList | File[]): { name: string; incoming: IncomingFile[] } {
  const files = [...list];
  const incoming = files.map((file) => ({
    file,
    relativePath: (file as File & { webkitRelativePath?: string }).webkitRelativePath || file.name,
  }));
  const first = incoming[0]?.relativePath.split("/")[0];
  const name =
    first && incoming.every((f) => f.relativePath.startsWith(`${first}/`) || f.relativePath === first)
      ? first
      : "Selected files";
  return { name, incoming };
}
