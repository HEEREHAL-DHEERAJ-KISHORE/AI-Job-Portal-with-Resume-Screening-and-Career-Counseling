#!/usr/bin/env python3
"""
AI Job Portal - Environment Setup and Run Script
This script sets up environment variables and runs the Flask application.
"""

import os
import sys
import subprocess

def setup_environment():
    """Set up environment variables"""
    print("🔧 Setting up environment variables...")
    
    # Import and run the comprehensive environment configuration
    try:
        from environment_config import setup_environment as setup_env
        setup_env()
    except ImportError:
        # Fallback to basic environment setup if environment_config.py is not available
        os.environ['SECRET_KEY'] = 'ai-job-portal-secret-key-2024'
        os.environ['GEMINI_API_KEY'] = 'AIzaSyBhaIyWZVBaz-O2B89psAt3nHOV37j3laA'
        os.environ['FIREBASE_API_KEY'] = 'AIzaSyBhaIyWZVBaz-O2B89psAt3nHOV37j3laA'
        os.environ['FIREBASE_AUTH_DOMAIN'] = 'ai-job-portal-91f43.firebaseapp.com'
        os.environ['FIREBASE_PROJECT_ID'] = 'ai-job-portal-91f43'
        os.environ['FIREBASE_STORAGE_BUCKET'] = 'ai-job-portal-91f43.appspot.com'
        os.environ['FIREBASE_MESSAGING_SENDER_ID'] = '104001042301654403532'
        os.environ['FIREBASE_APP_ID'] = '1:104001042301654403532:web:ai-job-portal-web-app'
        os.environ['FIREBASE_DATABASE_URL'] = 'https://ai-job-portal-91f43-default-rtdb.firebaseio.com'
        print("✅ Environment variables set successfully!")

def check_dependencies():
    """Check if required dependencies are installed"""
    print("\n📦 Checking dependencies...")
    
    try:
        import flask
        import google.generativeai
        import firebase_admin
        import spacy
        import PyPDF2
        from docx import Document
        
        print("✅ All required dependencies are installed!")
        return True
        
    except ImportError as e:
        print(f"❌ Missing dependency: {e}")
        print("Please run: pip install -r requirements.txt")
        return False

def check_spacy_model():
    """Check if spaCy model is installed"""
    print("\n🧠 Checking spaCy model...")
    
    try:
        import spacy
        nlp = spacy.load("en_core_web_sm")
        print("✅ spaCy model is installed!")
        return True
    except OSError:
        print("❌ spaCy model not found")
        print("Installing spaCy model...")
        
        try:
            subprocess.run([sys.executable, '-m', 'spacy', 'download', 'en_core_web_sm'], 
                          check=True, capture_output=True)
            print("✅ spaCy model installed successfully!")
            return True
        except subprocess.CalledProcessError:
            print("❌ Failed to install spaCy model")
            print("Please run manually: python -m spacy download en_core_web_sm")
            return False

def run_app():
    """Run the Flask application"""
    print("\n🚀 Starting AI Job Portal...")
    print("=" * 60)
    print("🤖 AI Job Portal - Smart Career Solutions")
    print("=" * 60)
    print("📍 Application will be available at: http://localhost:5000")
    print("🔑 Firebase Project: ai-job-portal-91f43")
    print("🧠 AI Provider: Google Gemini API")
    print("=" * 60)
    print()
    
    try:
        # Import and run the Flask app
        from app import app
        app.run(debug=True, host='0.0.0.0', port=5000)
    except Exception as e:
        print(f"❌ Error starting application: {e}")
        print("Please check the error message above.")

def main():
    """Main function"""
    print("=" * 60)
    print("🤖 AI Job Portal - Environment Setup")
    print("=" * 60)
    
    # Set up environment
    setup_environment()
    
    # Check dependencies
    if not check_dependencies():
        return
    
    # Check spaCy model
    if not check_spacy_model():
        return
    
    # Run the application
    run_app()

if __name__ == "__main__":
    main() 