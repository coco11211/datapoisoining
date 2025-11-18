# Quick Command Reference

All the commands you need to work with Data Poisoning Lab.

---

## 🚀 Getting Started

### Initial Setup
```bash
# Navigate to project directory
cd datapoisoining

# Install dependencies
npm install
```

---

## 💻 Development

### Start Development Server
```bash
# Run in development mode with hot reload
npm run electron:dev
```

**Or on Windows**:
```bash
# Double-click dev.bat
dev.bat
```

**What happens**:
- Starts Vite dev server on port 5173
- Launches Electron app
- Opens DevTools
- Hot module replacement enabled
- Press Ctrl+C to stop

---

## 🏗️ Building

### Build for Windows
```bash
# Build production version for Windows 11
npm run build:win
```

**Or on Windows**:
```bash
# Double-click build.bat
build.bat
```

**Build steps**:
1. Install dependencies
2. Compile TypeScript
3. Build React app with Vite
4. Package Electron app
5. Create Windows installer

**Output location**: `release/Data Poisoning Lab Setup 1.0.0.exe`

### Build Web App Only
```bash
# Build React app without Electron packaging
npm run build
```

### Preview Production Build
```bash
# Preview the built app locally
npm run preview
```

---

## 🔧 Development Tools

### Type Checking
```bash
# Check TypeScript types
npx tsc --noEmit
```

### Lint Code
```bash
# Run ESLint (if configured)
npm run lint
```

### Format Code
```bash
# Format with Prettier (if configured)
npm run format
```

---

## 📦 Package Management

### Install Specific Package
```bash
# Add new dependency
npm install <package-name>

# Add dev dependency
npm install --save-dev <package-name>
```

### Update Dependencies
```bash
# Update all packages
npm update

# Check for outdated packages
npm outdated
```

### Clean Install
```bash
# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**On Windows**:
```cmd
rmdir /s /q node_modules
del package-lock.json
npm install
```

---

## 🐛 Troubleshooting

### Clear Cache
```bash
# Clear npm cache
npm cache clean --force
```

### Rebuild Native Modules
```bash
# Rebuild native dependencies
npm rebuild
```

### Reset Everything
```bash
# Complete reset
rm -rf node_modules dist dist-electron release .vite package-lock.json
npm install
```

---

## 🌐 Electron Specific

### Electron Version
```bash
# Check Electron version
npx electron --version
```

### Debug Main Process
```bash
# Run with debugging
NODE_ENV=development npm run electron:dev
```

### Package App Only (No Installer)
```bash
# Build without installer
npx electron-builder --win --dir
```

---

## 📊 Project Info

### Check Versions
```bash
# Node version
node --version

# npm version
npm --version

# List all installed packages
npm list
```

### Project Size
```bash
# Check project size (Linux/Mac)
du -sh .

# Check node_modules size
du -sh node_modules
```

**On Windows**:
```powershell
# PowerShell command
Get-ChildItem -Recurse | Measure-Object -Property Length -Sum
```

---

## 🔄 Git Commands

### Status
```bash
# Check git status
git status
```

### Commit Changes
```bash
# Stage all changes
git add .

# Commit with message
git commit -m "Your commit message"
```

### Push to Remote
```bash
# Push to current branch
git push

# Push and set upstream
git push -u origin branch-name
```

### Pull Latest Changes
```bash
# Pull from remote
git pull
```

---

## 🎨 Custom Scripts

All scripts are defined in `package.json`:

```json
{
  "scripts": {
    "dev": "vite",                          // Vite dev server only
    "build": "tsc && vite build",           // Build web app
    "build:win": "... && electron-builder --win",  // Build Windows app
    "preview": "vite preview",              // Preview build
    "electron:dev": "concurrently ...",     // Run Electron in dev
    "electron:build": "tsc && vite build && electron-builder"  // Build Electron
  }
}
```

---

## 🪟 Windows-Specific

### Using Batch Files

**Development**:
```cmd
dev.bat
```

**Building**:
```cmd
build.bat
```

### PowerShell Execution Policy
If scripts don't run:
```powershell
# Allow script execution
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

## 🚀 Production Deployment

### Build Installer
```bash
npm run build:win
```

### Test Installer
1. Navigate to `release/` folder
2. Run `Data Poisoning Lab Setup 1.0.0.exe`
3. Install and test

### Distribute
- Upload installer to GitHub Releases
- Share the .exe file
- Users run installer on Windows 11

---

## 📱 Quick Reference

| Task | Command |
|------|---------|
| Install | `npm install` |
| Dev Mode | `npm run electron:dev` |
| Build | `npm run build:win` |
| Clean | `rm -rf node_modules && npm install` |
| Type Check | `npx tsc --noEmit` |
| Git Status | `git status` |
| Git Push | `git push` |

---

## 🔑 Environment Variables

Optional `.env` file:
```bash
NODE_ENV=development
VITE_APP_VERSION=1.0.0
```

---

## 🎯 Common Workflows

### Make a Change and Test
```bash
# 1. Make your code changes
# 2. Run in dev mode
npm run electron:dev
# 3. Test the changes (hot reload active)
# 4. Commit when satisfied
git add .
git commit -m "Description of changes"
git push
```

### Prepare for Release
```bash
# 1. Update version in package.json
# 2. Build the app
npm run build:win
# 3. Test the installer in release/
# 4. Commit and tag
git add .
git commit -m "Release v1.0.0"
git tag v1.0.0
git push && git push --tags
```

### Debug Build Issues
```bash
# 1. Clear everything
rm -rf node_modules dist dist-electron release
# 2. Fresh install
npm install
# 3. Try building again
npm run build:win
```

---

## 💡 Tips

### Speed Up Development
- Use `npm run dev` for web-only development (faster)
- Use `npm run electron:dev` to test Electron features
- Keep DevTools open to see console errors

### Reduce Build Time
- Build on SSD (faster disk I/O)
- Close unnecessary programs
- Use `--dir` flag to skip installer creation for testing

### Debug Effectively
- Check browser DevTools (F12) for frontend errors
- Check terminal for backend/build errors
- Use `console.log()` liberally during development

---

## 🆘 Common Issues

### Port Already in Use
```bash
# Kill process on port 5173
npx kill-port 5173
```

### Module Not Found
```bash
# Reinstall dependencies
npm install
```

### Build Fails
```bash
# Clear cache and rebuild
npm cache clean --force
rm -rf node_modules dist dist-electron
npm install
npm run build:win
```

### Electron Won't Start
```bash
# Check for errors in terminal
# Try rebuilding native modules
npm rebuild
```

---

## 📖 More Information

- See `package.json` for all available scripts
- See `INSTALLATION.md` for detailed setup
- See `README.md` for feature documentation
- See `QUICKSTART.md` for usage examples

---

**Happy Building! 🚀**
