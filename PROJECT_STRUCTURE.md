# Project Structure

Complete visual overview of the Data Poisoning Lab project structure.

```
datapoisoining/
│
├── 📄 Documentation Files
│   ├── README.md                    # Main project documentation
│   ├── QUICKSTART.md                # Quick start guide
│   ├── INSTALLATION.md              # Installation instructions
│   ├── FEATURES.md                  # Complete feature documentation
│   ├── COMMANDS.md                  # Command reference guide
│   ├── PROJECT_SUMMARY.md           # Project completion summary
│   └── LICENSE                      # MIT License
│
├── 🔧 Configuration Files
│   ├── package.json                 # npm dependencies & scripts
│   ├── tsconfig.json                # TypeScript configuration
│   ├── tsconfig.node.json           # TypeScript Node config
│   ├── vite.config.ts               # Vite bundler configuration
│   ├── tailwind.config.js           # Tailwind CSS configuration
│   ├── postcss.config.js            # PostCSS configuration
│   └── .gitignore                   # Git ignore rules
│
├── 🪟 Windows Scripts
│   ├── build.bat                    # Windows build script
│   └── dev.bat                      # Windows dev script
│
├── 🖼️ HTML & Assets
│   ├── index.html                   # Main HTML entry point
│   └── public/
│       └── icon.png                 # Application icon
│
├── ⚡ Electron (Desktop App)
│   └── electron/
│       ├── main.ts                  # Electron main process
│       └── preload.ts               # Electron preload script
│
└── ⚛️ React Application
    └── src/
        │
        ├── 🎨 Core Files
        │   ├── main.tsx             # React entry point
        │   ├── App.tsx              # Main app component
        │   ├── index.css            # Global styles
        │   └── vite-env.d.ts        # TypeScript declarations
        │
        ├── 🧩 Components (UI)
        │   └── components/
        │       ├── TextObfuscator.tsx      # Text obfuscation UI
        │       ├── ImageObfuscator.tsx     # Image obfuscation UI
        │       ├── AudioObfuscator.tsx     # Audio obfuscation UI
        │       └── BatchProcessor.tsx      # Batch processing UI
        │
        └── 🛠️ Utilities (Logic)
            └── utils/
                ├── textObfuscation.ts      # Text algorithms
                ├── imageObfuscation.ts     # Image algorithms
                └── audioObfuscation.ts     # Audio algorithms
```

---

## 📊 File Statistics

### By Type
- **Documentation**: 7 files
- **Configuration**: 7 files
- **Source Code**: 11 files (.ts/.tsx)
- **Scripts**: 2 files (.bat)
- **HTML**: 1 file
- **Assets**: 1 file

**Total**: 29 files

### By Category
- **Documentation** (7): README, QUICKSTART, INSTALLATION, FEATURES, COMMANDS, PROJECT_SUMMARY, LICENSE
- **Config** (7): package.json, tsconfig files, vite.config, tailwind.config, postcss.config, .gitignore
- **Components** (4): TextObfuscator, ImageObfuscator, AudioObfuscator, BatchProcessor
- **Utils** (3): textObfuscation, imageObfuscation, audioObfuscation
- **Core** (4): App, main, index.css, vite-env.d
- **Electron** (2): main, preload
- **Scripts** (2): build.bat, dev.bat

---

## 📁 Detailed Breakdown

### Documentation (7 files)
These files provide comprehensive documentation for users and developers:

1. **README.md** (2,000+ lines)
   - Complete project overview
   - Feature list
   - Installation instructions
   - Usage examples
   - Technology stack

2. **QUICKSTART.md** (800+ lines)
   - 5-minute quick start
   - Basic usage examples
   - Common tasks
   - Tips and tricks

3. **INSTALLATION.md** (1,000+ lines)
   - Detailed setup instructions
   - Troubleshooting guide
   - Platform-specific notes
   - Build instructions

4. **FEATURES.md** (2,000+ lines)
   - Complete algorithm documentation
   - Technical details
   - Use cases
   - Performance notes

5. **COMMANDS.md** (400+ lines)
   - Quick command reference
   - Common workflows
   - Troubleshooting commands
   - Git commands

6. **PROJECT_SUMMARY.md** (400+ lines)
   - Project completion summary
   - What's been built
   - Quick reference
   - Next steps

7. **LICENSE**
   - MIT License terms

### Configuration (7 files)

1. **package.json**
   - Dependencies (React, Electron, Vite, etc.)
   - Scripts (dev, build, electron:dev, etc.)
   - Electron-builder configuration
   - Project metadata

2. **tsconfig.json**
   - TypeScript compiler options
   - Module resolution
   - Strict type checking
   - JSX configuration

3. **tsconfig.node.json**
   - Node-specific TypeScript config
   - For build tools (Vite, etc.)

4. **vite.config.ts**
   - Vite bundler configuration
   - Electron plugin setup
   - React plugin
   - Path aliases

5. **tailwind.config.js**
   - Tailwind CSS configuration
   - Custom colors (primary, dark)
   - Custom animations
   - Theme extensions

6. **postcss.config.js**
   - PostCSS plugins
   - Tailwind and Autoprefixer

7. **.gitignore**
   - Ignore node_modules, dist, build files
   - Ignore IDE files
   - Ignore environment files

### Source Code (11 files)

#### Components (4 files - UI Layer)

1. **TextObfuscator.tsx** (~300 lines)
   - Text obfuscation interface
   - Algorithm selection
   - Key management
   - File upload/download
   - Real-time preview

2. **ImageObfuscator.tsx** (~350 lines)
   - Image obfuscation interface
   - Drag & drop upload
   - Image preview
   - Algorithm parameters
   - Download results

3. **AudioObfuscator.tsx** (~350 lines)
   - Audio obfuscation interface
   - Audio player
   - Waveform display
   - Format conversion
   - Real-time processing

4. **BatchProcessor.tsx** (~300 lines)
   - Multi-file processing
   - Progress tracking
   - Mixed file types
   - Bulk download
   - Error handling

#### Utilities (3 files - Logic Layer)

1. **textObfuscation.ts** (~400 lines)
   - 9 text algorithms
   - Caesar, XOR, Substitution, etc.
   - Key generation
   - Encryption/decryption
   - Helper functions

2. **imageObfuscation.ts** (~400 lines)
   - 6 image algorithms
   - Pixel manipulation
   - Canvas operations
   - Image processing
   - Key generation

3. **audioObfuscation.ts** (~500 lines)
   - 8 audio algorithms
   - Web Audio API
   - Sample manipulation
   - WAV conversion
   - Audio buffer processing

#### Core (4 files)

1. **App.tsx** (~150 lines)
   - Main application component
   - Tab navigation
   - Theme management
   - Layout structure

2. **main.tsx** (~10 lines)
   - React entry point
   - Root component mounting

3. **index.css** (~100 lines)
   - Global styles
   - Tailwind directives
   - Custom utilities
   - Animations

4. **vite-env.d.ts** (~15 lines)
   - TypeScript type declarations
   - Window interface for Electron API

### Electron (2 files)

1. **electron/main.ts** (~100 lines)
   - Electron main process
   - Window creation
   - IPC handlers
   - File system operations
   - Menu configuration

2. **electron/preload.ts** (~20 lines)
   - Bridge between renderer and main
   - Context isolation
   - Exposed APIs
   - Security layer

### Scripts (2 files)

1. **build.bat** (~40 lines)
   - Windows build automation
   - Dependency installation
   - TypeScript compilation
   - Vite build
   - Electron packaging

2. **dev.bat** (~10 lines)
   - Windows development mode
   - Quick start script

### HTML & Assets (2 files)

1. **index.html** (~15 lines)
   - HTML template
   - Root div
   - Script loading

2. **public/icon.png**
   - Application icon
   - Used in taskbar/window

---

## 🔗 File Dependencies

### Component Dependencies
```
App.tsx
├── TextObfuscator.tsx
│   └── utils/textObfuscation.ts
├── ImageObfuscator.tsx
│   └── utils/imageObfuscation.ts
├── AudioObfuscator.tsx
│   └── utils/audioObfuscation.ts
└── BatchProcessor.tsx
    ├── utils/textObfuscation.ts
    ├── utils/imageObfuscation.ts
    └── utils/audioObfuscation.ts
```

### Build Dependencies
```
Vite
├── React Components
│   ├── TypeScript compilation
│   └── Tailwind CSS processing
├── Electron Integration
│   ├── Main process
│   └── Preload script
└── Output
    ├── dist/ (web build)
    └── dist-electron/ (electron build)
```

---

## 📦 Generated Folders (Not in Git)

After running `npm install` and building:

```
datapoisoining/
├── node_modules/          # Dependencies (ignored)
├── dist/                  # Vite build output (ignored)
├── dist-electron/         # Electron build (ignored)
└── release/               # Final installers (ignored)
    ├── Data Poisoning Lab Setup 1.0.0.exe
    └── win-unpacked/
```

---

## 🎯 File Purposes

### For Users
- **README.md** - Start here
- **QUICKSTART.md** - Get running fast
- **INSTALLATION.md** - Setup help
- **build.bat / dev.bat** - Easy execution

### For Developers
- **FEATURES.md** - Technical details
- **COMMANDS.md** - Development reference
- **src/** - Source code to modify
- **vite.config.ts** - Build configuration

### For Building
- **package.json** - Dependencies
- **tsconfig.json** - TypeScript settings
- **electron/** - Desktop app
- **build.bat** - Build automation

---

## 🚀 Entry Points

### Development
```
dev.bat → npm run electron:dev → electron/main.ts + src/main.tsx
```

### Production
```
build.bat → npm run build:win → release/*.exe
```

### Code Entry
```
index.html → src/main.tsx → src/App.tsx → Components
```

---

## 📊 Lines of Code

Approximate breakdown:
- **TypeScript/TSX**: ~3,500 lines
- **Documentation**: ~6,000 lines
- **Configuration**: ~300 lines
- **CSS**: ~100 lines
- **Total**: ~10,000 lines

---

## 🎨 Code Organization

### Clean Architecture
1. **Presentation Layer**: Components (UI)
2. **Business Logic**: Utils (Algorithms)
3. **Platform Layer**: Electron (Desktop)
4. **Configuration**: Config files

### Separation of Concerns
- UI components don't contain algorithm logic
- Algorithms are pure functions
- Electron and React are cleanly separated
- Shared types and interfaces

---

## 💡 Best Practices Used

✅ **TypeScript** - Type safety throughout
✅ **Component-based** - Reusable React components
✅ **Utility functions** - Pure, testable functions
✅ **Configuration** - Externalized settings
✅ **Documentation** - Comprehensive docs
✅ **Scripts** - Automated workflows
✅ **Git** - Version control ready

---

**This structure provides**:
- Clear separation of concerns
- Easy navigation
- Maintainable codebase
- Comprehensive documentation
- Production-ready organization
