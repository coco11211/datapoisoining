import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  readFile: (filePath: string) => ipcRenderer.invoke('read-file', filePath),
  writeFile: (filePath: string, data: Buffer) => ipcRenderer.invoke('write-file', filePath, data),
  saveDialog: (options: any) => ipcRenderer.invoke('save-dialog', options),
  openDialog: (options: any) => ipcRenderer.invoke('open-dialog', options),
})
