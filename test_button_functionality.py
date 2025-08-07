#!/usr/bin/env python3
"""
Registration Button Functionality Test
This script tests the registration button and form functionality.
"""

import requests
import time
from datetime import datetime

def test_registration_page():
    """Test registration page accessibility and form elements"""
    print("🔍 Testing registration page...")
    try:
        response = requests.get("http://localhost:5000/register", timeout=5)
        if response.status_code == 200:
            print("✅ Registration page is accessible")
            
            # Check for important form elements
            content = response.text
            required_elements = [
                'id="registerForm"',
                'id="firstName"',
                'id="lastName"',
                'id="email"',
                'id="password"',
                'id="confirmPassword"',
                'Create Account',
                'firebase'
            ]
            
            missing_elements = []
            for element in required_elements:
                if element not in content:
                    missing_elements.append(element)
            
            if missing_elements:
                print(f"⚠️ Missing elements: {', '.join(missing_elements)}")
            else:
                print("✅ All required form elements are present")
            
            return True
        else:
            print(f"❌ Registration page returned status code: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing registration page: {e}")
        return False

def test_firebase_integration():
    """Test Firebase integration on registration page"""
    print("\n🔍 Testing Firebase integration...")
    try:
        response = requests.get("http://localhost:5000/register", timeout=5)
        content = response.text
        
        # Check for Firebase SDK
        if 'firebasejs' in content:
            print("✅ Firebase SDK is loaded")
        else:
            print("❌ Firebase SDK not found")
            return False
        
        # Check for Firebase config
        if 'firebaseConfig' in content or 'firebase_config.js' in content:
            print("✅ Firebase configuration is present")
        else:
            print("❌ Firebase configuration not found")
            return False
        
        # Check for auth.js
        if 'auth.js' in content:
            print("✅ Authentication JavaScript is loaded")
        else:
            print("❌ Authentication JavaScript not found")
            return False
        
        return True
    except Exception as e:
        print(f"❌ Error testing Firebase integration: {e}")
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

def test_flask_app_status():
    """Test if Flask app is running"""
    print("🔍 Testing Flask app status...")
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

def main():
    """Main test function"""
    print("=" * 60)
    print("🔧 Registration Button Functionality Test")
    print("=" * 60)
    print(f"Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print()
    
    # Run all tests
    flask_ok = test_flask_app_status()
    registration_ok = False
    firebase_ok = False
    debug_ok = False
    
    if flask_ok:
        registration_ok = test_registration_page()
        firebase_ok = test_firebase_integration()
        debug_ok = test_debug_page()
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 Test Results")
    print("=" * 60)
    
    tests = [
        ("Flask App", flask_ok),
        ("Registration Page", registration_ok),
        ("Firebase Integration", firebase_ok),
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
        print("\n✅ Your registration button should be working")
        print("🌐 You can now:")
        print("   1. Visit http://localhost:5000/register")
        print("   2. Check Firebase status indicator")
        print("   3. Try creating a test account")
        print("   4. Visit http://localhost:5000/debug_registration for detailed testing")
    else:
        print("❌ Some tests failed")
        print("\n🔧 Next steps:")
        print("   1. Start Flask app: python run_with_env.py")
        print("   2. Enable Firebase Authentication in Firebase Console")
        print("   3. Check browser console for JavaScript errors")
        print("   4. Follow the FIX_BUTTON_ISSUE.md guide")
    
    print("\n" + "=" * 60)
    print("🔍 Manual Testing Steps:")
    print("1. Open http://localhost:5000/register")
    print("2. Press F12 to open Developer Tools")
    print("3. Go to Console tab")
    print("4. Fill out the registration form")
    print("5. Click 'Create Account' button")
    print("6. Check for any error messages in console")
    print("7. If errors occur, follow FIX_BUTTON_ISSUE.md guide")

if __name__ == "__main__":
    main() 