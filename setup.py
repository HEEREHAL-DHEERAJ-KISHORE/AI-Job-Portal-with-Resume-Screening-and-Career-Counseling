#!/usr/bin/env python3
"""
AI Job Portal Setup Script
This script helps you configure the project with your API keys and settings.
"""

import os
import sys
import subprocess
import json

def print_banner():
    """Print the project banner"""
    print("=" * 60)
    print("🤖 AI Job Portal - Setup Script")
    print("=" * 60)
    print()

def check_python_version():
    """Check if Python version is compatible"""
    if sys.version_info < (3, 8):
        print("❌ Error: Python 3.8 or higher is required")
        print(f"Current version: {sys.version}")
        sys.exit(1)
    print("✅ Python version check passed")

def create_env_file():
    """Create .env file with user input"""
    print("\n📝 Setting up environment variables...")
    
    env_content = """# AI Job Portal Environment Variables

# Flask Configuration
SECRET_KEY={secret_key}

# Google Gemini API
GEMINI_API_KEY={gemini_key}

# Firebase Configuration
FIREBASE_API_KEY={firebase_api_key}
FIREBASE_AUTH_DOMAIN={firebase_auth_domain}
FIREBASE_PROJECT_ID={firebase_project_id}
FIREBASE_STORAGE_BUCKET={firebase_storage_bucket}
FIREBASE_MESSAGING_SENDER_ID={firebase_sender_id}
FIREBASE_APP_ID={firebase_app_id}
"""
    
    print("Please provide the following information:")
    print("(Press Enter to use default values)")
    
    # Get user input
    secret_key = input("Flask Secret Key (default: dev-secret-key): ").strip() or "dev-secret-key"
    gemini_key = input("Gemini API Key: ").strip()
    firebase_api_key = input("Firebase API Key: ").strip()
    firebase_auth_domain = input("Firebase Auth Domain: ").strip()
    firebase_project_id = input("Firebase Project ID: ").strip()
    firebase_storage_bucket = input("Firebase Storage Bucket: ").strip()
    firebase_sender_id = input("Firebase Messaging Sender ID: ").strip()
    firebase_app_id = input("Firebase App ID: ").strip()
    
    # Create .env file
    env_content = env_content.format(
        secret_key=secret_key,
        gemini_key=gemini_key,
        firebase_api_key=firebase_api_key,
        firebase_auth_domain=firebase_auth_domain,
        firebase_project_id=firebase_project_id,
        firebase_storage_bucket=firebase_storage_bucket,
        firebase_sender_id=firebase_sender_id,
        firebase_app_id=firebase_app_id
    )
    
    with open('.env', 'w') as f:
        f.write(env_content)
    
    print("✅ .env file created successfully")

def update_firebase_config():
    """Update Firebase configuration in JavaScript file"""
    print("\n🔧 Updating Firebase configuration...")
    
    # Get Firebase config from user
    print("Please provide your Firebase configuration:")
    api_key = input("Firebase API Key: ").strip()
    auth_domain = input("Firebase Auth Domain: ").strip()
    project_id = input("Firebase Project ID: ").strip()
    storage_bucket = input("Firebase Storage Bucket: ").strip()
    messaging_sender_id = input("Firebase Messaging Sender ID: ").strip()
    app_id = input("Firebase App ID: ").strip()
    
    # Read the current firebase_config.js file
    config_file = 'static/js/firebase_config.js'
    
    try:
        with open(config_file, 'r') as f:
            content = f.read()
        
        # Update the configuration
        new_config = f"""// Firebase Configuration
// Replace with your Firebase project configuration

const firebaseConfig = {{
    apiKey: "{api_key}",
    authDomain: "{auth_domain}",
    projectId: "{project_id}",
    storageBucket: "{storage_bucket}",
    messagingSenderId: "{messaging_sender_id}",
    appId: "{app_id}"
}};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firebase Authentication
const auth = firebase.auth();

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
        
        with open(config_file, 'w') as f:
            f.write(new_config)
        
        print("✅ Firebase configuration updated successfully")
        
    except FileNotFoundError:
        print("❌ Error: firebase_config.js file not found")
    except Exception as e:
        print(f"❌ Error updating Firebase config: {e}")

def install_dependencies():
    """Install Python dependencies"""
    print("\n📦 Installing Python dependencies...")
    
    try:
        subprocess.run([sys.executable, '-m', 'pip', 'install', '-r', 'requirements.txt'], 
                      check=True, capture_output=True)
        print("✅ Dependencies installed successfully")
    except subprocess.CalledProcessError as e:
        print(f"❌ Error installing dependencies: {e}")
        return False
    
    return True

def install_spacy_model():
    """Install spaCy model"""
    print("\n🧠 Installing spaCy model...")
    
    try:
        subprocess.run([sys.executable, '-m', 'spacy', 'download', 'en_core_web_sm'], 
                      check=True, capture_output=True)
        print("✅ spaCy model installed successfully")
    except subprocess.CalledProcessError as e:
        print(f"❌ Error installing spaCy model: {e}")
        print("You can install it manually with: python -m spacy download en_core_web_sm")
        return False
    
    return True

def create_directories():
    """Create necessary directories"""
    print("\n📁 Creating necessary directories...")
    
    directories = [
        'uploads',
        'uploads/resumes',
        'uploads/temp'
    ]
    
    for directory in directories:
        os.makedirs(directory, exist_ok=True)
    
    print("✅ Directories created successfully")

def run_tests():
    """Run basic tests"""
    print("\n🧪 Running basic tests...")
    
    # Test if Flask app can be imported
    try:
        import app
        print("✅ Flask app import successful")
    except ImportError as e:
        print(f"❌ Error importing Flask app: {e}")
        return False
    
    # Test if required files exist
    required_files = [
        'app.py',
        'requirements.txt',
        'templates/index.html',
        'static/css/style.css',
        'static/js/firebase_config.js'
    ]
    
    for file in required_files:
        if os.path.exists(file):
            print(f"✅ {file} exists")
        else:
            print(f"❌ {file} not found")
            return False
    
    return True

def main():
    """Main setup function"""
    print_banner()
    
    # Check Python version
    check_python_version()
    
    # Create directories
    create_directories()
    
    # Install dependencies
    if not install_dependencies():
        print("❌ Setup failed at dependency installation")
        return
    
    # Install spaCy model
    if not install_spacy_model():
        print("⚠️  spaCy model installation failed, but setup can continue")
    
    # Create .env file
    create_env_file()
    
    # Update Firebase config
    update_firebase_config()
    
    # Run tests
    if run_tests():
        print("\n🎉 Setup completed successfully!")
        print("\n📋 Next steps:")
        print("1. Update your .env file with actual API keys")
        print("2. Set up your Firebase project and download service account key")
        print("3. Run the application: python app.py")
        print("4. Visit http://localhost:5000 in your browser")
    else:
        print("\n❌ Setup completed with errors. Please check the issues above.")

if __name__ == "__main__":
    main() 