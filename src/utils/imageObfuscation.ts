export interface ImageObfuscationResult {
  dataUrl: string
  key: string
  algorithm: string
  metadata: {
    width: number
    height: number
    timestamp: string
  }
}

// Pixel Shuffle - shuffle pixels based on seed
export function pixelShuffle(
  imageData: ImageData,
  seed: number,
  encrypt: boolean = true
): ImageData {
  const pixels = imageData.data
  const width = imageData.width
  const height = imageData.height
  const result = new ImageData(width, height)
  const totalPixels = width * height

  // Generate shuffle map
  const indices = Array.from({ length: totalPixels }, (_, i) => i)
  const shuffled = seededShuffle(indices, seed)

  if (encrypt) {
    // Shuffle pixels
    for (let i = 0; i < totalPixels; i++) {
      const srcIdx = i * 4
      const dstIdx = shuffled[i] * 4
      result.data[dstIdx] = pixels[srcIdx]
      result.data[dstIdx + 1] = pixels[srcIdx + 1]
      result.data[dstIdx + 2] = pixels[srcIdx + 2]
      result.data[dstIdx + 3] = pixels[srcIdx + 3]
    }
  } else {
    // Unshuffle pixels
    for (let i = 0; i < totalPixels; i++) {
      const srcIdx = shuffled[i] * 4
      const dstIdx = i * 4
      result.data[dstIdx] = pixels[srcIdx]
      result.data[dstIdx + 1] = pixels[srcIdx + 1]
      result.data[dstIdx + 2] = pixels[srcIdx + 2]
      result.data[dstIdx + 3] = pixels[srcIdx + 3]
    }
  }

  return result
}

// Color Channel Swap
export function colorChannelSwap(
  imageData: ImageData,
  pattern: string
): ImageData {
  const pixels = imageData.data
  const result = new ImageData(imageData.width, imageData.height)

  // Pattern: RGB, RBG, GRB, GBR, BRG, BGR
  const channelMap: { [key: string]: number[] } = {
    RGB: [0, 1, 2],
    RBG: [0, 2, 1],
    GRB: [1, 0, 2],
    GBR: [1, 2, 0],
    BRG: [2, 0, 1],
    BGR: [2, 1, 0],
  }

  const map = channelMap[pattern] || [0, 1, 2]

  for (let i = 0; i < pixels.length; i += 4) {
    result.data[i + map[0]] = pixels[i]
    result.data[i + map[1]] = pixels[i + 1]
    result.data[i + map[2]] = pixels[i + 2]
    result.data[i + 3] = pixels[i + 3] // Alpha unchanged
  }

  return result
}

// XOR each pixel with key
export function pixelXOR(
  imageData: ImageData,
  key: number
): ImageData {
  const pixels = imageData.data
  const result = new ImageData(imageData.width, imageData.height)

  for (let i = 0; i < pixels.length; i += 4) {
    result.data[i] = pixels[i] ^ (key & 0xFF)
    result.data[i + 1] = pixels[i + 1] ^ ((key >> 8) & 0xFF)
    result.data[i + 2] = pixels[i + 2] ^ ((key >> 16) & 0xFF)
    result.data[i + 3] = pixels[i + 3] // Alpha unchanged
  }

  return result
}

// Color Inversion
export function colorInvert(imageData: ImageData): ImageData {
  const pixels = imageData.data
  const result = new ImageData(imageData.width, imageData.height)

  for (let i = 0; i < pixels.length; i += 4) {
    result.data[i] = 255 - pixels[i]
    result.data[i + 1] = 255 - pixels[i + 1]
    result.data[i + 2] = 255 - pixels[i + 2]
    result.data[i + 3] = pixels[i + 3]
  }

  return result
}

// Bit Plane Removal (remove specific bit planes)
export function bitPlaneObfuscation(
  imageData: ImageData,
  planes: number[]
): ImageData {
  const pixels = imageData.data
  const result = new ImageData(imageData.width, imageData.height)

  const mask = planes.reduce((acc, plane) => acc | (1 << plane), 0)

  for (let i = 0; i < pixels.length; i += 4) {
    result.data[i] = pixels[i] ^ mask
    result.data[i + 1] = pixels[i + 1] ^ mask
    result.data[i + 2] = pixels[i + 2] ^ mask
    result.data[i + 3] = pixels[i + 3]
  }

  return result
}

// Block Shuffle - shuffle image in blocks
export function blockShuffle(
  imageData: ImageData,
  blockSize: number,
  seed: number,
  encrypt: boolean = true
): ImageData {
  const width = imageData.width
  const height = imageData.height
  const result = new ImageData(width, height)

  const blocksX = Math.floor(width / blockSize)
  const blocksY = Math.floor(height / blockSize)
  const totalBlocks = blocksX * blocksY

  const blockIndices = Array.from({ length: totalBlocks }, (_, i) => i)
  const shuffled = seededShuffle(blockIndices, seed)

  if (encrypt) {
    for (let i = 0; i < totalBlocks; i++) {
      const srcBlockIdx = i
      const dstBlockIdx = shuffled[i]
      copyBlock(imageData, result, srcBlockIdx, dstBlockIdx, blockSize, blocksX)
    }
  } else {
    for (let i = 0; i < totalBlocks; i++) {
      const srcBlockIdx = shuffled[i]
      const dstBlockIdx = i
      copyBlock(imageData, result, srcBlockIdx, dstBlockIdx, blockSize, blocksX)
    }
  }

  return result
}

function copyBlock(
  src: ImageData,
  dst: ImageData,
  srcBlockIdx: number,
  dstBlockIdx: number,
  blockSize: number,
  blocksX: number
) {
  const srcX = (srcBlockIdx % blocksX) * blockSize
  const srcY = Math.floor(srcBlockIdx / blocksX) * blockSize
  const dstX = (dstBlockIdx % blocksX) * blockSize
  const dstY = Math.floor(dstBlockIdx / blocksX) * blockSize

  for (let y = 0; y < blockSize; y++) {
    for (let x = 0; x < blockSize; x++) {
      const srcIdx = ((srcY + y) * src.width + (srcX + x)) * 4
      const dstIdx = ((dstY + y) * dst.width + (dstX + x)) * 4

      if (srcIdx < src.data.length && dstIdx < dst.data.length) {
        dst.data[dstIdx] = src.data[srcIdx]
        dst.data[dstIdx + 1] = src.data[srcIdx + 1]
        dst.data[dstIdx + 2] = src.data[srcIdx + 2]
        dst.data[dstIdx + 3] = src.data[srcIdx + 3]
      }
    }
  }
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
export function generateImageKey(): number {
  return Math.floor(Math.random() * 0xFFFFFF)
}

// Main obfuscation function
export async function obfuscateImage(
  file: File,
  algorithm: string,
  key: string,
  encrypt: boolean = true
): Promise<ImageObfuscationResult> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const reader = new FileReader()

    reader.onload = (e) => {
      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = img.width
        canvas.height = img.height
        const ctx = canvas.getContext('2d')!
        ctx.drawImage(img, 0, 0)

        let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        let actualKey = key
        let result: ImageData

        switch (algorithm) {
          case 'pixelShuffle':
            const seed = parseInt(key) || Math.floor(Math.random() * 1000000)
            result = pixelShuffle(imageData, seed, encrypt)
            actualKey = seed.toString()
            break
          case 'colorSwap':
            const pattern = key || 'BGR'
            result = colorChannelSwap(imageData, pattern)
            actualKey = pattern
            break
          case 'pixelXOR':
            const xorKey = parseInt(key) || generateImageKey()
            result = pixelXOR(imageData, xorKey)
            actualKey = xorKey.toString()
            break
          case 'colorInvert':
            result = colorInvert(imageData)
            actualKey = 'none'
            break
          case 'bitPlane':
            const planes = key ? key.split(',').map(Number) : [0, 1]
            result = bitPlaneObfuscation(imageData, planes)
            actualKey = planes.join(',')
            break
          case 'blockShuffle':
            const [blockSize, blockSeed] = key ? key.split(',') : ['32', Math.floor(Math.random() * 1000000).toString()]
            result = blockShuffle(imageData, parseInt(blockSize), parseInt(blockSeed), encrypt)
            actualKey = `${blockSize},${blockSeed}`
            break
          default:
            result = imageData
            actualKey = 'none'
        }

        ctx.putImageData(result, 0, 0)
        const dataUrl = canvas.toDataURL('image/png')

        resolve({
          dataUrl,
          key: actualKey,
          algorithm,
          metadata: {
            width: canvas.width,
            height: canvas.height,
            timestamp: new Date().toISOString(),
          },
        })
      }

      img.onerror = () => reject(new Error('Failed to load image'))
      img.src = e.target?.result as string
    }

    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsDataURL(file)
  })
}
