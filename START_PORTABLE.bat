@echo off
echo ====================================
echo MIRA-CORA Portable Python Setup
echo ====================================
echo.

echo [1/3] Downloading Portable Python...
echo.
echo Please download Python from: https://www.python.org/downloads/
echo.
echo Choose "Windows embeddable package (64-bit)" 
echo This is a portable version that doesn't need installation.
echo.
echo After downloading, extract to: C:\python311
echo.

echo [2/3] Testing Portable Python...
if exist "C:\python311\python.exe" (
    echo Found portable Python at C:\python311\python.exe
    set PYTHON_CMD=C:\python311\python.exe
    echo Testing Python...
    "C:\python311\python.exe" --version
) else (
    echo Portable Python not found at C:\python311\python.exe
    echo Please download and extract Python first.
    echo.
    echo Steps:
    echo 1. Go to https://www.python.org/downloads/
    echo 2. Download "Windows embeddable package (64-bit)"
    echo 3. Extract to C:\python311
    echo 4. Run this script again
    pause
    exit /b 1
)

echo [3/3] Starting MIRA-CORA with Portable Python...
cd /d "c:\Users\rajes\OneDrive\Desktop\iit_kgp_hackathon\mira-ai-interface-main\backend"

echo Installing backend dependencies...
"C:\python311\python.exe" -m pip install fastapi uvicorn pydantic python-multipart

echo Starting backend...
"C:\python311\python.exe" main.py

pause
