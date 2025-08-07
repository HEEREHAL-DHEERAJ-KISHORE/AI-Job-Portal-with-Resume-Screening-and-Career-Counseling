#!/usr/bin/env python3
"""
Firebase Configuration Diagnostic Script
This script helps identify Firebase configuration issues.
"""

import os
import json

def check_firebase_config():
    """Check Firebase configuration file"""
    print("🔍 Checking Firebase configuration...")
    
    config_file = "static/js/firebase_config.js"
    
    if not os.path.exists(config_file):
        print("❌ Firebase config file not found!")
        return False
    
    try:
        with open(config_file, 'r') as f:
            content = f.read()
            
        # Check for placeholder app ID
        if "your-app-id" in content:
            print("❌ Firebase config has placeholder app ID")
            print("💡 You need to update the appId with the real value from Firebase Console")
            return False
        
        # Check if all required fields are present
        required_fields = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId']
        missing_fields = []
        
        for field in required_fields:
            if field not in content:
                missing_fields.append(field)
        
        if missing_fields:
            print(f"❌ Missing Firebase config fields: {', '.join(missing_fields)}")
            return False
        
        print("✅ Firebase config file exists and has all required fields")
        return True
        
    except Exception as e:
        print(f"❌ Error reading Firebase config: {e}")
        return False

def check_firebase_service_account():
    """Check Firebase service account file"""
    print("\n🔍 Checking Firebase service account...")
    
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
        return True
        
    except json.JSONDecodeError:
        print("❌ Firebase service account file is not valid JSON")
        return False
    except Exception as e:
        print(f"❌ Error reading service account: {e}")
        return False

def check_environment_variables():
    """Check environment variables"""
    print("\n🔍 Checking environment variables...")
    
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

def main():
    """Main diagnostic function"""
    print("=" * 60)
    print("🔧 Firebase Configuration Diagnostic")
    print("=" * 60)
    
    # Check Firebase config
    config_ok = check_firebase_config()
    
    # Check service account
    service_ok = check_firebase_service_account()
    
    # Check environment variables
    env_ok = check_environment_variables()
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 Diagnostic Results")
    print("=" * 60)
    
    if config_ok and service_ok and env_ok:
        print("🎉 All configurations look good!")
        print("\n✅ Firebase config: Valid")
        print("✅ Service account: Valid")
        print("✅ Environment variables: Set")
        print("\n🔧 Next steps:")
        print("1. Enable Firebase Authentication in Firebase Console")
        print("2. Create a web app in Firebase Console")
        print("3. Update the appId in firebase_config.js")
        print("4. Test registration at http://localhost:5000/register")
    else:
        print("❌ Some configurations need attention")
        print("\n🔧 Issues found:")
        if not config_ok:
            print("- Firebase configuration needs updating")
        if not service_ok:
            print("- Firebase service account file is missing or invalid")
        if not env_ok:
            print("- Environment variables are missing")
        
        print("\n💡 Solutions:")
        print("1. Follow the FIX_CREATE_ACCOUNT.md guide")
        print("2. Enable Firebase Authentication in Firebase Console")
        print("3. Create a web app and get the real app ID")
        print("4. Update firebase_config.js with the correct app ID")

if __name__ == "__main__":
    main() 