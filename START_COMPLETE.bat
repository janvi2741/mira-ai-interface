@echo off
echo ====================================
echo MIRA-CORA Complete Integration Script
echo ====================================
echo.

echo [1/4] Checking Python installation...
python --version >nul 2>&1
if errorlevel 1 (
    echo Python not found in PATH. Trying python3...
    python3 --version >nul 2>&1
    if errorlevel 1 (
        echo Python3 not found. Trying py launcher...
        py --version >nul 2>&1
        if errorlevel 1 (
            echo Python not found. Please install Python first.
            echo Download from: https://www.python.org/downloads/
            echo.
            echo Or disable Python execution aliases in Windows Settings:
            echo 1. Press Windows key
            echo 2. Type "App execution aliases"
            echo 3. Turn OFF Python toggle
            echo 4. Restart Command Prompt
            pause
            exit /b 1
        ) else (
            set PYTHON_CMD=py
        )
    ) else (
        set PYTHON_CMD=python3
    )
) else (
    set PYTHON_CMD=python
)

echo Python found: %PYTHON_CMD%

echo [2/4] Starting Backend Server...
cd /d "c:\Users\rajes\OneDrive\Desktop\iit_kgp_hackathon\mira-ai-interface-main\backend"

echo Installing backend dependencies...
%PYTHON_CMD% -m pip install fastapi uvicorn pydantic python-multipart >nul 2>&1

echo Starting backend on port 8000...
start "MIRA-CORA Backend" cmd /k "%PYTHON_CMD% main.py"

echo [3/4] Starting Frontend Server...
echo Installing frontend dependencies...
call npm install >nul 2>&1

echo Starting frontend on port 5173...
start "MIRA-CORA Frontend" cmd /k "npm run dev"

echo [4/4] Waiting for servers to start...
timeout /t 8 >nul

echo Launching browser...
start http://localhost:5173

echo ====================================
echo MIRA-CORA is now running!
echo ====================================
echo.
echo Frontend: http://localhost:5173
echo Backend API: http://localhost:8000
echo API Docs: http://localhost:8000/docs
echo.
echo Features:
echo - Multilingual support (8+ languages)
echo - Self-challenging reasoning
echo - Evidence-based confidence scoring
echo - General ChatGPT-like responses
echo - Real-time counter-perspective analysis
echo.
echo Press any key to stop servers...
pause >nul

echo Stopping servers...
taskkill /f /im python.exe >nul 2>&1
taskkill /f /im node.exe >nul 2>&1
echo Servers stopped.
pause
