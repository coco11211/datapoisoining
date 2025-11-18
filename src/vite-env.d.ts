/// <reference types="vite/client" />

interface Window {
  electronAPI?: {
    readFile: (filePath: string) => Promise<{ success: boolean; data?: Buffer; error?: string }>
    writeFile: (filePath: string, data: Buffer) => Promise<{ success: boolean; error?: string }>
    saveDialog: (options: any) => Promise<any>
    openDialog: (options: any) => Promise<any>
  }
}
