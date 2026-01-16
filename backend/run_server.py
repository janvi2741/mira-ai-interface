#!/usr/bin/env python3
import subprocess
import sys
import os

def main():
    print("🚀 MIRA-CORA Backend Server Starting...")
    print("📍 Backend: http://localhost:8000")
    print("📍 API Docs: http://localhost:8000/docs")
    print("📍 Frontend: http://localhost:5173")
    print("=" * 50)
    
    # Change to backend directory
    backend_dir = r"c:\Users\rajes\OneDrive\Desktop\iit_kgp_hackathon\mira-ai-interface-main\backend"
    os.chdir(backend_dir)
    
    try:
        # Start the FastAPI server
        import uvicorn
        uvicorn.run(
            "main:app",
            host="0.0.0.0",
            port=8000,
            reload=True,
            log_level="info"
        )
    except ImportError:
        print("❌ Error: uvicorn not found. Installing...")
        subprocess.run([sys.executable, "-m", "pip", "install", "uvicorn"], check=True)
        print("✅ Uvicorn installed. Starting server...")
        uvicorn.run(
            "main:app",
            host="0.0.0.0", 
            port=8000,
            reload=True,
            log_level="info"
        )
    except Exception as e:
        print(f"❌ Error starting server: {e}")
        print("💡 Try running: python main.py directly")
        print("💡 Or install dependencies: pip install -r requirements.txt")

if __name__ == "__main__":
    main()
