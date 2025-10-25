@echo off
echo Opening Publishing Guides...
echo.
start "" "QUICK_PUBLISH.md"
timeout /t 1 >nul
start "" "PUBLISH_GUIDE.md"
timeout /t 1 >nul
start "" "PUBLISHING_CHECKLIST.md"
echo.
echo All guides opened!
echo.
pause
