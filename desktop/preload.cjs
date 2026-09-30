const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("docusortOllama", {
  listModels: () => ipcRenderer.invoke("docusort:ollama:list-models"),
  analyze: (input) => ipcRenderer.invoke("docusort:ollama:analyze", input),
});