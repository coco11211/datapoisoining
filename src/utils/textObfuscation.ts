export interface ObfuscationResult {
  data: string
  key: string
  algorithm: string
  metadata?: any
}

// Caesar Cipher
export function caesarCipher(text: string, shift: number, encrypt: boolean = true): string {
  const direction = encrypt ? shift : -shift
  return text
    .split('')
    .map((char) => {
      if (char.match(/[a-z]/i)) {
        const code = char.charCodeAt(0)
        const base = code >= 65 && code <= 90 ? 65 : 97
        return String.fromCharCode(((code - base + direction + 26) % 26) + base)
      }
      return char
    })
    .join('')
}

// XOR Encryption
export function xorEncrypt(text: string, key: string): string {
  let result = ''
  for (let i = 0; i < text.length; i++) {
    result += String.fromCharCode(
      text.charCodeAt(i) ^ key.charCodeAt(i % key.length)
    )
  }
  return btoa(result) // Base64 encode for safe storage
}

export function xorDecrypt(encodedText: string, key: string): string {
  const text = atob(encodedText) // Base64 decode
  let result = ''
  for (let i = 0; i < text.length; i++) {
    result += String.fromCharCode(
      text.charCodeAt(i) ^ key.charCodeAt(i % key.length)
    )
  }
  return result
}

// Character Substitution Cipher
export function substitutionCipher(
  text: string,
  key: string,
  encrypt: boolean = true
): string {
  const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  const shuffledKey = key.padEnd(62, alphabet).slice(0, 62)

  return text
    .split('')
    .map((char) => {
      const index = alphabet.indexOf(char)
      if (index === -1) return char
      return encrypt ? shuffledKey[index] : alphabet[shuffledKey.indexOf(char)]
    })
    .join('')
}

// Reverse Text
export function reverseText(text: string): string {
  return text.split('').reverse().join('')
}

// Advanced Base64 with custom encoding
export function customBase64(text: string, key: string, encrypt: boolean = true): string {
  if (encrypt) {
    // First XOR, then Base64
    const xored = xorEncrypt(text, key)
    return xored
  } else {
    // Reverse: Base64 decode, then XOR decrypt
    return xorDecrypt(text, key)
  }
}

// Word Shuffle
export function wordShuffle(text: string, seed: number, encrypt: boolean = true): string {
  const words = text.split(' ')
  if (!encrypt) {
    // For decryption, we need to reverse the shuffle
    // This requires the same seed
    const indices = words.map((_, i) => i)
    const shuffled = seededShuffle([...indices], seed)
    const result = new Array(words.length)
    shuffled.forEach((shuffledIndex, originalIndex) => {
      result[shuffledIndex] = words[originalIndex]
    })
    return result.join(' ')
  } else {
    // For encryption, shuffle the words
    const indices = words.map((_, i) => i)
    const shuffled = seededShuffle([...indices], seed)
    return shuffled.map((i) => words[i]).join(' ')
  }
}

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

// ROT13 (special case of Caesar)
export function rot13(text: string): string {
  return caesarCipher(text, 13, true)
}

// Byte Shift
export function byteShift(text: string, shift: number, encrypt: boolean = true): string {
  const direction = encrypt ? shift : -shift
  return text
    .split('')
    .map((char) => String.fromCharCode((char.charCodeAt(0) + direction) % 65536))
    .join('')
}

// Atbash Cipher (reverse alphabet)
export function atbashCipher(text: string): string {
  return text
    .split('')
    .map((char) => {
      if (char.match(/[a-z]/i)) {
        const code = char.charCodeAt(0)
        const base = code >= 65 && code <= 90 ? 65 : 97
        return String.fromCharCode(base + (25 - (code - base)))
      }
      return char
    })
    .join('')
}

// Generate random key
export function generateRandomKey(length: number = 16): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()'
  let key = ''
  for (let i = 0; i < length; i++) {
    key += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return key
}

// Main obfuscation function
export function obfuscateText(
  text: string,
  algorithm: string,
  key: string,
  encrypt: boolean = true
): ObfuscationResult {
  let result = ''
  let actualKey = key

  switch (algorithm) {
    case 'caesar':
      const shift = parseInt(key) || 13
      result = caesarCipher(text, shift, encrypt)
      actualKey = shift.toString()
      break
    case 'xor':
      if (!key) actualKey = generateRandomKey(16)
      result = encrypt ? xorEncrypt(text, actualKey) : xorDecrypt(text, actualKey)
      break
    case 'substitution':
      if (!key) actualKey = generateRandomKey(62)
      result = substitutionCipher(text, actualKey, encrypt)
      break
    case 'reverse':
      result = reverseText(text)
      actualKey = 'none'
      break
    case 'rot13':
      result = rot13(text)
      actualKey = '13'
      break
    case 'atbash':
      result = atbashCipher(text)
      actualKey = 'none'
      break
    case 'wordShuffle':
      const seed = parseInt(key) || Math.floor(Math.random() * 1000000)
      result = wordShuffle(text, seed, encrypt)
      actualKey = seed.toString()
      break
    case 'byteShift':
      const byteShiftVal = parseInt(key) || 128
      result = byteShift(text, byteShiftVal, encrypt)
      actualKey = byteShiftVal.toString()
      break
    case 'customBase64':
      if (!key) actualKey = generateRandomKey(16)
      result = customBase64(text, actualKey, encrypt)
      break
    default:
      result = text
      actualKey = 'none'
  }

  return {
    data: result,
    key: actualKey,
    algorithm,
    metadata: {
      timestamp: new Date().toISOString(),
      originalLength: text.length,
      obfuscatedLength: result.length,
    },
  }
}
