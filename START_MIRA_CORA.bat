@echo off
echo ====================================
echo MIRA-CORA Deployment Script
echo ====================================
echo.

echo [1/4] Starting Backend Server...
REM Check if backend directory exists, if not, create it
if not exist "backend" (
    echo Creating backend directory...
    mkdir backend
)

REM Navigate to backend directory
cd /d "c:/Users/rajes/OneDrive/Desktop/iit_kgp_hackathon/mira-ai-interface-main\backend"

REM Try to start backend server with python, fallback to python3
echo Attempting to start with python...
python main.py 2>nul
if errorlevel 1 (
    echo Python failed, trying python3...
    python3 main.py 2>nul
    if errorlevel 1 (
        echo Python3 also failed, trying with full path...
        "c:\Users\rajes\OneDrive\Desktop\iit_kgp_hackathon\mira-ai-interface-main\backend\python.exe" main.py 2>nul
    ) else (
        echo Backend started successfully with Python3!
    )
) else (
    echo Backend started successfully with Python!
)

echo [2/4] Installing Frontend Dependencies...
REM Check if frontend directory exists, if not, create it
if not exist "mira-ai-interface-main" (
    echo Creating frontend directory...
    mkdir mira-ai-interface-main
)

REM Navigate to frontend directory
cd /d "c:/Users/rajes/OneDrive/Desktop/iit_kgp_hackathon/mira-ai-interface-main\mira-ai-interface-main"

REM Install frontend dependencies
echo Installing frontend dependencies...
call npm install

echo [3/4] Starting Frontend Development Server...
echo Starting frontend server...
call npm run dev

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
