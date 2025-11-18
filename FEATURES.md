# Feature Documentation

Complete documentation of all features in Data Poisoning Lab.

## 🔤 Text Obfuscation Algorithms

### Caesar Cipher
**Description**: Classic shift-based encryption where each letter is shifted by a fixed number.

**Key Type**: Number (shift amount)
**Default Key**: 13
**Reversible**: Yes (use negative shift)

**Use Case**: Educational, simple obfuscation
**Strength**: Low (easily broken with frequency analysis)

**Example**:
```
Input:  "HELLO WORLD"
Key:    3
Output: "KHOOR ZRUOG"
```

---

### XOR Encryption
**Description**: Fast bitwise encryption using XOR operation with a key.

**Key Type**: Text (any string)
**Default Key**: Auto-generated 16 characters
**Reversible**: Yes (XOR is self-inverse)

**Use Case**: Strong obfuscation, binary-safe
**Strength**: High (depends on key strength)

**Example**:
```
Input:  "SECRET"
Key:    "KEY123"
Output: Base64-encoded XOR result
```

---

### Substitution Cipher
**Description**: Maps each character to another based on a substitution alphabet.

**Key Type**: Text (62 character substitution key)
**Default Key**: Auto-generated
**Reversible**: Yes (reverse mapping)

**Use Case**: Character-level obfuscation
**Strength**: Medium

---

### Reverse Text
**Description**: Simply reverses the entire text string.

**Key Type**: None
**Reversible**: Yes (reverse again)

**Use Case**: Quick, simple obfuscation
**Strength**: Very Low

**Example**:
```
Input:  "HELLO"
Output: "OLLEH"
```

---

### ROT13
**Description**: Special case of Caesar cipher with shift of 13.

**Key Type**: None (always 13)
**Reversible**: Yes (ROT13 again)

**Use Case**: Internet classic, spoiler protection
**Strength**: Very Low (well-known)

---

### Atbash Cipher
**Description**: Reverses the alphabet (A↔Z, B↔Y, etc.).

**Key Type**: None
**Reversible**: Yes (Atbash again)

**Use Case**: Historical cipher, simple obfuscation
**Strength**: Low

---

### Word Shuffle
**Description**: Randomly shuffles words based on a seed.

**Key Type**: Number (random seed)
**Default Key**: Auto-generated
**Reversible**: Yes (same seed restores order)

**Use Case**: Word-level scrambling
**Strength**: Medium

---

### Byte Shift
**Description**: Shifts each character's byte value by a fixed amount.

**Key Type**: Number (shift amount)
**Default Key**: 128
**Reversible**: Yes (negative shift)

**Use Case**: Binary data obfuscation
**Strength**: Low

---

### Custom Base64
**Description**: Combines XOR encryption with Base64 encoding.

**Key Type**: Text
**Default Key**: Auto-generated
**Reversible**: Yes (decode then XOR)

**Use Case**: Text-safe binary obfuscation
**Strength**: High

---

## 🖼️ Image Obfuscation Algorithms

### Pixel Shuffle
**Description**: Randomly shuffles all pixels in the image using a seeded shuffle.

**Key Type**: Number (random seed)
**Default Key**: Auto-generated
**Reversible**: Yes (same seed restores pixel order)

**Use Case**: Complete image scrambling
**Strength**: Very High (image becomes pure noise)
**Performance**: Slow for large images

**Visual Effect**: Image becomes unrecognizable static

---

### Color Channel Swap
**Description**: Rearranges RGB color channels (e.g., RGB → BGR).

**Key Type**: Selection (RGB, RBG, GRB, GBR, BRG, BGR)
**Default Key**: BGR
**Reversible**: Yes (reverse pattern)

**Use Case**: Color-based obfuscation
**Strength**: Low (structure visible)
**Performance**: Very Fast

**Visual Effect**: Colors become strange but structure remains

---

### Pixel XOR
**Description**: Performs XOR operation on each pixel's RGB values.

**Key Type**: Number (XOR key)
**Default Key**: Auto-generated
**Reversible**: Yes (XOR again with same key)

**Use Case**: Color value manipulation
**Strength**: Medium
**Performance**: Fast

**Visual Effect**: Colors shift, creates negative-like effect

---

### Color Inversion
**Description**: Inverts all color values (255 - original).

**Key Type**: None
**Reversible**: Yes (invert again)

**Use Case**: Quick visual change
**Strength**: Very Low
**Performance**: Very Fast

**Visual Effect**: Perfect negative image

---

### Bit Plane Manipulation
**Description**: Toggles specific bit planes in pixel values.

**Key Type**: Text (comma-separated bit indices, 0-7)
**Default Key**: "0,1"
**Reversible**: Yes (toggle same bits again)

**Use Case**: Subtle obfuscation, steganography preparation
**Strength**: Low to Medium
**Performance**: Fast

**Visual Effect**: Subtle to moderate changes depending on bits

---

### Block Shuffle
**Description**: Divides image into blocks and shuffles them.

**Key Type**: Text (block_size,seed)
**Default Key**: "32,random"
**Reversible**: Yes (same parameters)

**Use Case**: Partial scrambling, jigsaw puzzle effect
**Strength**: Medium to High (depends on block size)
**Performance**: Fast

**Visual Effect**: Image broken into shuffled tiles

---

## 🎵 Audio Obfuscation Algorithms

### Time Scramble
**Description**: Divides audio into chunks and shuffles them in time.

**Key Type**: Text (chunk_size,seed)
**Default Key**: "4096,random"
**Reversible**: Yes (same parameters)

**Use Case**: Strong audio obfuscation
**Strength**: Very High (audio becomes unintelligible)
**Performance**: Medium

**Audio Effect**: Completely scrambled, unintelligible

---

### Phase Inversion
**Description**: Inverts the phase of the audio signal.

**Key Type**: None
**Reversible**: Yes (invert again)

**Use Case**: Simple audio modification
**Strength**: Low
**Performance**: Very Fast

**Audio Effect**: Sounds similar but phase-reversed

---

### Sample XOR
**Description**: XOR-like operation on audio sample values.

**Key Type**: Number (XOR key)
**Default Key**: Auto-generated
**Reversible**: Yes (same key)

**Use Case**: Sample-level obfuscation
**Strength**: Medium
**Performance**: Fast

**Audio Effect**: Distorted, noisy sound

---

### Reverse Audio
**Description**: Plays audio backwards.

**Key Type**: None
**Reversible**: Yes (reverse again)

**Use Case**: Simple backwards playback
**Strength**: Low
**Performance**: Fast

**Audio Effect**: Perfect backwards audio

---

### Channel Swap
**Description**: Swaps left and right stereo channels.

**Key Type**: None
**Reversible**: Yes (swap again)
**Requirements**: Stereo audio

**Use Case**: Stereo manipulation
**Strength**: Very Low
**Performance**: Very Fast

**Audio Effect**: Left becomes right, right becomes left

---

### Amplitude Modulation
**Description**: Modulates amplitude with a sine wave.

**Key Type**: Text (frequency,depth)
**Default Key**: "10,0.5"
**Reversible**: No (lossy)

**Use Case**: Tremolo-like effect
**Strength**: Low
**Performance**: Fast

**Audio Effect**: Wavering volume

---

### Bit Crush
**Description**: Reduces bit depth of audio samples.

**Key Type**: Number (bit depth)
**Default Key**: 8
**Reversible**: No (lossy)

**Use Case**: Lo-fi effect
**Strength**: Low
**Performance**: Very Fast

**Audio Effect**: Digital distortion, lo-fi sound

---

### Sample Rate Reduction
**Description**: Reduces effective sample rate.

**Key Type**: Number (reduction factor)
**Default Key**: 4
**Reversible**: No (lossy)

**Use Case**: Downsampling effect
**Strength**: Low
**Performance**: Very Fast

**Audio Effect**: Lower quality, aliasing

---

## 📦 Batch Processing

### Features
- Process multiple files simultaneously
- Mixed file types supported (text, images, audio)
- Auto-detect file type
- Individual progress tracking
- Bulk operations

### Workflow
1. Add files (drag & drop or browse)
2. Select mode (obfuscate/deobfuscate)
3. Choose algorithm (auto or specific)
4. Set global key (optional)
5. Process all files
6. Download individually or all at once

### Performance
- Files processed sequentially
- Progress shown per file
- Can be cancelled mid-process
- Failed files marked with error

---

## 🎨 UI/UX Features

### Theme System
- **Dark Mode**: Easy on eyes, modern aesthetic
- **Light Mode**: Clean, professional look
- **Smooth Transitions**: Animated theme switching
- **Persistent**: Theme saved between sessions

### Drag & Drop
- Works in all tabs
- Visual feedback on hover
- Supports single and multiple files
- File type validation

### Real-time Preview
- **Text**: Live character count, instant preview
- **Images**: Full image preview, zoom support
- **Audio**: Built-in player with play/pause
- **Before/After**: Side-by-side comparison

### Responsive Design
- Adapts to window size
- Mobile-friendly layouts
- Touch-friendly controls
- Accessible interface

### Animations
- Fade in/out
- Slide transitions
- Scale effects
- Smooth state changes

---

## 🔑 Key Management

### Key Generation
- Random key generator for each algorithm
- Appropriate key length per algorithm
- Cryptographically random when possible
- Visual feedback on generation

### Key Storage
- Download as JSON file
- Includes algorithm, key, timestamp
- Metadata for tracking
- Standardized format

### Key Display
- Visible after processing
- Copy to clipboard
- Save button for quick download
- Warning about key importance

---

## 💾 Export/Import

### Export Formats
- **Text**: .txt files
- **Images**: .png files (always PNG)
- **Audio**: .wav files (always WAV)
- **Keys**: .json files

### Import Support
- **Text**: .txt and plain text
- **Images**: PNG, JPG, GIF, WebP, BMP
- **Audio**: MP3, WAV, OGG, M4A, FLAC

### Batch Export
- Download all processed files
- Sequential download to avoid browser blocking
- Unique filenames with timestamps
- Original filename preservation

---

## 🔒 Security Features

### Local Processing
- All processing happens client-side
- No server communication
- No internet required
- Complete privacy

### No Data Storage
- Files not saved to disk (except user download)
- Keys not logged
- No telemetry
- No tracking

### Key Security
- Keys generated with Math.random() (suitable for obfuscation, not cryptography)
- User responsible for key storage
- App doesn't store keys
- Keys required for deobfuscation

---

## ⚡ Performance Optimizations

### Algorithms
- Efficient implementations
- Minimal memory usage
- Streaming where possible
- Optimized for common cases

### UI
- Virtual scrolling for large lists
- Lazy loading components
- Debounced inputs
- Optimized re-renders

### File Handling
- Chunked processing for large files
- Progress indicators
- Background processing
- Memory cleanup

---

## 🎯 Use Cases

### Education
- Learn about encryption
- Understand obfuscation techniques
- Practice cryptography concepts
- Security training

### Research
- Test obfuscation methods
- Study data patterns
- Analyze algorithm effectiveness
- Benchmark performance

### CTF Challenges
- Create challenges
- Hide flags
- Test solutions
- Practice techniques

### Privacy
- Protect sensitive documents
- Secure file sharing
- Data protection
- Information hiding

### Testing
- Test file handling
- Validate decryption
- Stress test systems
- Quality assurance

---

## 🚫 Limitations

### Not Cryptography
- Not suitable for real encryption needs
- Keys are not cryptographically secure
- No key derivation functions
- No authenticated encryption

### Lossy Operations
- Some audio algorithms are lossy
- Image quality may change
- Format conversions occur
- Compression artifacts possible

### Performance
- Very large files may be slow
- Memory limited by browser
- CPU-intensive algorithms
- No GPU acceleration

### File Formats
- Output formats are fixed
- Some formats not supported
- Quality settings limited
- No format preservation for some types

---

## 🔮 Future Enhancements

### Planned Features
- Video obfuscation
- Steganography mode
- Multi-layer obfuscation
- Custom algorithms
- Preset configurations
- Automation scripts
- Command-line interface
- Plugin system

### Potential Algorithms
- AES encryption wrapper
- Homomorphic operations
- Format-preserving encryption
- Chaotic systems
- Neural network-based
- Quantum-resistant methods

---

**Note**: This is an obfuscation tool, not an encryption tool. For real security needs, use established cryptographic libraries and protocols.
