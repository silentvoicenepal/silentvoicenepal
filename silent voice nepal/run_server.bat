@echo off
echo Checking for Python...
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo Python found. Starting server...
    cd /d "c:\Users\admin\Desktop\silent voice nepal"
    python -m http.server 8000
    echo Server started at http://localhost:8000
) else (
    echo Python not found. Please install Python to run the local server.
    echo Alternatively, you can double-click on open_website.bat to view the site directly.
)
pause