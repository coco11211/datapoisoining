@echo off
echo ========================================
echo Data Poisoning Lab - Windows Build
echo ========================================
echo.

echo [1/4] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: npm install failed
    pause
    exit /b %errorlevel%
)
echo.

echo [2/4] Compiling TypeScript...
call npx tsc
if %errorlevel% neq 0 (
    echo ERROR: TypeScript compilation failed
    pause
    exit /b %errorlevel%
)
echo.

echo [3/4] Building React app with Vite...
call npx vite build
if %errorlevel% neq 0 (
    echo ERROR: Vite build failed
    pause
    exit /b %errorlevel%
)
echo.

echo [4/4] Packaging Electron app...
call npx electron-builder --win
if %errorlevel% neq 0 (
    echo ERROR: Electron builder failed
    pause
    exit /b %errorlevel%
)
echo.

echo ========================================
echo BUILD SUCCESSFUL!
echo ========================================
echo.
echo Installer location: release\Data Poisoning Lab Setup 1.0.0.exe
echo.
pause
