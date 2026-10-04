/* eslint-disable @typescript-eslint/no-require-imports */
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("docusortOllama", {
  listModels: () => ipcRenderer.invoke("docusort:ollama:list-models"),
  analyze: (input) => ipcRenderer.invoke("docusort:ollama:analyze", input),
  pullModel: (input) => ipcRenderer.invoke("docusort:ollama:pull-model", input),
  getSetupChoice: () => ipcRenderer.invoke("docusort:setup:get-choice"),
  installOllama: () => ipcRenderer.invoke("docusort:setup:install-ollama"),
});