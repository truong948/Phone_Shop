@echo off
echo 🚀 Opening Phone Shop with fresh state...

REM Clear browser data first
echo Clearing browser data...
start "" "client/clear-browser-data.html"

REM Wait a moment
timeout /t 3 /nobreak >nul

REM Open the main app
echo Opening main application...
start "" "http://localhost:5175"

echo ✅ Done! Check your browser for the login button.
pause
