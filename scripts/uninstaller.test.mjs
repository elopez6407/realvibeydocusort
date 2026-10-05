import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const [packageJson, nsis] = await Promise.all([
  readFile(new URL("../package.json", import.meta.url), "utf8").then(JSON.parse),
  readFile(new URL("../installers/windows/ollama-nsis.nsh", import.meta.url), "utf8"),
]);

test("uninstall preserves app data unless the user explicitly opts in to removal", () => {
  assert.equal(packageJson.build.nsis.deleteAppDataOnUninstall, false);
  assert.match(nsis, /!macro customUnInstall/);
  assert.match(nsis, /Also remove DocuSort settings and diagnostic logs/);
  assert.match(nsis, /IDNO docusort_keep_user_data/);
  assert.match(nsis, /RMDir \/r "\$APPDATA\\DocuSort"/);
  assert.match(nsis, /DeleteRegKey HKCU "Software\\DocuSort"/);
  assert.doesNotMatch(nsis, /RMDir \/r "\$APPDATA\\(?!DocuSort)/);
  assert.match(nsis, /source documents and downloaded output archives are outside this folder and will not be removed/);
});
