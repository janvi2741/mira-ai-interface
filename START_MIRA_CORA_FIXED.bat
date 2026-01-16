@echo off
echo ====================================
echo MIRA-CORA Deployment Script
echo ====================================
echo.

echo [1/4] Starting Backend Server...
c:\Users\rajes\OneDrive\Desktop\iit_kgp_hackathon\mira-ai-interface-main\backend\run_server.py

timeout /t 3 >nul

echo [2/4] Installing Frontend Dependencies...
c:\Users\rajes\OneDrive\Desktop\iit_kgp_hackathon\mira-ai-interface-main\mira-ai-interface-main
call npm install

echo [3/4] Starting Frontend Development Server...
start "Frontend Server" cmd /k "npm run dev"

echo [4/4] Launching Browser...
timeout /t 5 >nul
start http://localhost:5173

echo ====================================
echo MIRA-CORA is now running!
echo Frontend: http://localhost:5173
echo Backend API: http://localhost:8000
echo API Docs: http://localhost:8000/docs
echo ====================================
echo.
echo Press any key to stop servers...
pause >nul
