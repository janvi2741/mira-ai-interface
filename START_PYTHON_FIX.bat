@echo off
echo ====================================
echo MIRA-CORA Python Fix Script
echo ====================================
echo.

echo [1/3] Checking Python installation...
python --version >nul 2>&1
if errorlevel 1 (
    echo Python not found in PATH. Trying python3...
    python3 --version >nul 2>&1
    if errorlevel 1 (
        echo Python3 not found. Trying py launcher...
        py --version >nul 2>&1
        if errorlevel 1 (
            echo Python not found. Checking installation location...
            if exist "C:\Python311\python.exe" (
                echo Found Python at C:\Python311\python.exe
                echo Adding to PATH temporarily...
                set PATH=C:\Python311;%PATH%
                echo Testing Python...
                python --version
                if errorlevel 1 (
                    echo Python still not working. Please disable Python execution aliases:
                    echo.
                    echo 1. Press Windows key
                    echo 2. Type "App execution aliases"
                    echo 3. Turn OFF Python toggle
                    echo 4. Restart Command Prompt
                    echo.
                    echo Then run this script again.
                    pause
                    exit /b 1
                ) else (
                    echo Python is working!
                    set PYTHON_CMD=python
                )
            ) else (
                echo Python not found at C:\Python311\python.exe
                echo Please reinstall Python with "Add to PATH" checked.
                pause
                exit /b 1
            )
        ) else (
            echo Python found with py launcher!
            set PYTHON_CMD=py
        )
    ) else (
        echo Python found with python3!
        set PYTHON_CMD=python3
    )
) else (
    echo Python found!
    set PYTHON_CMD=python
)

echo Python command: %PYTHON_CMD%

echo [2/3] Starting Backend Server...
cd /d "c:\Users\rajes\OneDrive\Desktop\iit_kgp_hackathon\mira-ai-interface-main\backend"

echo Installing backend dependencies...
%PYTHON_CMD% -m pip install fastapi uvicorn pydantic python-multipart >nul 2>&1

echo Starting backend on port 8000...
start "MIRA-CORA Backend" cmd /k "%PYTHON_CMD% main.py"

echo [3/3] Starting Frontend Server...
cd /d "c:\Users\rajes\OneDrive\Desktop\iit_kgp_hackathon\mira-ai-interface-main\mira-ai-interface-main"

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
echo Press any key to stop servers...
pause >nul

echo Stopping servers...
taskkill /f /im python.exe >nul 2>&1
taskkill /f /im node.exe >nul 2>&1
echo Servers stopped.
pause
