# Firebase Web App Setup Guide

## 🔧 Complete Firebase Setup for AI Job Portal

### Step 1: Firebase Console Setup

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com/
   - Select your project: `ai-job-portal-91f43`

2. **Enable Authentication**
   - Go to **Authentication** → **Sign-in method**
   - Enable **Email/Password** authentication
   - Click **Save**

3. **Create Web App**
   - Go to **Project Settings** (gear icon)
   - Scroll down to **Your apps** section
   - Click **Add app** → **Web** (</>)
   - App nickname: `AI Job Portal Web`
   - Click **Register app**

4. **Get Web App Configuration**
   - Copy the configuration object
   - It should look like this:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyBhaIyWZVBaz-O2B89psAt3nHOV37j3laA",
     authDomain: "ai-job-portal-91f43.firebaseapp.com",
     projectId: "ai-job-portal-91f43",
     storageBucket: "ai-job-portal-91f43.appspot.com",
     messagingSenderId: "104001042301654403532",
     appId: "1:104001042301654403532:web:YOUR_ACTUAL_APP_ID"
   };
   ```

### Step 2: Update Firebase Configuration

1. **Update `static/js/firebase_config.js`**
   - Replace the current `appId` with the real one from Firebase Console
   - The current placeholder is: `"1:104001042301654403532:web:ai-job-portal-web"`
   - Replace with the actual app ID from step 1

### Step 3: Enable Firestore (Optional)

1. **Go to Firestore Database**
   - In Firebase Console, go to **Firestore Database**
   - Click **Create database**
   - Choose **Start in test mode**
   - Select a location (us-central1 recommended)
   - Click **Done**

### Step 4: Test the Setup

1. **Start the Flask app**
   ```bash
   python run_with_env.py
   ```

2. **Test Registration**
   - Visit: http://localhost:5000/register
   - Try creating a test account
   - Check browser console for any errors

3. **Debug Registration**
   - Visit: http://localhost:5000/debug_registration
   - This page will show detailed Firebase status and test registration

### Step 5: Troubleshooting

#### Common Issues:

1. **"Firebase Authentication is not enabled"**
   - Solution: Enable Email/Password in Firebase Console → Authentication → Sign-in method

2. **"Invalid Firebase configuration"**
   - Solution: Update the `appId` in `firebase_config.js` with the real value from Firebase Console

3. **"Network error"**
   - Solution: Check internet connection and Firebase project status

4. **"Operation not allowed"**
   - Solution: Ensure Email/Password authentication is enabled in Firebase Console

### Step 6: Verify Configuration

Run the diagnostic script:
```bash
python diagnose_firebase.py
```

This will check:
- ✅ Firebase configuration file
- ✅ Service account file
- ✅ Environment variables
- ✅ Required fields

### Current Configuration Status:

- **Project ID**: `ai-job-portal-91f43` ✅
- **API Key**: `AIzaSyBhaIyWZVBaz-O2B89psAt3nHOV37j3laA` ✅
- **Auth Domain**: `ai-job-portal-91f43.firebaseapp.com` ✅
- **Service Account**: Valid ✅
- **Environment Variables**: Set ✅

**⚠️ Action Required**: Update the `appId` in `firebase_config.js` with the real web app ID from Firebase Console.

### Quick Fix:

1. Go to Firebase Console → Project Settings → Your apps
2. Copy the `appId` from the web app configuration
3. Update `static/js/firebase_config.js` line 8
4. Restart the Flask app
5. Test registration

### Test Commands:

```bash
# Start the app
python run_with_env.py

# Test registration page
curl http://localhost:5000/register

# Test debug page
curl http://localhost:5000/debug_registration
```

### Success Indicators:

- ✅ Registration form loads without errors
- ✅ Firebase SDK loads successfully
- ✅ User creation works
- ✅ Redirect to login page works
- ✅ Login with new account works

---

**Note**: The current configuration uses a placeholder app ID. You need to replace it with the real web app ID from Firebase Console for full functionality. 