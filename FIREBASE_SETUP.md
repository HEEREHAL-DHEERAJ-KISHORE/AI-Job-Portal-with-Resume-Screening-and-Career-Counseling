# Firebase Setup Guide for AI Job Portal

## 🔥 Firebase Project Configuration

Your Firebase project `ai-job-portal-91f43` needs some additional configuration to work properly with the AI Job Portal.

### 1. Enable Firestore Database

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `ai-job-portal-91f43`
3. In the left sidebar, click on **"Firestore Database"**
4. Click **"Create database"**
5. Choose **"Start in test mode"** (for development)
6. Select a location (choose the closest to your users)
7. Click **"Done"**

### 2. Enable Authentication

1. In the Firebase Console, click on **"Authentication"** in the left sidebar
2. Click on **"Get started"**
3. Go to the **"Sign-in method"** tab
4. Enable **"Email/Password"** authentication:
   - Click on **"Email/Password"**
   - Toggle the **"Enable"** switch
   - Click **"Save"**

### 3. Configure Security Rules (Optional)

For production, you should configure proper security rules. For now, the test mode will work for development.

### 4. Get Web App Configuration

1. In the Firebase Console, click on the gear icon (⚙️) next to "Project Overview"
2. Select **"Project settings"**
3. Scroll down to **"Your apps"** section
4. If you don't have a web app, click **"Add app"** and choose **"Web"**
5. Register your app with a nickname (e.g., "AI Job Portal Web")
6. Copy the configuration object

### 5. Update Firebase Config

Update the `static/js/firebase_config.js` file with your actual app configuration:

```javascript
const firebaseConfig = {
    apiKey: "AIzaSyBhaIyWZVBaz-O2B89psAt3nHOV37j3laA",
    authDomain: "ai-job-portal-91f43.firebaseapp.com",
    projectId: "ai-job-portal-91f43",
    storageBucket: "ai-job-portal-91f43.appspot.com",
    messagingSenderId: "104001042301654403532",
    appId: "YOUR_ACTUAL_APP_ID" // Replace with your actual app ID
};
```

## 🚀 Running the Application

After completing the Firebase setup:

1. **Test the integration:**
   ```bash
   python test_integration.py
   ```

2. **Run the application:**
   ```bash
   python run_with_env.py
   ```

3. **Or run directly:**
   ```bash
   python app.py
   ```

## 🔧 Troubleshooting

### Firestore API Error
If you see this error:
```
Cloud Firestore API has not been used in project ai-job-portal-91f43 before or it is disabled
```

**Solution:** Follow step 1 above to enable Firestore Database.

### Authentication Error
If authentication doesn't work:
1. Make sure Email/Password authentication is enabled (step 2)
2. Check that your Firebase config in `static/js/firebase_config.js` is correct

### Gemini API Error
If you see a model not found error:
1. The API key should work with the updated model name `gemini-1.5-pro`
2. Make sure you have internet connection
3. Check if the API key has proper permissions

## 📋 Quick Setup Checklist

- [ ] Enable Firestore Database
- [ ] Enable Email/Password Authentication
- [ ] Update Firebase config with correct app ID
- [ ] Test integration with `python test_integration.py`
- [ ] Run application with `python run_with_env.py`

## 🎯 Next Steps

Once everything is working:

1. **Test the application** by visiting `http://localhost:5000`
2. **Create test accounts** for both job seekers and employers
3. **Test AI features** like resume analysis and career counseling
4. **Deploy to production** when ready

## 📞 Support

If you encounter any issues:

1. Check the Firebase Console for any error messages
2. Verify all services are enabled
3. Test with the integration script
4. Check the browser console for JavaScript errors

---

**Note:** This setup guide assumes you have the Firebase service account file (`firebase-service-account.json`) in your project root directory. 