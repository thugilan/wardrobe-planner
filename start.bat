@echo off
echo =======================================
echo    Starting Wardrobe Planner
echo =======================================
echo.
echo [1/2] Starting local proxy and web server on port 8000...
start "Wardrobe Planner Server" /MIN cmd /c "python server.py"

echo Waiting for server to initialize...
timeout /t 2 /nobreak >nul

echo [2/2] Opening application in default browser...
start http://localhost:8000

echo.
echo All services started successfully!
echo Close this window at any time. To stop the server, run stop.bat.
timeout /t 3 >nul
