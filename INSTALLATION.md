# Installation Guide - Data Poisoning Lab

## System Requirements

- **Operating System**: Windows 11
- **Node.js**: Version 18.0 or higher
- **npm**: Version 9.0 or higher
- **RAM**: 4GB minimum, 8GB recommended
- **Disk Space**: 500MB for application + dependencies

## Installation Methods

### Method 1: From Release (Recommended for End Users)

1. **Download the Installer**
   - Go to the Releases page
   - Download `Data-Poisoning-Lab-Setup-1.0.0.exe`

2. **Run the Installer**
   - Double-click the downloaded `.exe` file
   - Follow the installation wizard
   - Choose installation directory
   - Select if you want desktop/start menu shortcuts

3. **Launch the Application**
   - Use the desktop shortcut or
   - Find it in the Start Menu under "Data Poisoning Lab"

### Method 2: Build from Source (Recommended for Developers)

#### Step 1: Install Prerequisites

1. **Install Node.js**
   - Download from: https://nodejs.org/
   - Choose the LTS version (18.x or higher)
   - Verify installation:
     ```bash
     node --version
     npm --version
     ```

2. **Install Git** (if not already installed)
   - Download from: https://git-scm.com/
   - Follow default installation steps

#### Step 2: Clone the Repository

```bash
git clone <repository-url>
cd datapoisoining
```

#### Step 3: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Electron
- React
- TypeScript
- Vite
- Tailwind CSS
- And all other dependencies

**Note**: Installation may take 5-10 minutes depending on your internet connection.

#### Step 4: Run in Development Mode

```bash
npm run electron:dev
```

This will:
- Start the Vite development server
- Launch the Electron application
- Enable hot module replacement (HMR)
- Open developer tools

#### Step 5: Build for Production

```bash
npm run build:win
```

This will:
- Compile TypeScript to JavaScript
- Bundle React application with Vite
- Package Electron application
- Create Windows installer (NSIS)
- Output to `release/` folder

The build process may take 2-5 minutes.

#### Build Output

After building, you'll find in the `release/` folder:
- `Data Poisoning Lab Setup 1.0.0.exe` - Full installer
- `win-unpacked/` - Unpacked application files

## Troubleshooting

### Common Issues

#### 1. Node.js Version Error
**Problem**: "The engine 'node' is incompatible"

**Solution**:
```bash
node --version  # Check your version
```
Update to Node.js 18+ from nodejs.org

#### 2. npm Install Fails
**Problem**: "EACCES: permission denied"

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Try again
npm install
```

#### 3. Python Not Found
**Problem**: "Python is not installed"

**Solution**: Some dependencies need Python for native modules.
- Download Python 3.x from python.org
- Ensure "Add to PATH" is checked during installation
- Restart terminal and try again

#### 4. Build Fails with "electron-builder" Error
**Problem**: electron-builder errors during build

**Solution**:
```bash
# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Try building again
npm run build:win
```

#### 5. Application Won't Start
**Problem**: White screen or immediate crash

**Solution**:
- Check if port 5173 is available (dev mode)
- Look for errors in console (F12 in dev mode)
- Try clearing application data:
  - Windows: `%APPDATA%\data-poisoning-lab`

#### 6. Canvas/Audio Dependencies Fail
**Problem**: Native module build errors

**Solution**:
```bash
# Install Windows Build Tools
npm install --global windows-build-tools

# Rebuild native modules
npm rebuild
```

### Getting Help

If you encounter issues:
1. Check the error message carefully
2. Search for similar issues on GitHub
3. Open a new issue with:
   - Your OS version
   - Node.js version
   - Complete error message
   - Steps to reproduce

## Development Setup

### Recommended IDE Setup

**Visual Studio Code** with extensions:
- ESLint
- Prettier
- TypeScript and JavaScript Language Features
- Tailwind CSS IntelliSense

### Project Scripts

```bash
# Development
npm run dev              # Run Vite dev server only
npm run electron:dev     # Run full Electron app in dev mode

# Building
npm run build            # Build web app
npm run build:win        # Build Windows installer
npm run electron:build   # Build Electron app

# Other
npm run preview          # Preview production build
```

### Environment Variables

Create `.env` file in root (optional):
```
NODE_ENV=development
VITE_APP_VERSION=1.0.0
```

## Post-Installation

### First Run

1. Launch the application
2. You'll see the main interface with tabs:
   - Text
   - Image
   - Audio
   - Batch

3. Try the text obfuscation first:
   - Enter some text
   - Select "XOR Encryption"
   - Click "Obfuscate"
   - Save the generated key

4. Test deobfuscation:
   - Switch to "Deobfuscate" mode
   - Paste the obfuscated text
   - Enter the saved key
   - Click "Deobfuscate"

### Updating

To update to a new version:

**From Installer**:
1. Download the new installer
2. Run it (will uninstall old version automatically)
3. Install the new version

**From Source**:
```bash
git pull origin main
npm install  # Update dependencies
npm run build:win  # Rebuild
```

## Uninstallation

### Windows

1. **Control Panel Method**:
   - Open Control Panel
   - Programs > Programs and Features
   - Find "Data Poisoning Lab"
   - Click Uninstall

2. **Settings Method**:
   - Windows Settings
   - Apps > Apps & Features
   - Find "Data Poisoning Lab"
   - Click Uninstall

3. **Clean Uninstall**:
   After uninstalling, optionally remove:
   - `%APPDATA%\data-poisoning-lab`
   - `%LOCALAPPDATA%\data-poisoning-lab`

## Security Notes

- The application runs entirely locally
- No internet connection required or used
- No telemetry or tracking
- All file processing happens on your machine
- Source code is available for audit

## Performance Tips

1. **For Large Files**:
   - Use batch processing for multiple files
   - Process images at reasonable resolutions
   - Audio files process faster than video

2. **Memory Usage**:
   - Close unnecessary tabs
   - Process large files one at a time
   - Restart app if it becomes slow

3. **Speed Optimization**:
   - Simple algorithms (reverse, invert) are fastest
   - Shuffle algorithms depend on file size
   - XOR operations are very fast

## Additional Resources

- **Documentation**: See README.md
- **Source Code**: GitHub repository
- **Issues**: GitHub Issues page
- **License**: MIT License

---

**Need Help?** Open an issue on GitHub with detailed information about your problem.
