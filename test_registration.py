#!/usr/bin/env python3
"""
Test script to check if the Flask app is running and accessible
"""

import requests
import time

def test_flask_app():
    """Test if the Flask app is running"""
    print("🔍 Testing Flask app...")
    
    try:
        # Test if the app is running
        response = requests.get('http://localhost:5000/', timeout=5)
        if response.status_code == 200:
            print("✅ Flask app is running and accessible")
            return True
        else:
            print(f"❌ Flask app returned status code: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Flask app is not running or not accessible")
        print("💡 Start the app with: python run_with_env.py")
        return False
    except Exception as e:
        print(f"❌ Error testing Flask app: {e}")
        return False

def test_registration_page():
    """Test if the registration page is accessible"""
    print("\n🔍 Testing registration page...")
    
    try:
        response = requests.get('http://localhost:5000/register', timeout=5)
        if response.status_code == 200:
            print("✅ Registration page is accessible")
            return True
        else:
            print(f"❌ Registration page returned status code: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing registration page: {e}")
        return False

def test_firebase_test_page():
    """Test if the Firebase test page is accessible"""
    print("\n🔍 Testing Firebase test page...")
    
    try:
        response = requests.get('http://localhost:5000/test_firebase', timeout=5)
        if response.status_code == 200:
            print("✅ Firebase test page is accessible")
            return True
        else:
            print(f"❌ Firebase test page returned status code: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing Firebase test page: {e}")
        return False

def main():
    """Main test function"""
    print("=" * 60)
    print("🤖 AI Job Portal - Registration Test")
    print("=" * 60)
    
    # Test Flask app
    flask_ok = test_flask_app()
    
    if not flask_ok:
        print("\n❌ Flask app is not running!")
        print("Please start the app with: python run_with_env.py")
        return
    
    # Test registration page
    registration_ok = test_registration_page()
    
    # Test Firebase test page
    firebase_test_ok = test_firebase_test_page()
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 Test Results")
    print("=" * 60)
    
    if flask_ok and registration_ok and firebase_test_ok:
        print("🎉 All tests passed!")
        print("\n✅ Flask app: Running")
        print("✅ Registration page: Accessible")
        print("✅ Firebase test page: Accessible")
        print("\n🌐 You can now:")
        print("1. Visit http://localhost:5000/register to test registration")
        print("2. Visit http://localhost:5000/test_firebase to test Firebase")
        print("3. Check browser console for any JavaScript errors")
    else:
        print("❌ Some tests failed")
        print("\n🔧 Next steps:")
        print("1. Make sure the Flask app is running")
        print("2. Check if all dependencies are installed")
        print("3. Try starting the app with: python run_with_env.py")

if __name__ == "__main__":
    main() 