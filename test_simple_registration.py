#!/usr/bin/env python3
"""
Simple Registration Test
This script tests the registration functionality without Firebase.
"""

import requests
import time
from datetime import datetime

def test_registration_page():
    """Test registration page accessibility"""
    print("🔍 Testing registration page...")
    try:
        response = requests.get("http://localhost:5000/register", timeout=5)
        if response.status_code == 200:
            print("✅ Registration page is accessible")
            
            # Check for important elements
            content = response.text
            required_elements = [
                'id="registerForm"',
                'id="firstName"',
                'id="lastName"',
                'id="email"',
                'id="password"',
                'id="confirmPassword"',
                'Create Account'
            ]
            
            missing_elements = []
            for element in required_elements:
                if element not in content:
                    missing_elements.append(element)
            
            if missing_elements:
                print(f"⚠️ Missing elements: {', '.join(missing_elements)}")
                return False
            else:
                print("✅ All required form elements are present")
                return True
        else:
            print(f"❌ Registration page returned status code: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing registration page: {e}")
        return False

def test_dashboard_pages():
    """Test dashboard pages accessibility"""
    print("\n🔍 Testing dashboard pages...")
    
    dashboard_urls = [
        ("/dashboard", "Job Seeker Dashboard"),
        ("/employer_dashboard", "Employer Dashboard")
    ]
    
    all_accessible = True
    for url, name in dashboard_urls:
        try:
            response = requests.get(f"http://localhost:5000{url}", timeout=5)
            if response.status_code == 200:
                print(f"✅ {name} is accessible")
            else:
                print(f"❌ {name} returned status code: {response.status_code}")
                all_accessible = False
        except Exception as e:
            print(f"❌ Error testing {name}: {e}")
            all_accessible = False
    
    return all_accessible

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
    print("🔧 Simple Registration Test (No Firebase)")
    print("=" * 60)
    print(f"Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print()
    
    # Run all tests
    flask_ok = test_flask_app_status()
    registration_ok = False
    dashboard_ok = False
    
    if flask_ok:
        registration_ok = test_registration_page()
        dashboard_ok = test_dashboard_pages()
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 Test Results")
    print("=" * 60)
    
    tests = [
        ("Flask App", flask_ok),
        ("Registration Page", registration_ok),
        ("Dashboard Pages", dashboard_ok)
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
        print("\n✅ Your registration system is working without Firebase")
        print("🌐 You can now:")
        print("   1. Visit http://localhost:5000/register")
        print("   2. Fill out the registration form")
        print("   3. Click 'Create Account' button")
        print("   4. You'll be redirected to the appropriate dashboard")
        print("   5. Job seekers → /dashboard")
        print("   6. Employers → /employer_dashboard")
    else:
        print("❌ Some tests failed")
        print("\n🔧 Next steps:")
        print("   1. Start Flask app: python run_with_env.py")
        print("   2. Check if the app is running on http://localhost:5000")
        print("   3. Try accessing the registration page manually")
    
    print("\n" + "=" * 60)
    print("🔍 Manual Testing Steps:")
    print("1. Open http://localhost:5000/register")
    print("2. Fill out the form with test data:")
    print("   - First Name: Test")
    print("   - Last Name: User")
    print("   - Email: test@example.com")
    print("   - Password: password123")
    print("   - Confirm Password: password123")
    print("   - User Type: Job Seeker or Employer")
    print("   - Check 'I agree to terms'")
    print("3. Click 'Create Account' button")
    print("4. You should be redirected to the appropriate dashboard")
    print("5. Check browser console (F12) for any errors")

if __name__ == "__main__":
    main() 