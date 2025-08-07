#!/usr/bin/env python3
"""
Test Integration Script for AI Job Portal
This script tests the Firebase and Gemini API integrations.
"""

import os
import sys
import google.generativeai as genai
import firebase_admin
from firebase_admin import credentials, auth, firestore

def test_gemini_integration():
    """Test Gemini API integration"""
    print("🧠 Testing Gemini API integration...")
    
    try:
        # Set up Gemini API
        api_key = "AIzaSyBhaIyWZVBaz-O2B89psAt3nHOV37j3laA"
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('gemini-1.5-pro')
        
        # Test with a simple prompt
        response = model.generate_content("Hello! Can you help me with a quick test? Just respond with 'Gemini API is working!'")
        
        if response.text:
            print("✅ Gemini API integration successful!")
            print(f"Response: {response.text}")
            return True
        else:
            print("❌ Gemini API returned empty response")
            return False
            
    except Exception as e:
        print(f"❌ Gemini API integration failed: {e}")
        return False

def test_firebase_integration():
    """Test Firebase Admin SDK integration"""
    print("\n🔥 Testing Firebase Admin SDK integration...")
    
    try:
        # Check if service account file exists
        if not os.path.exists("firebase-service-account.json"):
            print("❌ Firebase service account file not found")
            return False
        
        # Initialize Firebase Admin SDK
        cred = credentials.Certificate("firebase-service-account.json")
        firebase_admin.initialize_app(cred)
        db = firestore.client()
        
        print("✅ Firebase Admin SDK initialized successfully!")
        
        # Test Firestore connection
        test_doc = db.collection('test').document('integration')
        test_doc.set({
            'test': True,
            'timestamp': firestore.SERVER_TIMESTAMP
        })
        
        print("✅ Firestore write test successful!")
        
        # Clean up test document
        test_doc.delete()
        print("✅ Firestore cleanup successful!")
        
        return True
        
    except Exception as e:
        print(f"❌ Firebase integration failed: {e}")
        return False

def test_environment_setup():
    """Test environment setup"""
    print("\n🔧 Testing environment setup...")
    
    # Check required files
    required_files = [
        'app.py',
        'requirements.txt',
        'firebase-service-account.json',
        'templates/index.html',
        'static/js/firebase_config.js'
    ]
    
    all_files_exist = True
    for file in required_files:
        if os.path.exists(file):
            print(f"✅ {file} exists")
        else:
            print(f"❌ {file} not found")
            all_files_exist = False
    
    return all_files_exist

def main():
    """Main test function"""
    print("=" * 60)
    print("🤖 AI Job Portal - Integration Test")
    print("=" * 60)
    
    # Test environment setup
    env_ok = test_environment_setup()
    
    if not env_ok:
        print("\n❌ Environment setup failed. Please check missing files.")
        return
    
    # Test Gemini API
    gemini_ok = test_gemini_integration()
    
    # Test Firebase
    firebase_ok = test_firebase_integration()
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 Integration Test Results")
    print("=" * 60)
    
    if env_ok and gemini_ok and firebase_ok:
        print("🎉 All integrations successful!")
        print("\n✅ Environment setup: OK")
        print("✅ Gemini API: OK")
        print("✅ Firebase Admin SDK: OK")
        print("\n🚀 Your AI Job Portal is ready to run!")
        print("Run 'python app.py' to start the application")
    else:
        print("❌ Some integrations failed. Please check the errors above.")
        
        if not gemini_ok:
            print("💡 Gemini API issue: Check your API key and internet connection")
        if not firebase_ok:
            print("💡 Firebase issue: Check your service account file and project configuration")

if __name__ == "__main__":
    main() 