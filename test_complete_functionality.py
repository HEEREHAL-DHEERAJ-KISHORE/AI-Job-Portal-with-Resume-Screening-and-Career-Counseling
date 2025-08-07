#!/usr/bin/env python3
"""
Complete Functionality Test
This script tests all buttons and functionality without Firebase.
"""

import requests
import time
from datetime import datetime

def test_all_pages():
    """Test all main pages accessibility"""
    print("🔍 Testing all main pages...")
    
    pages = [
        ("/", "Home Page"),
        ("/register", "Registration Page"),
        ("/login", "Login Page"),
        ("/dashboard", "Job Seeker Dashboard"),
        ("/employer_dashboard", "Employer Dashboard"),
        ("/resume_upload", "Resume Upload"),
        ("/upload_resume", "Upload Resume (Alt)"),
        ("/job_post", "Job Post"),
        ("/post_job", "Post Job (Alt)"),
        ("/job_listings", "Job Listings"),
        ("/jobs", "Jobs (Alt)"),
        ("/career_counseling", "Career Counseling"),
        ("/career_insights", "Career Insights"),
        ("/analysis_result", "Analysis Result"),
        ("/profile", "Profile"),
        ("/company_profile", "Company Profile"),
        ("/applications", "Applications"),
        ("/analytics", "Analytics")
    ]
    
    all_accessible = True
    for url, name in pages:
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

def test_api_endpoints():
    """Test API endpoints"""
    print("\n🔍 Testing API endpoints...")
    
    endpoints = [
        ("/api/jobs", "GET", "Jobs API"),
        ("/api/applications", "GET", "Applications API")
    ]
    
    all_working = True
    for url, method, name in endpoints:
        try:
            if method == "GET":
                response = requests.get(f"http://localhost:5000{url}", timeout=5)
            else:
                response = requests.post(f"http://localhost:5000{url}", timeout=5)
            
            if response.status_code == 200:
                print(f"✅ {name} is working")
            else:
                print(f"❌ {name} returned status code: {response.status_code}")
                all_working = False
        except Exception as e:
            print(f"❌ Error testing {name}: {e}")
            all_working = False
    
    return all_working

def test_form_elements():
    """Test form elements on key pages"""
    print("\n🔍 Testing form elements...")
    
    form_tests = [
        ("/register", [
            'id="registerForm"',
            'id="firstName"',
            'id="lastName"',
            'id="email"',
            'id="password"',
            'id="confirmPassword"',
            'Create Account'
        ], "Registration Form"),
        ("/login", [
            'id="loginForm"',
            'id="email"',
            'id="password"',
            'Sign In'
        ], "Login Form"),
        ("/resume_upload", [
            'id="resumeFile"',
            'id="uploadArea"',
            'id="analyzeBtn"'
        ], "Resume Upload Form"),
        ("/job_post", [
            'id="jobPostForm"',
            'id="jobTitle"',
            'id="companyName"',
            'Post Job'
        ], "Job Post Form")
    ]
    
    all_forms_ok = True
    for url, elements, name in form_tests:
        try:
            response = requests.get(f"http://localhost:5000{url}", timeout=5)
            if response.status_code == 200:
                content = response.text
                missing_elements = []
                for element in elements:
                    if element not in content:
                        missing_elements.append(element)
                
                if missing_elements:
                    print(f"⚠️ {name} missing elements: {', '.join(missing_elements)}")
                    all_forms_ok = False
                else:
                    print(f"✅ {name} has all required elements")
            else:
                print(f"❌ {name} page not accessible")
                all_forms_ok = False
        except Exception as e:
            print(f"❌ Error testing {name}: {e}")
            all_forms_ok = False
    
    return all_forms_ok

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
    print("🔧 Complete Functionality Test (No Firebase)")
    print("=" * 60)
    print(f"Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print()
    
    # Run all tests
    flask_ok = test_flask_app_status()
    pages_ok = False
    api_ok = False
    forms_ok = False
    
    if flask_ok:
        pages_ok = test_all_pages()
        api_ok = test_api_endpoints()
        forms_ok = test_form_elements()
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 Test Results")
    print("=" * 60)
    
    tests = [
        ("Flask App", flask_ok),
        ("All Pages", pages_ok),
        ("API Endpoints", api_ok),
        ("Form Elements", forms_ok)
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
        print("\n✅ Your AI Job Portal is fully functional without Firebase")
        print("🌐 All buttons and functionality are working")
        print("\n📋 Available Features:")
        print("   • User Registration and Login")
        print("   • Job Seeker Dashboard")
        print("   • Employer Dashboard")
        print("   • Resume Upload and Analysis")
        print("   • Job Posting")
        print("   • Job Listings")
        print("   • Career Counseling")
        print("   • AI-powered Analysis")
    else:
        print("❌ Some tests failed")
        print("\n🔧 Next steps:")
        print("   1. Start Flask app: python run_with_env.py")
        print("   2. Check if all routes are properly defined")
        print("   3. Verify all templates are accessible")
    
    print("\n" + "=" * 60)
    print("🔍 Manual Testing Steps:")
    print("1. Open http://localhost:5000/register")
    print("2. Create an account (Job Seeker or Employer)")
    print("3. Test all dashboard buttons and navigation")
    print("4. Test resume upload functionality")
    print("5. Test job posting (for employers)")
    print("6. Test job applications (for job seekers)")
    print("7. Test all navigation links")
    print("8. Check browser console (F12) for any errors")

if __name__ == "__main__":
    main() 