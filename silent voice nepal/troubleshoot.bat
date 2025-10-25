@echo off
echo ========================================
echo   Silent Voice Nepal - Troubleshooting
echo ========================================
echo.
echo Opening test page...
echo.
start "" "test.html"
echo.
echo Test page opened!
echo.
echo Click "Test All Files" button to check if all files exist.
echo.
echo If test page doesn't open, try these:
echo 1. Open "test.html" manually from your folder
echo 2. Open "index.html" manually
echo 3. Check if CSS and JS folders exist
echo.
echo ========================================
echo.
echo Common Issues and Fixes:
echo.
echo Issue 1: Blank page or styles not loading
echo Fix: Press Ctrl+F5 to hard refresh
echo.
echo Issue 2: "Not found" error
echo Fix: Make sure all files are in correct folders:
echo   - css/styles.css
echo   - js/main.js
echo   - js/post.js
echo   - js/category.js
echo.
echo Issue 3: JavaScript not working
echo Fix: Open browser console (F12) to see errors
echo.
echo ========================================
pause
