@echo off
echo 🧹 Clearing authentication data and opening app...

REM Clear browser data (if possible)
echo Clearing localStorage and sessionStorage...

REM Open the clear auth page first
start "" "client/clear-auth.html"

REM Wait a moment
timeout /t 2 /nobreak >nul

REM Open the main app
start "" "http://localhost:5175"

echo ✅ Done! Check your browser.
pause
