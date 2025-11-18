import { useState, useRef } from 'react'
import { Lock, Unlock, Download, Upload, Key, Shuffle, Image as ImageIcon } from 'lucide-react'
import { obfuscateImage, generateImageKey } from '../utils/imageObfuscation'

const algorithms = [
  { id: 'pixelShuffle', name: 'Pixel Shuffle', needsKey: true, keyType: 'number', defaultKey: '', description: 'Randomly shuffle all pixels' },
  { id: 'colorSwap', name: 'Color Channel Swap', needsKey: true, keyType: 'select', defaultKey: 'BGR', options: ['RGB', 'RBG', 'GRB', 'GBR', 'BRG', 'BGR'], description: 'Swap RGB color channels' },
  { id: 'pixelXOR', name: 'Pixel XOR', needsKey: true, keyType: 'number', defaultKey: '', description: 'XOR each pixel with key' },
  { id: 'colorInvert', name: 'Color Inversion', needsKey: false, keyType: 'none', defaultKey: 'none', description: 'Invert all colors' },
  { id: 'bitPlane', name: 'Bit Plane Manipulation', needsKey: true, keyType: 'text', defaultKey: '0,1', description: 'Toggle specific bit planes' },
  { id: 'blockShuffle', name: 'Block Shuffle', needsKey: true, keyType: 'text', defaultKey: '32', description: 'Shuffle image blocks' },
]

export default function ImageObfuscator() {
  const [inputImage, setInputImage] = useState<File | null>(null)
  const [inputPreview, setInputPreview] = useState<string>('')
  const [outputPreview, setOutputPreview] = useState<string>('')
  const [algorithm, setAlgorithm] = useState('pixelShuffle')
  const [key, setKey] = useState('')
  const [usedKey, setUsedKey] = useState('')
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt')
  const [processing, setProcessing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const selectedAlgo = algorithms.find(a => a.id === algorithm)!

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith('image/')) {
      setInputImage(file)
      const reader = new FileReader()
      reader.onload = (event) => {
        setInputPreview(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('image/')) {
      setInputImage(file)
      const reader = new FileReader()
      reader.onload = (event) => {
        setInputPreview(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleProcess = async () => {
    if (!inputImage) return

    setProcessing(true)
    try {
      const result = await obfuscateImage(inputImage, algorithm, key, mode === 'encrypt')
      setOutputPreview(result.dataUrl)
      setUsedKey(result.key)
    } catch (error) {
      alert('Error processing image: ' + (error as Error).message)
    }
    setProcessing(false)
  }

  const handleDownload = () => {
    if (!outputPreview) return
    const a = document.createElement('a')
    a.href = outputPreview
    a.download = `${mode}ed-image-${algorithm}-${Date.now()}.png`
    a.click()
  }

  const handleKeyDownload = () => {
    const keyData = JSON.stringify({
      algorithm,
      key: usedKey,
      timestamp: new Date().toISOString(),
    }, null, 2)
    const blob = new Blob([keyData], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `key-${algorithm}-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleGenerateKey = () => {
    if (selectedAlgo.keyType === 'number') {
      if (algorithm === 'blockShuffle') {
        setKey(`32,${Math.floor(Math.random() * 1000000)}`)
      } else {
        setKey(generateImageKey().toString())
      }
    } else if (selectedAlgo.keyType === 'text') {
      if (algorithm === 'bitPlane') {
        const bits = [0, 1, 2, 3, 4, 5, 6, 7]
        const selected = bits.sort(() => Math.random() - 0.5).slice(0, 2)
        setKey(selected.join(','))
      }
    }
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Image Obfuscation
          </h2>
          <div className="flex space-x-2">
            <button
              onClick={() => setMode('encrypt')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                mode === 'encrypt'
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                  : 'bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              <Lock className="w-4 h-4" />
              <span>Obfuscate</span>
            </button>
            <button
              onClick={() => setMode('decrypt')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                mode === 'decrypt'
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                  : 'bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              <Unlock className="w-4 h-4" />
              <span>Deobfuscate</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Algorithm
            </label>
            <select
              value={algorithm}
              onChange={(e) => {
                setAlgorithm(e.target.value)
                const algo = algorithms.find(a => a.id === e.target.value)
                setKey(algo?.defaultKey || '')
              }}
              className="input-field"
            >
              {algorithms.map((algo) => (
                <option key={algo.id} value={algo.id}>
                  {algo.name}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              {selectedAlgo.description}
            </p>
          </div>

          {selectedAlgo.needsKey && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Key
              </label>
              <div className="flex space-x-2">
                {selectedAlgo.keyType === 'select' ? (
                  <select
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    className="input-field"
                  >
                    {selectedAlgo.options?.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <>
                    <input
                      type="text"
                      value={key}
                      onChange={(e) => setKey(e.target.value)}
                      placeholder={`Enter key`}
                      className="input-field"
                    />
                    <button
                      onClick={handleGenerateKey}
                      className="btn-secondary flex items-center space-x-2"
                    >
                      <Shuffle className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        <button
          onClick={handleProcess}
          disabled={!inputImage || processing}
          className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ImageIcon className="w-5 h-5" />
          <span>
            {processing
              ? 'Processing...'
              : mode === 'encrypt'
              ? 'Obfuscate Image'
              : 'Deobfuscate Image'}
          </span>
        </button>
      </div>

      {/* Input/Output */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              Input Image
            </h3>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="btn-ghost flex items-center space-x-2"
            >
              <Upload className="w-4 h-4" />
              <span>Upload</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className="border-2 border-dashed border-gray-300 dark:border-dark-600 rounded-lg p-8 text-center min-h-[400px] flex items-center justify-center bg-gray-50 dark:bg-dark-900 hover:border-primary-500 transition-colors duration-200"
          >
            {inputPreview ? (
              <img
                src={inputPreview}
                alt="Input"
                className="max-w-full max-h-[400px] rounded-lg shadow-lg"
              />
            ) : (
              <div className="text-gray-400 dark:text-gray-500">
                <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg mb-2">Drop image here or click upload</p>
                <p className="text-sm">Supports PNG, JPG, GIF, WebP</p>
              </div>
            )}
          </div>
        </div>

        {/* Output */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              Output Image
            </h3>
            <div className="flex space-x-2">
              <button
                onClick={handleDownload}
                disabled={!outputPreview}
                className="btn-ghost flex items-center space-x-2 disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
          <div className="border-2 border-gray-300 dark:border-dark-600 rounded-lg p-8 text-center min-h-[400px] flex items-center justify-center bg-gray-50 dark:bg-dark-900">
            {outputPreview ? (
              <img
                src={outputPreview}
                alt="Output"
                className="max-w-full max-h-[400px] rounded-lg shadow-lg"
              />
            ) : (
              <div className="text-gray-400 dark:text-gray-500">
                <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">Output will appear here</p>
              </div>
            )}
          </div>
          {usedKey && usedKey !== 'none' && (
            <div className="mt-4">
              <button
                onClick={handleKeyDownload}
                className="text-sm text-primary-600 hover:text-primary-700 flex items-center space-x-1"
              >
                <Key className="w-4 h-4" />
                <span>Save Key: {usedKey}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
