/* eslint-disable @typescript-eslint/no-require-imports */
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("docusortOllama", {
  recognizeImage: (input) => ipcRenderer.invoke("docusort:ocr:recognize", input),
  getStatus: (input) => ipcRenderer.invoke("docusort:ollama:status", input),
  listModels: () => ipcRenderer.invoke("docusort:ollama:list-models"),
  beginAnalysis: (input) => ipcRenderer.invoke("docusort:ollama:begin-analysis", input),
  finishAnalysis: (input) => ipcRenderer.invoke("docusort:ollama:finish-analysis", input),
  analyze: (input) => ipcRenderer.invoke("docusort:ollama:analyze", input),
  pullModel: (input) => ipcRenderer.invoke("docusort:ollama:pull-model", input),
  getSetupChoice: () => ipcRenderer.invoke("docusort:setup:get-choice"),
  installOllama: () => ipcRenderer.invoke("docusort:setup:install-ollama"),
});