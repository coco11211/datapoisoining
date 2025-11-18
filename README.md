# 🔐 Data Poisoning & Obfuscation Lab

A powerful, feature-rich desktop application for reversible data obfuscation. Scramble text, images, and audio files with multiple advanced algorithms - all processing happens locally on your machine for maximum privacy.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Platform](https://img.shields.io/badge/platform-Windows%2011-blue.svg)

## ✨ Features

### 🔤 Text Obfuscation
- **Caesar Cipher** - Classic shift-based encryption
- **XOR Encryption** - Fast bitwise encryption
- **Substitution Cipher** - Character mapping obfuscation
- **ROT13** - Internet classic encoding
- **Atbash Cipher** - Reverse alphabet substitution
- **Word Shuffle** - Randomize word order with seeded shuffle
- **Byte Shift** - Character code manipulation
- **Custom Base64** - Enhanced Base64 with XOR layer

### 🖼️ Image Obfuscation
- **Pixel Shuffle** - Randomly scramble all pixels
- **Color Channel Swap** - Rearrange RGB channels
- **Pixel XOR** - Bitwise operations on pixel data
- **Color Inversion** - Reverse all color values
- **Bit Plane Manipulation** - Toggle specific bit planes
- **Block Shuffle** - Shuffle image in configurable blocks

### 🎵 Audio Obfuscation
- **Time Scramble** - Shuffle audio chunks in time domain
- **Phase Inversion** - Invert audio phase
- **Sample XOR** - Bitwise operations on audio samples
- **Reverse Audio** - Play audio backwards
- **Channel Swap** - Swap stereo channels
- **Amplitude Modulation** - Modulate signal amplitude
- **Bit Crush** - Reduce bit depth
- **Sample Rate Reduction** - Downsample audio

### 📦 Batch Processing
- Process multiple files simultaneously
- Mixed file type support (text, images, audio)
- Auto-detect file types
- Bulk download processed files
- Progress tracking for each file

### 🎨 Modern UI/UX
- **Beautiful Dark/Light Theme** - Seamless theme switching
- **Drag & Drop Interface** - Intuitive file handling
- **Real-time Preview** - See results instantly
- **Responsive Design** - Optimized for all screen sizes
- **Smooth Animations** - Polished user experience
- **Glass Morphism** - Modern design aesthetics

## 🚀 Installation

### Prerequisites
- Windows 11
- Node.js 18+ and npm

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd datapoisoining
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run in development mode**
   ```bash
   npm run electron:dev
   ```

4. **Build for Windows**
   ```bash
   npm run build:win
   ```

   The installer will be created in the `release` folder.

## 📖 Usage

### Text Obfuscation
1. Select the **Text** tab
2. Choose an obfuscation algorithm
3. Enter or upload your text
4. Configure the key (if required)
5. Click **Obfuscate** or **Deobfuscate**
6. Copy or download the result
7. Save the key for later deobfuscation

### Image Obfuscation
1. Select the **Image** tab
2. Choose an algorithm
3. Drag & drop or upload an image
4. Set the key parameters
5. Click **Obfuscate Image**
6. Preview the result
7. Download the obfuscated image and key

### Audio Obfuscation
1. Select the **Audio** tab
2. Choose an algorithm
3. Upload an audio file
4. Configure algorithm parameters
5. Click **Obfuscate Audio**
6. Preview with built-in player
7. Download the processed audio

### Batch Processing
1. Select the **Batch** tab
2. Add multiple files (drag & drop or browse)
3. Set global algorithm and key
4. Click **Process All**
5. Download individual files or all at once

## 🔑 Key Management

Each obfuscation operation generates a unique key. **Important:**
- Save keys securely for deobfuscation
- Keys are displayed after processing
- Download keys as JSON files
- Keys are algorithm-specific

## 🛠️ Technology Stack

- **Electron** - Cross-platform desktop framework
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Lucide React** - Icons
- **Web Audio API** - Audio processing
- **Canvas API** - Image processing

## 🏗️ Project Structure

```
datapoisoining/
├── electron/           # Electron main process
│   ├── main.ts        # Main process entry
│   └── preload.ts     # Preload script
├── src/
│   ├── components/    # React components
│   │   ├── TextObfuscator.tsx
│   │   ├── ImageObfuscator.tsx
│   │   ├── AudioObfuscator.tsx
│   │   └── BatchProcessor.tsx
│   ├── utils/         # Obfuscation algorithms
│   │   ├── textObfuscation.ts
│   │   ├── imageObfuscation.ts
│   │   └── audioObfuscation.ts
│   ├── App.tsx        # Main app component
│   ├── main.tsx       # React entry
│   └── index.css      # Global styles
├── public/            # Static assets
├── package.json       # Dependencies
└── vite.config.ts     # Vite configuration
```

## 🔒 Privacy & Security

- **100% Local Processing** - All operations happen on your machine
- **No Internet Required** - Works completely offline
- **No Data Collection** - Your files never leave your computer
- **No Telemetry** - Zero tracking or analytics
- **Open Source** - Audit the code yourself

## ⚠️ Important Notes

- **Educational & Research Use** - This tool is designed for security research, testing, and educational purposes
- **Key Storage** - Always save your keys securely. Lost keys cannot be recovered
- **Reversibility** - All algorithms are reversible with the correct key
- **File Formats** - Output formats may differ from input (images→PNG, audio→WAV)
- **Performance** - Large files may take time to process

## 🎯 Use Cases

- **Data Privacy Research** - Study obfuscation techniques
- **Security Testing** - Test data protection methods
- **CTF Challenges** - Create or solve challenges
- **Digital Forensics** - Practice recovery techniques
- **Education** - Learn about cryptography and obfuscation
- **Privacy Protection** - Protect sensitive data

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues.

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by security research and education needs
- Community-driven development

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing documentation
- Review the code for implementation details

## 🔮 Future Enhancements

- Additional obfuscation algorithms
- Video obfuscation support
- Steganography features
- Advanced key management
- Preset configurations
- Command-line interface
- Plugin system

---

**Made with ❤️ for security researchers, educators, and privacy enthusiasts**

**⚡ Process locally. Stay secure. Obfuscate responsibly.**
