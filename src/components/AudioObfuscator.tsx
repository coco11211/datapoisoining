import { useState, useRef } from 'react'
import { Lock, Unlock, Download, Upload, Key, Shuffle, Music, Play, Pause } from 'lucide-react'
import { obfuscateAudio, audioBufferToWav, generateAudioKey } from '../utils/audioObfuscation'

const algorithms = [
  { id: 'timeScramble', name: 'Time Scramble', needsKey: true, keyType: 'text', defaultKey: '4096', description: 'Shuffle audio chunks in time' },
  { id: 'phaseInvert', name: 'Phase Inversion', needsKey: false, keyType: 'none', defaultKey: 'none', description: 'Invert audio phase' },
  { id: 'sampleXOR', name: 'Sample XOR', needsKey: true, keyType: 'number', defaultKey: '', description: 'XOR audio samples with key' },
  { id: 'reverse', name: 'Reverse Audio', needsKey: false, keyType: 'none', defaultKey: 'none', description: 'Play audio backwards' },
  { id: 'channelSwap', name: 'Channel Swap', needsKey: false, keyType: 'none', defaultKey: 'none', description: 'Swap stereo channels' },
  { id: 'amplitudeMod', name: 'Amplitude Modulation', needsKey: true, keyType: 'text', defaultKey: '10,0.5', description: 'Modulate amplitude' },
  { id: 'bitCrush', name: 'Bit Crush', needsKey: true, keyType: 'number', defaultKey: '8', description: 'Reduce bit depth' },
  { id: 'sampleReduce', name: 'Sample Rate Reduction', needsKey: true, keyType: 'number', defaultKey: '4', description: 'Reduce sample rate' },
]

export default function AudioObfuscator() {
  const [inputAudio, setInputAudio] = useState<File | null>(null)
  const [inputUrl, setInputUrl] = useState<string>('')
  const [outputUrl, setOutputUrl] = useState<string>('')
  const [algorithm, setAlgorithm] = useState('timeScramble')
  const [key, setKey] = useState('4096')
  const [usedKey, setUsedKey] = useState('')
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt')
  const [processing, setProcessing] = useState(false)
  const [playingInput, setPlayingInput] = useState(false)
  const [playingOutput, setPlayingOutput] = useState(false)
  const [metadata, setMetadata] = useState<any>(null)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const inputAudioRef = useRef<HTMLAudioElement>(null)
  const outputAudioRef = useRef<HTMLAudioElement>(null)
  const outputBlobRef = useRef<Blob | null>(null)

  const selectedAlgo = algorithms.find(a => a.id === algorithm)!

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith('audio/')) {
      setInputAudio(file)
      const url = URL.createObjectURL(file)
      setInputUrl(url)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('audio/')) {
      setInputAudio(file)
      const url = URL.createObjectURL(file)
      setInputUrl(url)
    }
  }

  const handleProcess = async () => {
    if (!inputAudio) return

    setProcessing(true)
    try {
      const result = await obfuscateAudio(inputAudio, algorithm, key, mode === 'encrypt')
      const blob = audioBufferToWav(result.audioBuffer)
      const url = URL.createObjectURL(blob)
      setOutputUrl(url)
      setUsedKey(result.key)
      setMetadata(result.metadata)
      outputBlobRef.current = blob
    } catch (error) {
      alert('Error processing audio: ' + (error as Error).message)
    }
    setProcessing(false)
  }

  const handleDownload = () => {
    if (!outputBlobRef.current) return
    const url = URL.createObjectURL(outputBlobRef.current)
    const a = document.createElement('a')
    a.href = url
    a.download = `${mode}ed-audio-${algorithm}-${Date.now()}.wav`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleKeyDownload = () => {
    const keyData = JSON.stringify({
      algorithm,
      key: usedKey,
      metadata,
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
    if (algorithm === 'timeScramble') {
      const chunkSize = 4096
      const seed = generateAudioKey()
      setKey(`${chunkSize},${seed}`)
    } else if (algorithm === 'amplitudeMod') {
      const freq = Math.floor(Math.random() * 20) + 5
      const depth = (Math.random() * 0.5 + 0.3).toFixed(2)
      setKey(`${freq},${depth}`)
    } else if (selectedAlgo.keyType === 'number') {
      setKey(generateAudioKey().toString())
    }
  }

  const toggleInputPlay = () => {
    if (inputAudioRef.current) {
      if (playingInput) {
        inputAudioRef.current.pause()
      } else {
        inputAudioRef.current.play()
      }
      setPlayingInput(!playingInput)
    }
  }

  const toggleOutputPlay = () => {
    if (outputAudioRef.current) {
      if (playingOutput) {
        outputAudioRef.current.pause()
      } else {
        outputAudioRef.current.play()
      }
      setPlayingOutput(!playingOutput)
    }
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Audio Obfuscation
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
              </div>
            </div>
          )}
        </div>

        <button
          onClick={handleProcess}
          disabled={!inputAudio || processing}
          className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Music className="w-5 h-5" />
          <span>
            {processing
              ? 'Processing...'
              : mode === 'encrypt'
              ? 'Obfuscate Audio'
              : 'Deobfuscate Audio'}
          </span>
        </button>
      </div>

      {/* Input/Output */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              Input Audio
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
              accept="audio/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className="border-2 border-dashed border-gray-300 dark:border-dark-600 rounded-lg p-8 text-center min-h-[300px] flex flex-col items-center justify-center bg-gray-50 dark:bg-dark-900 hover:border-primary-500 transition-colors duration-200"
          >
            {inputUrl ? (
              <div className="w-full">
                <Music className="w-16 h-16 mx-auto mb-4 text-primary-600" />
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {inputAudio?.name}
                </p>
                <audio
                  ref={inputAudioRef}
                  src={inputUrl}
                  onEnded={() => setPlayingInput(false)}
                  className="hidden"
                />
                <button
                  onClick={toggleInputPlay}
                  className="btn-primary flex items-center space-x-2 mx-auto"
                >
                  {playingInput ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  <span>{playingInput ? 'Pause' : 'Play'}</span>
                </button>
              </div>
            ) : (
              <div className="text-gray-400 dark:text-gray-500">
                <Music className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg mb-2">Drop audio here or click upload</p>
                <p className="text-sm">Supports MP3, WAV, OGG, M4A</p>
              </div>
            )}
          </div>
        </div>

        {/* Output */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              Output Audio
            </h3>
            <div className="flex space-x-2">
              <button
                onClick={handleDownload}
                disabled={!outputUrl}
                className="btn-ghost flex items-center space-x-2 disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
          <div className="border-2 border-gray-300 dark:border-dark-600 rounded-lg p-8 text-center min-h-[300px] flex flex-col items-center justify-center bg-gray-50 dark:bg-dark-900">
            {outputUrl ? (
              <div className="w-full">
                <Music className="w-16 h-16 mx-auto mb-4 text-primary-600" />
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Processed Audio (WAV)
                </p>
                {metadata && (
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                    <p>Duration: {metadata.duration.toFixed(2)}s</p>
                    <p>Sample Rate: {metadata.sampleRate} Hz</p>
                    <p>Channels: {metadata.channels}</p>
                  </div>
                )}
                <audio
                  ref={outputAudioRef}
                  src={outputUrl}
                  onEnded={() => setPlayingOutput(false)}
                  className="hidden"
                />
                <button
                  onClick={toggleOutputPlay}
                  className="btn-primary flex items-center space-x-2 mx-auto"
                >
                  {playingOutput ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  <span>{playingOutput ? 'Pause' : 'Play'}</span>
                </button>
              </div>
            ) : (
              <div className="text-gray-400 dark:text-gray-500">
                <Music className="w-16 h-16 mx-auto mb-4 opacity-50" />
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
