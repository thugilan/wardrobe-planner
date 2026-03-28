@echo off
echo =======================================
echo    Stopping Wardrobe Planner
echo =======================================
echo.
echo [1/1] Searching for proxy server running on port 8000...
for /f "tokens=5" %%a in ('netstat -aon ^| find "8000" ^| find "LISTENING"') do (
    echo Discovered active server PID: %%a
    echo Terminating server process...
    taskkill /F /PID %%a
)
echo.
echo Services have been successfully stopped!
timeout /t 3 >nul
