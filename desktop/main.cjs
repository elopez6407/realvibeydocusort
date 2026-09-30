const net = require("node:net");
const path = require("node:path");
const { app, BrowserWindow, dialog, shell, utilityProcess } = require("electron");
const { autoUpdater } = require("electron-updater");

const APP_PORT = 47831;
const APP_URL = `http://127.0.0.1:${APP_PORT}`;
let serverProcess;
let mainWindow;

if (!app.requestSingleInstanceLock()) app.quit();

function assertPortAvailable(port) {
  return new Promise((resolve, reject) => {
    const probe = net.createServer();
    probe.once("error", reject);
    probe.listen(port, "127.0.0.1", () => probe.close(resolve));
  });
}

function waitForServer(child) {
  return new Promise((resolve, reject) => {
    const startedAt = Date.now();
    let settled = false;

    const finish = (error) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      child.removeListener("exit", onExit);
      error ? reject(error) : resolve();
    };
    const onExit = (code) => finish(new Error(`DocuSort server stopped during startup (${code})`));
    const timeout = setTimeout(() => finish(new Error("DocuSort server did not start in time")), 30000);

    child.once("exit", onExit);
    const probe = async () => {
      try {
        const response = await fetch(APP_URL);
        if (response.ok) return finish();
      } catch {
        // The local server is still starting.
      }
      if (!settled && Date.now() - startedAt < 30000) setTimeout(probe, 250);
    };
    void probe();
  });
}

async function startLocalServer() {
  await assertPortAvailable(APP_PORT);
  const serverEntry = path.join(process.resourcesPath, "app-server", "server", "index.mjs");
  serverProcess = utilityProcess.fork(serverEntry, [], {
    env: {
      ...process.env,
      HOST: "127.0.0.1",
      PORT: String(APP_PORT),
      NITRO_HOST: "127.0.0.1",
      NITRO_PORT: String(APP_PORT),
    },
    stdio: "ignore",
  });
  await waitForServer(serverProcess);
}

function createWindow(url = APP_URL) {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 850,
    minWidth: 800,
    minHeight: 600,
    title: "DocuSort",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://")) void shell.openExternal(url);
    return { action: "deny" };
  });
  mainWindow.loadURL(url);
  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

function enableUpdates() {
  autoUpdater.on("error", (error) => console.warn("DocuSort update check failed:", error.message));
  autoUpdater.on("update-downloaded", async (info) => {
    if (!mainWindow) return;
    const choice = await dialog.showMessageBox(mainWindow, {
      type: "info",
      buttons: ["Restart and install", "Later"],
      defaultId: 0,
      cancelId: 1,
      message: `DocuSort ${info.version} is ready to install.`,
    });
    if (choice.response === 0) autoUpdater.quitAndInstall();
  });
  void autoUpdater.checkForUpdates().catch((error) => {
    console.warn("DocuSort update check failed:", error.message);
  });
}

app.whenReady().then(async () => {
  try {
    if (app.isPackaged) {
      await startLocalServer();
    } else {
      const devUrl = process.env.DOCUSORT_DEV_URL || "http://127.0.0.1:8080";
      createWindow(devUrl);
    }
    if (app.isPackaged) createWindow();
    if (app.isPackaged) enableUpdates();
  } catch (error) {
    await dialog.showMessageBox({
      type: "error",
      title: "DocuSort could not start",
      message: error instanceof Error ? error.message : String(error),
    });
    app.quit();
  }
});

app.on("before-quit", () => serverProcess?.kill());
app.on("window-all-closed", () => app.quit());