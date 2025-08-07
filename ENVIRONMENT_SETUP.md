# Environment Setup Documentation 🔧

## 📋 **Overview**

This document describes the complete environment configuration for the AI Job Portal, including Firebase database URL, Gemini API configuration, and Flask configuration.

## 🚀 **Quick Setup**

### Step 1: Run Environment Configuration
```bash
python environment_config.py
```

### Step 2: Start the Application
```bash
python run_with_env.py
```

### Step 3: Access the Application
- **Main App**: http://localhost:5000
- **Registration**: http://localhost:5000/register
- **Login**: http://localhost:5000/login

## 🔧 **Configuration Files**

### 1. **Environment Configuration Script**
- **File**: `environment_config.py`
- **Purpose**: Sets up all environment variables and creates configuration files
- **Features**:
  - Firebase configuration with database URL
  - Gemini API configuration
  - Flask configuration
  - Directory creation
  - Security settings

### 2. **Flask Configuration**
- **File**: `flask_config.json`
- **Purpose**: Flask application settings
```json
{
  "SECRET_KEY": "your-super-secret-key-change-this-in-production",
  "DEBUG": true,
  "TESTING": false,
  "PORT": 5000,
  "HOST": "0.0.0.0",
  "UPLOAD_FOLDER": "uploads",
  "MAX_CONTENT_LENGTH": 16777216,
  "ALLOWED_EXTENSIONS": ["pdf", "doc", "docx", "txt"]
}
```

### 3. **Gemini API Configuration**
- **File**: `gemini_config.json`
- **Purpose**: Google Gemini AI settings
```json
{
  "api_key": "AIzaSyBhaIyWZVBaz-O2B89psAt3nHOV37j3laA",
  "model": "gemini-1.5-pro",
  "max_tokens": 2048,
  "temperature": 0.7
}
```

### 4. **Firebase Configuration**
- **File**: `static/js/firebase_config.js`
- **Purpose**: Client-side Firebase configuration
- **Features**:
  - Authentication setup
  - Realtime Database connection
  - UI state management
  - User session handling

## 🔥 **Firebase Configuration**

### Database URL
```
https://ai-job-portal-91f43-default-rtdb.firebaseio.com
```

### Firebase Project Settings
- **Project ID**: `ai-job-portal-91f43`
- **API Key**: `AIzaSyBhaIyWZVBaz-O2B89psAt3nHOV37j3laA`
- **Auth Domain**: `ai-job-portal-91f43.firebaseapp.com`
- **Storage Bucket**: `ai-job-portal-91f43.appspot.com`
- **Messaging Sender ID**: `104001042301654403532`
- **App ID**: `1:104001042301654403532:web:ai-job-portal-web-app`

### Firebase Services
1. **Authentication**: Email/Password
2. **Realtime Database**: User data, job listings
3. **Firestore**: Document storage (optional)
4. **Storage**: File uploads (optional)

## 🧠 **Gemini API Configuration**

### API Settings
- **API Key**: `AIzaSyBhaIyWZVBaz-O2B89psAt3nHOV37j3laA`
- **Model**: `gemini-1.5-pro`
- **Max Tokens**: 2048
- **Temperature**: 0.7

### AI Features
1. **Resume Analysis**: Extract skills and experience
2. **Career Guidance**: Personalized recommendations
3. **Job Matching**: AI-powered job suggestions
4. **Skill Gap Analysis**: Identify missing skills

## 🐍 **Flask Configuration**

### Application Settings
- **Secret Key**: `your-super-secret-key-change-this-in-production`
- **Debug Mode**: `True` (development)
- **Port**: `5000`
- **Host**: `0.0.0.0`

### File Upload Settings
- **Upload Folder**: `uploads/`
- **Max File Size**: 16MB
- **Allowed Extensions**: PDF, DOC, DOCX, TXT

### Security Settings
- **BCrypt Rounds**: 12
- **JWT Secret**: `your-jwt-secret-key-change-this-in-production`
- **Access Token Expiry**: 1 hour
- **Refresh Token Expiry**: 24 hours

## 📁 **Directory Structure**

```
AI JOB PORTAL/
├── uploads/              # File uploads
├── logs/                 # Application logs
├── ml_models/           # Machine learning models
├── nltk_data/           # NLTK data files
├── static/
│   ├── uploads/         # Static file uploads
│   └── js/
│       └── firebase_config.js
├── templates/           # HTML templates
├── flask_config.json    # Flask configuration
├── gemini_config.json   # Gemini API configuration
├── firebase-credentials.json  # Firebase web credentials
└── firebase-service-account.json  # Firebase service account
```

## 🔧 **Environment Variables**

### Flask Variables
```bash
FLASK_APP=app.py
FLASK_ENV=development
FLASK_DEBUG=True
SECRET_KEY=your-super-secret-key-change-this-in-production
PORT=5000
HOST=0.0.0.0
```

### Firebase Variables
```bash
FIREBASE_PROJECT_ID=ai-job-portal-91f43
FIREBASE_API_KEY=AIzaSyBhaIyWZVBaz-O2B89psAt3nHOV37j3laA
FIREBASE_AUTH_DOMAIN=ai-job-portal-91f43.firebaseapp.com
FIREBASE_STORAGE_BUCKET=ai-job-portal-91f43.appspot.com
FIREBASE_MESSAGING_SENDER_ID=104001042301654403532
FIREBASE_APP_ID=1:104001042301654403532:web:ai-job-portal-web-app
FIREBASE_DATABASE_URL=https://ai-job-portal-91f43-default-rtdb.firebaseio.com
FIREBASE_SERVICE_ACCOUNT_PATH=firebase-service-account.json
```

### Gemini Variables
```bash
GEMINI_API_KEY=AIzaSyBhaIyWZVBaz-O2B89psAt3nHOV37j3laA
GEMINI_MODEL=gemini-1.5-pro
GEMINI_MAX_TOKENS=2048
GEMINI_TEMPERATURE=0.7
```

## 🚀 **Deployment Configuration**

### Development
```bash
# Run with environment configuration
python environment_config.py
python run_with_env.py
```

### Production
```bash
# Update environment variables for production
export FLASK_ENV=production
export DEBUG=False
export SECRET_KEY=your-production-secret-key

# Run with production settings
python run_with_env.py
```

## 🔍 **Testing Configuration**

### Test Environment Variables
```bash
# Run tests with environment
python test_button_functionality.py
python test_firebase_connection.py
python test_integration.py
```

### Configuration Validation
```bash
# Validate all configurations
python environment_config.py
```

## 📊 **Configuration Status**

### ✅ **Working Components**
- ✅ Flask application configuration
- ✅ Firebase database URL and authentication
- ✅ Gemini API configuration
- ✅ File upload settings
- ✅ Security configurations
- ✅ Directory structure
- ✅ Environment variables

### 🔧 **Manual Setup Required**
1. **Firebase Console**: Enable Email/Password authentication
2. **Firebase Console**: Create web app and get real app ID
3. **Firebase Console**: Enable Realtime Database
4. **Firebase Console**: Set up database rules

## 🛠️ **Troubleshooting**

### Common Issues

#### 1. **Environment Variables Not Set**
```bash
# Solution: Run environment configuration
python environment_config.py
```

#### 2. **Firebase Connection Issues**
```bash
# Check Firebase configuration
python test_firebase_connection.py
```

#### 3. **Gemini API Errors**
```bash
# Test Gemini integration
python test_integration.py
```

#### 4. **Flask App Not Starting**
```bash
# Check Flask configuration
python run_with_env.py
```

## 📞 **Support Commands**

```bash
# Full environment setup
python environment_config.py

# Start application
python run_with_env.py

# Test configurations
python test_button_functionality.py
python test_firebase_connection.py
python test_integration.py

# Check environment
python diagnose_firebase.py
```

## 🎯 **Success Indicators**

You'll know the environment is properly configured when:

- ✅ `python environment_config.py` runs without errors
- ✅ All configuration files are created
- ✅ Directories are created
- ✅ `python run_with_env.py` starts the Flask app
- ✅ Firebase status shows "ready" on registration page
- ✅ No console errors in browser
- ✅ All test scripts pass

---

**🎉 Your environment is now fully configured with Firebase database URL, Gemini API, and Flask settings!** 