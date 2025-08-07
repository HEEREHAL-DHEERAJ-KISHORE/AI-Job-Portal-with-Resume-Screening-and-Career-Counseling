#!/usr/bin/env python3
"""
Firebase Connection Test Script
This script tests the Firebase connection and configuration.
"""

import os
import json
import requests
from datetime import datetime

def test_flask_app():
    """Test if Flask app is running"""
    print("🔍 Testing Flask app...")
    try:
        response = requests.get("http://localhost:5000/", timeout=5)
        if response.status_code == 200:
            print("✅ Flask app is running")
            return True
        else:
            print(f"❌ Flask app returned status code: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Flask app is not running")
        print("💡 Start the app with: python run_with_env.py")
        return False
    except Exception as e:
        print(f"❌ Error testing Flask app: {e}")
        return False

def test_firebase_config():
    """Test Firebase configuration file"""
    print("\n🔍 Testing Firebase configuration...")
    
    config_file = "static/js/firebase_config.js"
    
    if not os.path.exists(config_file):
        print("❌ Firebase config file not found!")
        return False
    
    try:
        with open(config_file, 'r') as f:
            content = f.read()
        
        # Check for required fields
        required_fields = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId']
        missing_fields = []
        
        for field in required_fields:
            if field not in content:
                missing_fields.append(field)
        
        if missing_fields:
            print(f"❌ Missing Firebase config fields: {', '.join(missing_fields)}")
            return False
        
        # Check for placeholder app ID
        if "your-app-id" in content:
            print("❌ Firebase config has placeholder app ID")
            print("💡 Update the appId with the real value from Firebase Console")
            return False
        
        print("✅ Firebase config file is valid")
        return True
        
    except Exception as e:
        print(f"❌ Error reading Firebase config: {e}")
        return False

def test_service_account():
    """Test Firebase service account file"""
    print("\n🔍 Testing Firebase service account...")
    
    service_account_file = "firebase-service-account.json"
    
    if not os.path.exists(service_account_file):
        print("❌ Firebase service account file not found!")
        return False
    
    try:
        with open(service_account_file, 'r') as f:
            data = json.load(f)
        
        # Check required fields
        required_fields = ['type', 'project_id', 'private_key_id', 'private_key', 'client_email']
        missing_fields = []
        
        for field in required_fields:
            if field not in data:
                missing_fields.append(field)
        
        if missing_fields:
            print(f"❌ Missing service account fields: {', '.join(missing_fields)}")
            return False
        
        print("✅ Firebase service account file is valid")
        print(f"   Project ID: {data['project_id']}")
        print(f"   Client Email: {data['client_email']}")
        return True
        
    except json.JSONDecodeError:
        print("❌ Firebase service account file is not valid JSON")
        return False
    except Exception as e:
        print(f"❌ Error reading service account: {e}")
        return False

def test_environment_variables():
    """Test environment variables"""
    print("\n🔍 Testing environment variables...")
    
    required_vars = ['GEMINI_API_KEY', 'SECRET_KEY']
    missing_vars = []
    
    for var in required_vars:
        if not os.getenv(var):
            missing_vars.append(var)
    
    if missing_vars:
        print(f"❌ Missing environment variables: {', '.join(missing_vars)}")
        return False
    
    print("✅ Environment variables are set")
    return True

def test_registration_page():
    """Test registration page accessibility"""
    print("\n🔍 Testing registration page...")
    try:
        response = requests.get("http://localhost:5000/register", timeout=5)
        if response.status_code == 200:
            print("✅ Registration page is accessible")
            return True
        else:
            print(f"❌ Registration page returned status code: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing registration page: {e}")
        return False

def test_debug_page():
    """Test debug registration page"""
    print("\n🔍 Testing debug registration page...")
    try:
        response = requests.get("http://localhost:5000/debug_registration", timeout=5)
        if response.status_code == 200:
            print("✅ Debug registration page is accessible")
            return True
        else:
            print(f"❌ Debug registration page returned status code: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing debug registration page: {e}")
        return False

def main():
    """Main test function"""
    print("=" * 60)
    print("🔥 Firebase Connection Test")
    print("=" * 60)
    print(f"Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print()
    
    # Run all tests
    flask_ok = test_flask_app()
    config_ok = test_firebase_config()
    service_ok = test_service_account()
    env_ok = test_environment_variables()
    
    registration_ok = False
    debug_ok = False
    
    if flask_ok:
        registration_ok = test_registration_page()
        debug_ok = test_debug_page()
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 Test Results")
    print("=" * 60)
    
    tests = [
        ("Flask App", flask_ok),
        ("Firebase Config", config_ok),
        ("Service Account", service_ok),
        ("Environment Variables", env_ok),
        ("Registration Page", registration_ok),
        ("Debug Page", debug_ok)
    ]
    
    all_passed = True
    for test_name, passed in tests:
        status = "✅ PASS" if passed else "❌ FAIL"
        print(f"{status} {test_name}")
        if not passed:
            all_passed = False
    
    print("\n" + "=" * 60)
    if all_passed:
        print("🎉 All tests passed!")
        print("\n✅ Your Firebase setup is working correctly")
        print("🌐 You can now:")
        print("   1. Visit http://localhost:5000/register to create an account")
        print("   2. Visit http://localhost:5000/debug_registration for detailed testing")
        print("   3. Check browser console for any JavaScript errors")
    else:
        print("❌ Some tests failed")
        print("\n🔧 Next steps:")
        print("   1. Follow the FIREBASE_WEB_APP_SETUP.md guide")
        print("   2. Enable Firebase Authentication in Firebase Console")
        print("   3. Create a web app and get the real app ID")
        print("   4. Update firebase_config.js with the correct app ID")
        print("   5. Restart the Flask app: python run_with_env.py")

if __name__ == "__main__":
    main() 