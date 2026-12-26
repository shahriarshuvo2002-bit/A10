@echo off
title PixelMart - First Run
cd /d "%~dp0"
echo ==========================================
echo          PIXELMART QUICK START
echo ==========================================
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install Node.js LTS first.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing root dependencies...
  call npm install
)
if not exist client\node_modules (
  echo Installing frontend dependencies...
  call npm --prefix client install
)
if not exist server\node_modules (
  echo Installing backend dependencies...
  call npm --prefix server install
)
echo Starting PixelMart...
call npm run dev
pause
