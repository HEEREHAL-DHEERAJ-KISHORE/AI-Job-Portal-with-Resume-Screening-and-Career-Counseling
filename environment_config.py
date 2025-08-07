#!/usr/bin/env python3
"""
Environment Configuration for AI Job Portal
This script sets up all environment variables and configurations.
"""

import os
import json
from datetime import datetime

def setup_environment():
    """Set up all environment variables"""
    
    # Flask Configuration
    os.environ['FLASK_APP'] = 'app.py'
    os.environ['FLASK_ENV'] = 'development'
    os.environ['FLASK_DEBUG'] = 'True'
    os.environ['SECRET_KEY'] = 'your-super-secret-key-change-this-in-production'
    os.environ['PORT'] = '5000'
    os.environ['HOST'] = '0.0.0.0'
    
    # Firebase Configuration
    os.environ['FIREBASE_PROJECT_ID'] = 'ai-job-portal-91f43'
    os.environ['FIREBASE_API_KEY'] = 'AIzaSyBhaIyWZVBaz-O2B89psAt3nHOV37j3laA'
    os.environ['FIREBASE_AUTH_DOMAIN'] = 'ai-job-portal-91f43.firebaseapp.com'
    os.environ['FIREBASE_STORAGE_BUCKET'] = 'ai-job-portal-91f43.appspot.com'
    os.environ['FIREBASE_MESSAGING_SENDER_ID'] = '104001042301654403532'
    os.environ['FIREBASE_APP_ID'] = '1:104001042301654403532:web:ai-job-portal-web-app'
    os.environ['FIREBASE_DATABASE_URL'] = 'https://ai-job-portal-91f43-default-rtdb.firebaseio.com'
    os.environ['FIREBASE_SERVICE_ACCOUNT_PATH'] = 'firebase-service-account.json'
    
    # Google Gemini API Configuration
    os.environ['GEMINI_API_KEY'] = 'AIzaSyBhaIyWZVBaz-O2B89psAt3nHOV37j3laA'
    os.environ['GEMINI_MODEL'] = 'gemini-1.5-pro'
    os.environ['GEMINI_MAX_TOKENS'] = '2048'
    os.environ['GEMINI_TEMPERATURE'] = '0.7'
    
    # Database Configuration
    os.environ['DATABASE_URL'] = 'sqlite:///ai_job_portal.db'
    os.environ['DATABASE_TYPE'] = 'sqlite'
    
    # Security Configuration
    os.environ['BCRYPT_LOG_ROUNDS'] = '12'
    os.environ['JWT_SECRET_KEY'] = 'your-jwt-secret-key-change-this-in-production'
    os.environ['JWT_ACCESS_TOKEN_EXPIRES'] = '3600'
    os.environ['JWT_REFRESH_TOKEN_EXPIRES'] = '86400'
    
    # File Upload Configuration
    os.environ['UPLOAD_FOLDER'] = 'uploads'
    os.environ['MAX_CONTENT_LENGTH'] = '16777216'
    os.environ['ALLOWED_EXTENSIONS'] = 'pdf,doc,docx,txt'
    
    # AI/ML Configuration
    os.environ['SPACY_MODEL'] = 'en_core_web_sm'
    os.environ['NLTK_DATA_PATH'] = 'nltk_data'
    os.environ['SKLEARN_MODEL_PATH'] = 'ml_models'
    
    # Logging Configuration
    os.environ['LOG_LEVEL'] = 'INFO'
    os.environ['LOG_FILE'] = 'logs/app.log'
    os.environ['LOG_FORMAT'] = '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
    
    # Development Configuration
    os.environ['DEBUG'] = 'True'
    os.environ['TESTING'] = 'False'
    os.environ['DEVELOPMENT'] = 'True'
    
    print("✅ Environment variables set successfully!")

def create_firebase_config():
    """Create Firebase configuration for client-side"""
    
    firebase_config = {
        "apiKey": os.environ.get('FIREBASE_API_KEY'),
        "authDomain": os.environ.get('FIREBASE_AUTH_DOMAIN'),
        "projectId": os.environ.get('FIREBASE_PROJECT_ID'),
        "storageBucket": os.environ.get('FIREBASE_STORAGE_BUCKET'),
        "messagingSenderId": os.environ.get('FIREBASE_MESSAGING_SENDER_ID'),
        "appId": os.environ.get('FIREBASE_APP_ID'),
        "databaseURL": os.environ.get('FIREBASE_DATABASE_URL')
    }
    
    # Update firebase_config.js
    config_content = f"""// Firebase Configuration
// AI Job Portal Firebase Configuration

const firebaseConfig = {{
    apiKey: "{firebase_config['apiKey']}",
    authDomain: "{firebase_config['authDomain']}",
    projectId: "{firebase_config['projectId']}",
    storageBucket: "{firebase_config['storageBucket']}",
    messagingSenderId: "{firebase_config['messagingSenderId']}",
    appId: "{firebase_config['appId']}",
    databaseURL: "{firebase_config['databaseURL']}"
}};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firebase Authentication
const auth = firebase.auth();

// Initialize Firebase Realtime Database
const database = firebase.database();

// Initialize Firestore (if using)
// const db = firebase.firestore();

// Auth state observer
auth.onAuthStateChanged(function(user) {{
    if (user) {{
        // User is signed in
        console.log('User is signed in:', user.email);
        updateUIForUser(user);
    }} else {{
        // User is signed out
        console.log('User is signed out');
        updateUIForGuest();
    }}
}});

// Update UI for authenticated user
function updateUIForUser(user) {{
    const userNameElements = document.querySelectorAll('#userName, #userDisplayName');
    const companyNameElements = document.querySelectorAll('#companyName');
    
    userNameElements.forEach(element => {{
        if (element) {{
            element.textContent = user.displayName || user.email.split('@')[0];
        }}
    }});
    
    companyNameElements.forEach(element => {{
        if (element) {{
            element.textContent = user.displayName || 'Company';
        }}
    }});
    
    // Show user-specific elements
    const userElements = document.querySelectorAll('.user-only');
    userElements.forEach(element => {{
        element.style.display = 'block';
    }});
    
    // Hide guest-only elements
    const guestElements = document.querySelectorAll('.guest-only');
    guestElements.forEach(element => {{
        element.style.display = 'none';
    }});
}}

// Update UI for guest user
function updateUIForGuest() {{
    const userNameElements = document.querySelectorAll('#userName, #userDisplayName');
    const companyNameElements = document.querySelectorAll('#companyName');
    
    userNameElements.forEach(element => {{
        if (element) {{
            element.textContent = 'Guest';
        }}
    }});
    
    companyNameElements.forEach(element => {{
        if (element) {{
            element.textContent = 'Company';
        }}
    }});
    
    // Hide user-specific elements
    const userElements = document.querySelectorAll('.user-only');
    userElements.forEach(element => {{
        element.style.display = 'none';
    }});
    
    // Show guest-only elements
    const guestElements = document.querySelectorAll('.guest-only');
    guestElements.forEach(element => {{
        element.style.display = 'block';
    }});
}}

// Sign out function
function signOut() {{
    auth.signOut().then(() => {{
        console.log('User signed out successfully');
        window.location.href = '/';
    }}).catch((error) => {{
        console.error('Error signing out:', error);
    }});
}}

// Get current user
function getCurrentUser() {{
    return auth.currentUser;
}}

// Check if user is authenticated
function isAuthenticated() {{
    return auth.currentUser !== null;
}}

// Require authentication for protected pages
function requireAuth() {{
    if (!isAuthenticated()) {{
        window.location.href = '/login';
        return false;
    }}
    return true;
}}

// Export functions for use in other scripts
window.firebaseAuth = {{
    signOut,
    getCurrentUser,
    isAuthenticated,
    requireAuth
}};
"""
    
    with open('static/js/firebase_config.js', 'w') as f:
        f.write(config_content)
    
    print("✅ Firebase configuration updated!")

def create_gemini_config():
    """Create Gemini API configuration"""
    
    gemini_config = {
        "api_key": os.environ.get('GEMINI_API_KEY'),
        "model": os.environ.get('GEMINI_MODEL'),
        "max_tokens": int(os.environ.get('GEMINI_MAX_TOKENS')),
        "temperature": float(os.environ.get('GEMINI_TEMPERATURE'))
    }
    
    with open('gemini_config.json', 'w') as f:
        json.dump(gemini_config, f, indent=2)
    
    print("✅ Gemini API configuration created!")

def create_flask_config():
    """Create Flask configuration"""
    
    flask_config = {
        "SECRET_KEY": os.environ.get('SECRET_KEY'),
        "DEBUG": os.environ.get('DEBUG') == 'True',
        "TESTING": os.environ.get('TESTING') == 'True',
        "PORT": int(os.environ.get('PORT')),
        "HOST": os.environ.get('HOST'),
        "UPLOAD_FOLDER": os.environ.get('UPLOAD_FOLDER'),
        "MAX_CONTENT_LENGTH": int(os.environ.get('MAX_CONTENT_LENGTH')),
        "ALLOWED_EXTENSIONS": os.environ.get('ALLOWED_EXTENSIONS').split(',')
    }
    
    with open('flask_config.json', 'w') as f:
        json.dump(flask_config, f, indent=2)
    
    print("✅ Flask configuration created!")

def create_directories():
    """Create necessary directories"""
    
    directories = [
        'uploads',
        'logs',
        'ml_models',
        'nltk_data',
        'static/uploads'
    ]
    
    for directory in directories:
        os.makedirs(directory, exist_ok=True)
    
    print("✅ Directories created!")

def main():
    """Main configuration function"""
    print("=" * 60)
    print("🔧 AI Job Portal Environment Configuration")
    print("=" * 60)
    print(f"Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print()
    
    # Set up environment variables
    setup_environment()
    
    # Create configurations
    create_firebase_config()
    create_gemini_config()
    create_flask_config()
    
    # Create directories
    create_directories()
    
    print("\n" + "=" * 60)
    print("✅ Environment configuration completed!")
    print("\n📋 Configuration Summary:")
    print(f"   • Firebase Project: {os.environ.get('FIREBASE_PROJECT_ID')}")
    print(f"   • Firebase Database URL: {os.environ.get('FIREBASE_DATABASE_URL')}")
    print(f"   • Gemini Model: {os.environ.get('GEMINI_MODEL')}")
    print(f"   • Flask Port: {os.environ.get('PORT')}")
    print(f"   • Debug Mode: {os.environ.get('DEBUG')}")
    
    print("\n🚀 Next steps:")
    print("   1. Run: python run_with_env.py")
    print("   2. Visit: http://localhost:5000")
    print("   3. Test registration: http://localhost:5000/register")
    
    print("\n📁 Files created:")
    print("   • static/js/firebase_config.js (updated)")
    print("   • gemini_config.json")
    print("   • flask_config.json")
    print("   • Directories: uploads/, logs/, ml_models/, nltk_data/")

if __name__ == "__main__":
    main() 