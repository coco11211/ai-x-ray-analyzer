import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electron', {
  openFileDialog: (filters?: any) => ipcRenderer.invoke('open-file-dialog', filters),
  saveFileDialog: (defaultName: string) => ipcRenderer.invoke('save-file-dialog', defaultName),
  saveFile: (filePath: string, data: any) => ipcRenderer.invoke('save-file', filePath, data),
  readFile: (filePath: string) => ipcRenderer.invoke('read-file', filePath),

  store: {
    get: (key: string) => ipcRenderer.invoke('store-get', key),
    set: (key: string, value: any) => ipcRenderer.invoke('store-set', key, value),
    delete: (key: string) => ipcRenderer.invoke('store-delete', key)
  },

  getAppPath: () => ipcRenderer.invoke('get-app-path'),

  on: (channel: string, callback: (...args: any[]) => void) => {
    const validChannels = [
      'menu-open-file',
      'menu-open-dicom',
      'menu-export-report',
      'menu-run-analysis',
      'menu-clear-results',
      'menu-show-docs'
    ];

    if (validChannels.includes(channel)) {
      ipcRenderer.on(channel, (event, ...args) => callback(...args));
    }
  },

  removeListener: (channel: string, callback: (...args: any[]) => void) => {
    ipcRenderer.removeListener(channel, callback);
  }
});

// Expose API version
contextBridge.exposeInMainWorld('appVersion', '1.0.0');
