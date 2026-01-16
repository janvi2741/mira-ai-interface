#!/usr/bin/env python3
import requests
import json

def test_backend():
    try:
        # Test health endpoint
        print("🧪 Testing Backend Health...")
        response = requests.get("http://localhost:8000/api/health", timeout=5)
        print(f"✅ Health Status: {response.status_code}")
        print(f"📊 Response: {response.json()}")
        
        # Test reason endpoint
        print("\n🧪 Testing Reason API...")
        test_data = {
            "question": "Hello, I'm Janvi",
            "judging_mode": False
        }
        
        response = requests.post(
            "http://localhost:8000/api/reason",
            json=test_data,
            timeout=10
        )
        
        print(f"✅ Reason Status: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"🤖 Primary Answer: {data['primary_answer'][:100]}...")
            print(f"🎯 Confidence: {data['confidence']['level']}")
            print(f"📚 Sources: {len(data['supporting_sources']) + len(data['contradictory_sources'])}")
        else:
            print(f"❌ Error: {response.text}")
            
    except requests.exceptions.ConnectionError:
        print("❌ Backend not running on port 8000")
        print("💡 Make sure the backend is running with: python main.py")
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    test_backend()
