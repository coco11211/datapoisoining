import { useState, useRef } from 'react'
import { Upload, Download, Trash2, FileText, Image, Music, CheckCircle, XCircle, Loader } from 'lucide-react'
import { obfuscateText } from '../utils/textObfuscation'
import { obfuscateImage } from '../utils/imageObfuscation'
import { obfuscateAudio, audioBufferToWav } from '../utils/audioObfuscation'

interface BatchFile {
  id: string
  file: File
  type: 'text' | 'image' | 'audio'
  status: 'pending' | 'processing' | 'completed' | 'error'
  result?: any
  error?: string
}

export default function BatchProcessor() {
  const [files, setFiles] = useState<BatchFile[]>([])
  const [algorithm, setAlgorithm] = useState('auto')
  const [key, setKey] = useState('')
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt')
  const [processing, setProcessing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const getFileType = (file: File): 'text' | 'image' | 'audio' | null => {
    if (file.type.startsWith('text/') || file.name.endsWith('.txt')) return 'text'
    if (file.type.startsWith('image/')) return 'image'
    if (file.type.startsWith('audio/')) return 'audio'
    return null
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || [])
    const batchFiles: BatchFile[] = selectedFiles
      .map((file) => {
        const type = getFileType(file)
        if (!type) return null
        return {
          id: Math.random().toString(36).substr(2, 9),
          file,
          type,
          status: 'pending' as const,
        }
      })
      .filter((f): f is BatchFile => f !== null)

    setFiles([...files, ...batchFiles])
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const droppedFiles = Array.from(e.dataTransfer.files)
    const batchFiles: BatchFile[] = droppedFiles
      .map((file) => {
        const type = getFileType(file)
        if (!type) return null
        return {
          id: Math.random().toString(36).substr(2, 9),
          file,
          type,
          status: 'pending' as const,
        }
      })
      .filter((f): f is BatchFile => f !== null)

    setFiles([...files, ...batchFiles])
  }

  const removeFile = (id: string) => {
    setFiles(files.filter((f) => f.id !== id))
  }

  const clearAll = () => {
    setFiles([])
  }

  const processFile = async (batchFile: BatchFile): Promise<BatchFile> => {
    try {
      let result: any

      if (batchFile.type === 'text') {
        const content = await batchFile.file.text()
        const algo = algorithm === 'auto' ? 'xor' : algorithm
        result = obfuscateText(content, algo, key, mode === 'encrypt')
      } else if (batchFile.type === 'image') {
        const algo = algorithm === 'auto' ? 'pixelShuffle' : algorithm
        result = await obfuscateImage(batchFile.file, algo, key, mode === 'encrypt')
      } else if (batchFile.type === 'audio') {
        const algo = algorithm === 'auto' ? 'timeScramble' : algorithm
        result = await obfuscateAudio(batchFile.file, algo, key, mode === 'encrypt')
      }

      return {
        ...batchFile,
        status: 'completed',
        result,
      }
    } catch (error) {
      return {
        ...batchFile,
        status: 'error',
        error: (error as Error).message,
      }
    }
  }

  const handleProcessAll = async () => {
    setProcessing(true)

    for (let i = 0; i < files.length; i++) {
      if (files[i].status === 'completed') continue

      setFiles((prev) =>
        prev.map((f, idx) => (idx === i ? { ...f, status: 'processing' } : f))
      )

      const processed = await processFile(files[i])

      setFiles((prev) =>
        prev.map((f, idx) => (idx === i ? processed : f))
      )
    }

    setProcessing(false)
  }

  const downloadFile = (batchFile: BatchFile) => {
    if (!batchFile.result) return

    if (batchFile.type === 'text') {
      const blob = new Blob([batchFile.result.data], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${mode}ed-${batchFile.file.name}`
      a.click()
      URL.revokeObjectURL(url)
    } else if (batchFile.type === 'image') {
      const a = document.createElement('a')
      a.href = batchFile.result.dataUrl
      a.download = `${mode}ed-${batchFile.file.name.replace(/\.[^.]+$/, '.png')}`
      a.click()
    } else if (batchFile.type === 'audio') {
      const blob = audioBufferToWav(batchFile.result.audioBuffer)
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${mode}ed-${batchFile.file.name.replace(/\.[^.]+$/, '.wav')}`
      a.click()
      URL.revokeObjectURL(url)
    }
  }

  const downloadAll = () => {
    files.filter((f) => f.status === 'completed').forEach((f) => {
      setTimeout(() => downloadFile(f), 100)
    })
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'text':
        return FileText
      case 'image':
        return Image
      case 'audio':
        return Music
      default:
        return FileText
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />
      case 'processing':
        return <Loader className="w-5 h-5 text-primary-500 animate-spin" />
      default:
        return null
    }
  }

  const completedCount = files.filter((f) => f.status === 'completed').length

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">
          Batch Processing
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Mode
            </label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as 'encrypt' | 'decrypt')}
              className="input-field"
            >
              <option value="encrypt">Obfuscate</option>
              <option value="decrypt">Deobfuscate</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Algorithm
            </label>
            <select
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value)}
              className="input-field"
            >
              <option value="auto">Auto (Default per type)</option>
              <option value="xor">XOR (Text)</option>
              <option value="pixelShuffle">Pixel Shuffle (Image)</option>
              <option value="timeScramble">Time Scramble (Audio)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Key (Optional)
            </label>
            <input
              type="text"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="Leave empty for auto"
              className="input-field"
            />
          </div>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="btn-secondary flex items-center space-x-2"
          >
            <Upload className="w-4 h-4" />
            <span>Add Files</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />

          <button
            onClick={handleProcessAll}
            disabled={files.length === 0 || processing}
            className="btn-primary flex items-center space-x-2 disabled:opacity-50"
          >
            <span>{processing ? 'Processing...' : 'Process All'}</span>
          </button>

          <button
            onClick={downloadAll}
            disabled={completedCount === 0}
            className="btn-secondary flex items-center space-x-2 disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>Download All ({completedCount})</span>
          </button>

          <button
            onClick={clearAll}
            disabled={files.length === 0}
            className="btn-ghost flex items-center space-x-2 disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Drop Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        className="card border-2 border-dashed border-gray-300 dark:border-dark-600 hover:border-primary-500 transition-colors duration-200 cursor-pointer"
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="text-center py-12">
          <Upload className="w-16 h-16 mx-auto mb-4 text-gray-400 dark:text-gray-500" />
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-2">
            Drop files here or click to browse
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Supports text, images, and audio files
          </p>
        </div>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              Files ({files.length})
            </h3>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Completed: {completedCount} / {files.length}
            </div>
          </div>

          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {files.map((file) => {
              const Icon = getIcon(file.type)
              return (
                <div
                  key={file.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-dark-900 rounded-lg"
                >
                  <div className="flex items-center space-x-3 flex-1">
                    <Icon className="w-5 h-5 text-gray-500" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                        {file.file.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {file.type} • {(file.file.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {getStatusIcon(file.status)}
                    {file.status === 'completed' && (
                      <button
                        onClick={() => downloadFile(file)}
                        className="btn-ghost py-1 px-3 text-sm"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => removeFile(file.id)}
                      className="btn-ghost py-1 px-3 text-sm text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
