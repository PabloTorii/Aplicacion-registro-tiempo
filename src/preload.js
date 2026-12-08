const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('api', {
  zoom: f => ipcRenderer.send('zoom', f),
  widget: k => ipcRenderer.send('widget', k),
  pin: v => ipcRenderer.send('pin', v),
  closeSelf: () => ipcRenderer.send('closew')
});
