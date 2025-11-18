import { useState } from 'react'
import { Lock, Unlock, Copy, Download, Upload, Key, Shuffle, RefreshCw } from 'lucide-react'
import { obfuscateText, generateRandomKey } from '../utils/textObfuscation'

const algorithms = [
  { id: 'caesar', name: 'Caesar Cipher', needsKey: true, keyType: 'number', defaultKey: '13' },
  { id: 'xor', name: 'XOR Encryption', needsKey: true, keyType: 'text', defaultKey: '' },
  { id: 'substitution', name: 'Substitution Cipher', needsKey: true, keyType: 'text', defaultKey: '' },
  { id: 'reverse', name: 'Reverse Text', needsKey: false, keyType: 'none', defaultKey: 'none' },
  { id: 'rot13', name: 'ROT13', needsKey: false, keyType: 'none', defaultKey: '13' },
  { id: 'atbash', name: 'Atbash Cipher', needsKey: false, keyType: 'none', defaultKey: 'none' },
  { id: 'wordShuffle', name: 'Word Shuffle', needsKey: true, keyType: 'number', defaultKey: '' },
  { id: 'byteShift', name: 'Byte Shift', needsKey: true, keyType: 'number', defaultKey: '128' },
  { id: 'customBase64', name: 'Custom Base64', needsKey: true, keyType: 'text', defaultKey: '' },
]

export default function TextObfuscator() {
  const [inputText, setInputText] = useState('')
  const [outputText, setOutputText] = useState('')
  const [algorithm, setAlgorithm] = useState('xor')
  const [key, setKey] = useState('')
  const [usedKey, setUsedKey] = useState('')
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt')
  const [copied, setCopied] = useState(false)

  const selectedAlgo = algorithms.find(a => a.id === algorithm)!

  const handleProcess = () => {
    try {
      const result = obfuscateText(inputText, algorithm, key, mode === 'encrypt')
      setOutputText(result.data)
      setUsedKey(result.key)
    } catch (error) {
      alert('Error processing text: ' + (error as Error).message)
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(outputText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const blob = new Blob([outputText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${mode}ed-text-${algorithm}-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)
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
      setKey(Math.floor(Math.random() * 1000000).toString())
    } else if (selectedAlgo.keyType === 'text') {
      setKey(generateRandomKey(16))
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setInputText(event.target?.result as string)
      }
      reader.readAsText(file)
    }
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Text Obfuscation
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
          </div>

          {selectedAlgo.needsKey && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Key {selectedAlgo.keyType === 'number' ? '(Number)' : '(Text)'}
              </label>
              <div className="flex space-x-2">
                <input
                  type={selectedAlgo.keyType === 'number' ? 'number' : 'text'}
                  value={key}
                  onChange={(e) => setKey(e.target.value)}
                  placeholder={`Enter ${selectedAlgo.keyType} key`}
                  className="input-field"
                />
                <button
                  onClick={handleGenerateKey}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <Shuffle className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={handleProcess}
          disabled={!inputText}
          className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RefreshCw className="w-5 h-5" />
          <span>{mode === 'encrypt' ? 'Obfuscate' : 'Deobfuscate'} Text</span>
        </button>
      </div>

      {/* Input/Output */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              Input Text
            </h3>
            <label className="btn-ghost cursor-pointer flex items-center space-x-2">
              <Upload className="w-4 h-4" />
              <span>Upload</span>
              <input
                type="file"
                accept=".txt"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Enter text to obfuscate..."
            className="input-field min-h-[400px] font-mono text-sm resize-none"
          />
          <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {inputText.length} characters
          </div>
        </div>

        {/* Output */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              Output Text
            </h3>
            <div className="flex space-x-2">
              <button
                onClick={handleCopy}
                disabled={!outputText}
                className="btn-ghost flex items-center space-x-2 disabled:opacity-50"
              >
                <Copy className="w-4 h-4" />
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
              <button
                onClick={handleDownload}
                disabled={!outputText}
                className="btn-ghost flex items-center space-x-2 disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
          <textarea
            value={outputText}
            readOnly
            placeholder="Output will appear here..."
            className="input-field min-h-[400px] font-mono text-sm resize-none bg-gray-50 dark:bg-dark-900"
          />
          <div className="mt-2 flex items-center justify-between">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {outputText.length} characters
            </div>
            {usedKey && usedKey !== 'none' && (
              <button
                onClick={handleKeyDownload}
                className="text-sm text-primary-600 hover:text-primary-700 flex items-center space-x-1"
              >
                <Key className="w-4 h-4" />
                <span>Save Key: {usedKey}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
