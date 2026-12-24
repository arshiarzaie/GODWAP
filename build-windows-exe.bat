@echo off
title GODWAP - Build Windows EXE
echo ========================================
echo   Building GODWAP Windows Installer EXE
echo ========================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
  echo [ERROR] Node.js is not installed. Please install Node.js 22+ from https://nodejs.org
  pause
  exit /b 1
)

echo [1/4] Installing project dependencies...
call npm install || goto :err

echo [2/4] Building GODWAP web bundle...
call npm run build || goto :err

echo [3/4] Installing Electron packager (temporary)...
call npm install --no-save electron electron-builder || goto :err

echo [4/4] Packaging Windows EXE installer and portable binary...
call npx electron-builder --win --x64 --config electron-builder.yml || goto :err

echo.
echo Done! Opening the release folder...
explorer release
exit /b 0

:err
echo.
echo [ERROR] Build failed. Check the output above.
pause
exit /b 1
