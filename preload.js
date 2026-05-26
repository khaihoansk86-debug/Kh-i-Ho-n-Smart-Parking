const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    saveVideo: (orderCode, arrayBuffer, mode, refundStatuses) => ipcRenderer.invoke('save-video', orderCode, arrayBuffer, mode, refundStatuses),
    getSyncStatus: () => ipcRenderer.invoke('get-sync-status')
});
