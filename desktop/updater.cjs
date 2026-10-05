function getReleaseNotes(value) {
  if (typeof value === "string") return value.slice(0, 2000);
  if (!Array.isArray(value)) return "";
  return value
    .map((note) => typeof note === "string" ? note : note?.note)
    .filter((note) => typeof note === "string")
    .join("\n")
    .slice(0, 2000);
}

function configureAutoUpdater({ autoUpdater, app, dialog, getMainWindow, writeLog, warn }) {
  autoUpdater.autoInstallOnAppQuit = false;
  autoUpdater.on("error", (error) => {
    const detail = error instanceof Error ? error.message : "The update service returned an unrecognized error.";
    writeLog("update-error", "DS-UPDATE-1001");
    const mainWindow = getMainWindow();
    if (!mainWindow) return;
    void dialog.showMessageBox(mainWindow, {
      type: "warning",
      title: "DocuSort update check failed",
      message: "DocuSort could not check or download an official update.",
      detail: `Reason: ${detail}\n\nCheck your internet connection, continue using the installed version, and retry on the next launch. No documents were modified. Error code: DS-UPDATE-1001.`,
    }).catch(() => writeLog("update-dialog-error", "DS-UPDATE-1001"));
  });
  autoUpdater.on("update-downloaded", async (info) => {
    const mainWindow = getMainWindow();
    if (!mainWindow) return;
    const choice = await dialog.showMessageBox(mainWindow, {
      type: "info",
      buttons: ["Restart and install", "Later"],
      defaultId: 0,
      cancelId: 1,
      title: "DocuSort update ready",
      message: `DocuSort v${info.version} is ready to install.`,
      detail: `Installed version: v${app.getVersion()}\nAvailable version: v${info.version}\n\n${getReleaseNotes(info.releaseNotes) || "See the official GitHub release notes for changes."}\n\nYour documents are not changed by updating DocuSort.`,
    }).catch(() => ({ response: 1 }));
    if (choice.response === 0) autoUpdater.quitAndInstall();
  });
  void autoUpdater.checkForUpdates().catch(() => {
    writeLog("update-error", "DS-UPDATE-1001");
    warn("DocuSort update check failed.");
  });
}

module.exports = { configureAutoUpdater };
