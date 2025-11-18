export interface AudioObfuscationResult {
  audioBuffer: AudioBuffer
  key: string
  algorithm: string
  metadata: {
    duration: number
    sampleRate: number
    channels: number
    timestamp: string
  }
}

// Time-based scrambling - shuffle audio chunks
export function timeScramble(
  audioBuffer: AudioBuffer,
  seed: number,
  chunkSize: number = 4096,
  encrypt: boolean = true
): AudioBuffer {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
  const channels = audioBuffer.numberOfChannels
  const sampleRate = audioBuffer.sampleRate
  const length = audioBuffer.length
  const result = audioContext.createBuffer(channels, length, sampleRate)

  const chunksPerChannel = Math.floor(length / chunkSize)
  const indices = Array.from({ length: chunksPerChannel }, (_, i) => i)
  const shuffled = seededShuffle(indices, seed)

  for (let channel = 0; channel < channels; channel++) {
    const inputData = audioBuffer.getChannelData(channel)
    const outputData = result.getChannelData(channel)

    if (encrypt) {
      // Shuffle chunks
      for (let i = 0; i < chunksPerChannel; i++) {
        const srcStart = i * chunkSize
        const dstStart = shuffled[i] * chunkSize
        for (let j = 0; j < chunkSize && srcStart + j < length; j++) {
          outputData[dstStart + j] = inputData[srcStart + j]
        }
      }
    } else {
      // Unshuffle chunks
      for (let i = 0; i < chunksPerChannel; i++) {
        const srcStart = shuffled[i] * chunkSize
        const dstStart = i * chunkSize
        for (let j = 0; j < chunkSize && dstStart + j < length; j++) {
          outputData[dstStart + j] = inputData[srcStart + j]
        }
      }
    }

    // Copy remaining samples
    const remainingStart = chunksPerChannel * chunkSize
    for (let i = remainingStart; i < length; i++) {
      outputData[i] = inputData[i]
    }
  }

  return result
}

// Phase inversion
export function phaseInversion(audioBuffer: AudioBuffer): AudioBuffer {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
  const channels = audioBuffer.numberOfChannels
  const length = audioBuffer.length
  const sampleRate = audioBuffer.sampleRate
  const result = audioContext.createBuffer(channels, length, sampleRate)

  for (let channel = 0; channel < channels; channel++) {
    const inputData = audioBuffer.getChannelData(channel)
    const outputData = result.getChannelData(channel)

    for (let i = 0; i < length; i++) {
      outputData[i] = -inputData[i]
    }
  }

  return result
}

// Sample XOR with pattern
export function sampleXOR(
  audioBuffer: AudioBuffer,
  key: number
): AudioBuffer {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
  const channels = audioBuffer.numberOfChannels
  const length = audioBuffer.length
  const sampleRate = audioBuffer.sampleRate
  const result = audioContext.createBuffer(channels, length, sampleRate)

  // Convert key to a float between -1 and 1
  const xorValue = ((key % 65536) / 65536) * 2 - 1

  for (let channel = 0; channel < channels; channel++) {
    const inputData = audioBuffer.getChannelData(channel)
    const outputData = result.getChannelData(channel)

    for (let i = 0; i < length; i++) {
      // XOR-like operation in audio domain
      outputData[i] = inputData[i] * (1 - Math.abs(xorValue)) + xorValue * Math.sign(inputData[i])
    }
  }

  return result
}

// Reverse audio
export function reverseAudio(audioBuffer: AudioBuffer): AudioBuffer {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
  const channels = audioBuffer.numberOfChannels
  const length = audioBuffer.length
  const sampleRate = audioBuffer.sampleRate
  const result = audioContext.createBuffer(channels, length, sampleRate)

  for (let channel = 0; channel < channels; channel++) {
    const inputData = audioBuffer.getChannelData(channel)
    const outputData = result.getChannelData(channel)

    for (let i = 0; i < length; i++) {
      outputData[i] = inputData[length - 1 - i]
    }
  }

  return result
}

// Channel swap (for stereo)
export function channelSwap(audioBuffer: AudioBuffer): AudioBuffer {
  if (audioBuffer.numberOfChannels < 2) return audioBuffer

  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
  const length = audioBuffer.length
  const sampleRate = audioBuffer.sampleRate
  const result = audioContext.createBuffer(2, length, sampleRate)

  const leftInput = audioBuffer.getChannelData(0)
  const rightInput = audioBuffer.getChannelData(1)
  const leftOutput = result.getChannelData(0)
  const rightOutput = result.getChannelData(1)

  for (let i = 0; i < length; i++) {
    leftOutput[i] = rightInput[i]
    rightOutput[i] = leftInput[i]
  }

  return result
}

// Amplitude modulation
export function amplitudeModulation(
  audioBuffer: AudioBuffer,
  frequency: number,
  depth: number = 0.5
): AudioBuffer {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
  const channels = audioBuffer.numberOfChannels
  const length = audioBuffer.length
  const sampleRate = audioBuffer.sampleRate
  const result = audioContext.createBuffer(channels, length, sampleRate)

  for (let channel = 0; channel < channels; channel++) {
    const inputData = audioBuffer.getChannelData(channel)
    const outputData = result.getChannelData(channel)

    for (let i = 0; i < length; i++) {
      const modulator = 1 + depth * Math.sin(2 * Math.PI * frequency * i / sampleRate)
      outputData[i] = inputData[i] * modulator
    }
  }

  return result
}

// Bit crush effect
export function bitCrush(
  audioBuffer: AudioBuffer,
  bits: number
): AudioBuffer {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
  const channels = audioBuffer.numberOfChannels
  const length = audioBuffer.length
  const sampleRate = audioBuffer.sampleRate
  const result = audioContext.createBuffer(channels, length, sampleRate)

  const step = Math.pow(2, bits)

  for (let channel = 0; channel < channels; channel++) {
    const inputData = audioBuffer.getChannelData(channel)
    const outputData = result.getChannelData(channel)

    for (let i = 0; i < length; i++) {
      outputData[i] = Math.round(inputData[i] * step) / step
    }
  }

  return result
}

// Sample rate reduction
export function sampleRateReduction(
  audioBuffer: AudioBuffer,
  factor: number
): AudioBuffer {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
  const channels = audioBuffer.numberOfChannels
  const length = audioBuffer.length
  const sampleRate = audioBuffer.sampleRate
  const result = audioContext.createBuffer(channels, length, sampleRate)

  for (let channel = 0; channel < channels; channel++) {
    const inputData = audioBuffer.getChannelData(channel)
    const outputData = result.getChannelData(channel)

    let hold = 0
    for (let i = 0; i < length; i++) {
      if (i % factor === 0) {
        hold = inputData[i]
      }
      outputData[i] = hold
    }
  }

  return result
}

// Seeded shuffle utility
function seededShuffle<T>(array: T[], seed: number): T[] {
  const random = seededRandom(seed)
  const result = [...array]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function seededRandom(seed: number) {
  return function() {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
}

// Generate random key
export function generateAudioKey(): number {
  return Math.floor(Math.random() * 1000000)
}

// Main obfuscation function
export async function obfuscateAudio(
  file: File,
  algorithm: string,
  key: string,
  encrypt: boolean = true
): Promise<AudioObfuscationResult> {
  const arrayBuffer = await file.arrayBuffer()
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
  const audioBuffer = await audioContext.decodeAudioData(arrayBuffer)

  let result: AudioBuffer
  let actualKey = key

  switch (algorithm) {
    case 'timeScramble':
      const [chunkSize, seed] = key ? key.split(',') : ['4096', generateAudioKey().toString()]
      result = timeScramble(audioBuffer, parseInt(seed), parseInt(chunkSize), encrypt)
      actualKey = `${chunkSize},${seed}`
      break
    case 'phaseInvert':
      result = phaseInversion(audioBuffer)
      actualKey = 'none'
      break
    case 'sampleXOR':
      const xorKey = parseInt(key) || generateAudioKey()
      result = sampleXOR(audioBuffer, xorKey)
      actualKey = xorKey.toString()
      break
    case 'reverse':
      result = reverseAudio(audioBuffer)
      actualKey = 'none'
      break
    case 'channelSwap':
      result = channelSwap(audioBuffer)
      actualKey = 'none'
      break
    case 'amplitudeMod':
      const [freq, depth] = key ? key.split(',') : ['10', '0.5']
      result = amplitudeModulation(audioBuffer, parseFloat(freq), parseFloat(depth))
      actualKey = `${freq},${depth}`
      break
    case 'bitCrush':
      const bits = parseInt(key) || 8
      result = bitCrush(audioBuffer, bits)
      actualKey = bits.toString()
      break
    case 'sampleReduce':
      const factor = parseInt(key) || 4
      result = sampleRateReduction(audioBuffer, factor)
      actualKey = factor.toString()
      break
    default:
      result = audioBuffer
      actualKey = 'none'
  }

  return {
    audioBuffer: result,
    key: actualKey,
    algorithm,
    metadata: {
      duration: result.duration,
      sampleRate: result.sampleRate,
      channels: result.numberOfChannels,
      timestamp: new Date().toISOString(),
    },
  }
}

// Convert AudioBuffer to WAV blob
export function audioBufferToWav(audioBuffer: AudioBuffer): Blob {
  const numberOfChannels = audioBuffer.numberOfChannels
  const length = audioBuffer.length * numberOfChannels * 2
  const sampleRate = audioBuffer.sampleRate
  const buffer = new ArrayBuffer(44 + length)
  const view = new DataView(buffer)

  // WAV header
  writeString(view, 0, 'RIFF')
  view.setUint32(4, 36 + length, true)
  writeString(view, 8, 'WAVE')
  writeString(view, 12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, numberOfChannels, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * numberOfChannels * 2, true)
  view.setUint16(32, numberOfChannels * 2, true)
  view.setUint16(34, 16, true)
  writeString(view, 36, 'data')
  view.setUint32(40, length, true)

  // Write audio data
  const channels = []
  for (let i = 0; i < numberOfChannels; i++) {
    channels.push(audioBuffer.getChannelData(i))
  }

  let offset = 44
  for (let i = 0; i < audioBuffer.length; i++) {
    for (let channel = 0; channel < numberOfChannels; channel++) {
      const sample = Math.max(-1, Math.min(1, channels[channel][i]))
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7FFF, true)
      offset += 2
    }
  }

  return new Blob([buffer], { type: 'audio/wav' })
}

function writeString(view: DataView, offset: number, string: string) {
  for (let i = 0; i < string.length; i++) {
    view.setUint8(offset + i, string.charCodeAt(i))
  }
}
