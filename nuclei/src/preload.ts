import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  scan: {
    start: (options: any) => ipcRenderer.invoke('scan:start', options),
    stop: () => ipcRenderer.invoke('scan:stop'),
    getStatus: () => ipcRenderer.invoke('scan:get-status'),
    onProgress: (callback: (data: any) => void) => {
      ipcRenderer.on('scan:progress', (event, data) => callback(data));
    }
  },
  templates: {
    list: () => ipcRenderer.invoke('templates:list'),
    update: () => ipcRenderer.invoke('templates:update')
  },
  window: {
    minimize: () => ipcRenderer.send('window:minimize'),
    maximize: () => ipcRenderer.send('window:maximize'),
    close: () => ipcRenderer.send('window:close')
  }
});

declare global {
  interface Window {
    electronAPI: {
      scan: {
        start: (options: any) => Promise<any>;
        stop: () => Promise<any>;
        getStatus: () => Promise<any>;
        onProgress: (callback: (data: any) => void) => void;
      };
      templates: {
        list: () => Promise<any>;
        update: () => Promise<any>;
      };
      window: {
        minimize: () => void;
        maximize: () => void;
        close: () => void;
      };
    };
  }
}

