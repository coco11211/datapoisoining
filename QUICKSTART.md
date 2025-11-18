# Quick Start Guide

Get up and running with Data Poisoning Lab in 5 minutes!

## 🚀 Installation

### Option 1: Download & Install (Easiest)
1. Download `Data-Poisoning-Lab-Setup.exe` from releases
2. Run the installer
3. Launch the app

### Option 2: Run from Source
```bash
# Install dependencies
npm install

# Run the app
npm run electron:dev
```

## 📝 Basic Usage

### Text Obfuscation

1. **Click the "Text" tab**

2. **Enter your text**:
   ```
   Hello World! This is a secret message.
   ```

3. **Select an algorithm**:
   - Start with "XOR Encryption" (recommended)

4. **Click "Obfuscate"**

5. **Save your key**!
   - The key will be displayed
   - Click "Save Key" to download it
   - **You need this to deobfuscate later!**

6. **Copy or download the obfuscated text**

7. **To deobfuscate**:
   - Switch to "Deobfuscate" mode
   - Paste the obfuscated text
   - Enter your saved key
   - Click "Deobfuscate"

### Image Obfuscation

1. **Click the "Image" tab**

2. **Upload an image**:
   - Drag & drop, or
   - Click "Upload"

3. **Select an algorithm**:
   - Try "Pixel Shuffle" for a scrambled effect

4. **Click "Obfuscate Image"**

5. **Download the result and key**

### Audio Obfuscation

1. **Click the "Audio" tab**

2. **Upload an audio file**:
   - Supports MP3, WAV, OGG, M4A

3. **Select an algorithm**:
   - Try "Reverse Audio" (no key needed)
   - Or "Time Scramble" for advanced scrambling

4. **Click "Obfuscate Audio"**

5. **Preview with the play button**

6. **Download the processed audio**

### Batch Processing

1. **Click the "Batch" tab**

2. **Add multiple files**:
   - Drag & drop a folder of files
   - Or click "Add Files"

3. **Select mode and algorithm**:
   - Choose "Obfuscate" or "Deobfuscate"
   - Select an algorithm (or use "Auto")

4. **Click "Process All"**

5. **Download individual files or all at once**

## 🎯 Common Tasks

### Securely Share a Document

```
1. Obfuscate your document with XOR or Substitution Cipher
2. Save the key to a separate, secure location
3. Share the obfuscated document publicly
4. Share the key privately through a different channel
5. Recipient uses the key to deobfuscate
```

### Create a Hidden Image

```
1. Upload your image
2. Use "Pixel Shuffle" with a random key
3. The image becomes unrecognizable noise
4. Only someone with the key can restore it
```

### Scramble Audio Recording

```
1. Upload your audio
2. Use "Time Scramble" to break up the timeline
3. Audio becomes unintelligible
4. Restore with the same key later
```

## 💡 Tips & Tricks

### For Maximum Security
- Use XOR or Substitution Cipher for text
- Use Pixel Shuffle for images
- Use Time Scramble for audio
- **Always save your keys!**
- Use strong, random keys (click the shuffle button)

### For Quick Testing
- Use "Reverse" algorithms (no key needed)
- Use "Color Invert" for images
- Use "Phase Invert" for audio

### For Batch Operations
- Group similar file types together
- Use consistent algorithms across batches
- Save a master key file for the batch

### Key Management
- Download keys as JSON files
- Store keys separately from obfuscated data
- Use descriptive filenames: `key-document-2024-01-15.json`
- Back up your keys!

## ⚠️ Important Warnings

### Keys Are Everything
**Without your key, you CANNOT recover your data!**
- Save keys immediately
- Back up keys in multiple locations
- Never lose your keys

### File Formats Change
- Images are saved as PNG
- Audio is saved as WAV
- Text stays as TXT

### Some Operations Are Destructive
- Image quality may change
- Audio formats are converted
- Always keep original backups

## 🎨 UI Features

### Dark/Light Theme
- Click the sun/moon icon in the top-right
- Theme is saved automatically

### Drag & Drop
- Works in all tabs
- Drop files anywhere in the upload area

### Real-time Preview
- Text shows character count
- Images show preview
- Audio has built-in player

### Keyboard Shortcuts
- `Ctrl+V` - Paste text
- `Ctrl+C` - Copy (in text areas)
- `Drag & Drop` - Upload files

## 🔧 Troubleshooting

### "Processing..." Never Finishes
- Check file size (very large files take time)
- Try a simpler algorithm
- Restart the app

### Image Looks Wrong
- Make sure you're using the correct key
- Verify the same algorithm was used
- Check if you're in "Deobfuscate" mode

### Audio Won't Play
- Browser may not support the format
- Try downloading and playing externally
- WAV format is most compatible

### Key Doesn't Work
- Verify exact key (case-sensitive)
- Check algorithm matches
- Ensure same mode (encrypt/decrypt)

## 📚 Algorithm Guide

### When to Use Each Algorithm

**Text**:
- `XOR` - Strong, fast, requires key
- `Caesar` - Simple, educational
- `Substitution` - Character mapping
- `Reverse` - Quick, no key needed

**Image**:
- `Pixel Shuffle` - Complete scrambling
- `Color Swap` - Visual distortion
- `Block Shuffle` - Partial scrambling
- `Color Invert` - Simple, reversible

**Audio**:
- `Time Scramble` - Strong audio obfuscation
- `Reverse` - Simple backwards play
- `Phase Invert` - Subtle change
- `Bit Crush` - Lo-fi effect

## 🎓 Learning Path

### Beginner
1. Start with Text → Reverse
2. Try Text → Caesar Cipher
3. Experiment with Image → Color Invert

### Intermediate
1. Use Text → XOR with custom keys
2. Try Image → Pixel Shuffle
3. Explore Audio → Reverse

### Advanced
1. Batch process multiple files
2. Combine multiple algorithms
3. Create your own obfuscation workflows

## 📞 Getting Help

- Read the full README.md
- Check INSTALLATION.md for setup issues
- Open a GitHub issue
- Review the source code

## 🎉 Have Fun!

Experiment with different algorithms and see how they work. This tool is designed for learning and research - enjoy exploring the world of data obfuscation!

---

**Remember**: This tool is for educational and authorized security testing only. Always get permission before obfuscating others' data, and never lose your keys!
