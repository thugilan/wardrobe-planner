@echo off
echo Starting Wardrobe Outfit Planner...
echo.
echo The application will open in your default browser.
echo Press Ctrl+C to stop the server.
echo.

cd /d "%~dp0"

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo Starting Python HTTP Server...
    echo Open your browser and navigate to: http://localhost:8000
    echo.
    python -m http.server 8000
) else (
    REM Try Python 3 command
    python3 --version >nul 2>&1
    if %errorlevel% equ 0 (
        echo Starting Python HTTP Server...
        echo Open your browser and navigate to: http://localhost:8000
        echo.
        python3 -m http.server 8000
    ) else (
        echo Python is not installed. Opening file directly in browser...
        start index.html
    )
)
