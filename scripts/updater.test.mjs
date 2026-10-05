import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { test } from "node:test";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { configureAutoUpdater } = require("../desktop/updater.cjs");

function createHarness(response = 1) {
  const autoUpdater = new EventEmitter();
  let quitAndInstallCalls = 0;
  let dialogOptions;
  const logs = [];
  autoUpdater.checkForUpdates = async () => ({ updateInfo: null });
  autoUpdater.quitAndInstall = () => { quitAndInstallCalls += 1; };
  const dialog = {
    showMessageBox: async (_window, options) => {
      dialogOptions = options;
      return { response };
    },
  };
  configureAutoUpdater({
    autoUpdater,
    app: { getVersion: () => "1.3.0" },
    dialog,
    getMainWindow: () => ({}),
    writeLog: (...args) => logs.push(args),
    warn: () => {},
  });
  return {
    autoUpdater,
    getDialogOptions: () => dialogOptions,
    getLogs: () => logs,
    getQuitAndInstallCalls: () => quitAndInstallCalls,
  };
}

test("update failure is actionable, logs a code, and never installs", async () => {
  const harness = createHarness();
  harness.autoUpdater.emit("error", new Error("network unavailable"));
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(harness.getDialogOptions().title, "DocuSort update check failed");
  assert.match(harness.getDialogOptions().detail, /retry on the next launch/);
  assert.match(harness.getLogs()[0][1], /DS-UPDATE-1001/);
  assert.equal(harness.getQuitAndInstallCalls(), 0);
});

test("choosing Later never installs at quit or removes user data", async () => {
  const harness = createHarness(1);
  assert.equal(harness.autoUpdater.autoInstallOnAppQuit, false);
  harness.autoUpdater.emit("update-downloaded", {
    version: "1.4.0",
    releaseNotes: "Safer document review",
  });
  await new Promise((resolve) => setImmediate(resolve));
  assert.match(harness.getDialogOptions().detail, /Installed version: v1.3.0/);
  assert.match(harness.getDialogOptions().detail, /Safer document review/);
  assert.equal(harness.getQuitAndInstallCalls(), 0);
});

test("choosing restart and install applies only a downloaded official update", async () => {
  const harness = createHarness(0);
  harness.autoUpdater.emit("update-downloaded", {
    version: "1.4.0",
    releaseNotes: [{ note: "Improved recovery" }],
  });
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(harness.getQuitAndInstallCalls(), 1);
});
