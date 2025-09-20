const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  onGenerateData: (callback) => ipcRenderer.on('generate-data', callback),
  onExportCSV: (callback) => ipcRenderer.on('export-csv', callback),
  onExportExcel: (callback) => ipcRenderer.on('export-excel', callback),
  onExportPDF: (callback) => ipcRenderer.on('export-pdf', callback),
  removeAllListeners: (channel) => ipcRenderer.removeAllListeners(channel)
});