# 🚀 Quick Setup Guide

Follow these steps to get your Amharic Learning Portal running in 15 minutes!

## ✅ Step 1: Install Node.js (If Not Already Installed)

1. Download from https://nodejs.org/
2. Choose the LTS (Long Term Support) version
3. Install with default options
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

## ✅ Step 2: Install Project Dependencies

```bash
cd amharic-learning-portal
npm install
```

Wait for all packages to download (2-3 minutes).

## ✅ Step 3: Get Your Firebase Credentials

### 3.1: Go to Firebase Console
- Open https://console.firebase.google.com
- Sign in with your Google account

### 3.2: Select Your Project
- Click on your existing Firebase project
- OR click "Add project" to create a new one

### 3.3: Add a Web App
1. In project overview, click the **Web icon** `</>`
2. Give it a nickname: "Amharic Portal Web"
3. ✅ Check "Also set up Firebase Hosting" (optional)
4. Click **Register app**

### 3.4: Copy Your Configuration
You'll see something like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456",
  measurementId: "G-XXXXXXXXXX"
};
```

**Keep this window open!** You'll need these values.

## ✅ Step 4: Add Credentials to Your Project

1. Open the `.env.local` file in your project folder
2. Replace the placeholders with your actual values:

```env
VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

3. Save the file

**⚠️ IMPORTANT:** 
- Don't add quotes around the values
- Don't add spaces before or after the `=`
- Keep this file private (it's already in .gitignore)

## ✅ Step 5: Enable Email Authentication

1. In Firebase Console, click **Authentication** in left sidebar
2. Click **Get started** (if first time)
3. Click **Sign-in method** tab
4. Click **Email/Password**
5. Toggle **Enable**
6. Click **Save**

## ✅ Step 6: Create Firestore Database

1. In Firebase Console, click **Firestore Database** in left sidebar
2. Click **Create database**
3. Choose **Production mode**
4. Select region closest to your users (e.g., `us-central`)
5. Click **Enable**

## ✅ Step 7: Set Firestore Security Rules

1. Click **Rules** tab in Firestore
2. Replace everything with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow update: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth != null;
    }
  }
}
```

3. Click **Publish**

## ✅ Step 8: Run Your Portal!

```bash
npm run dev
```

Your portal will open at: **http://localhost:3000**

## 🎉 Test It Out!

### Test 1: Sign Up
1. Click "Start Learning Free"
2. Fill in your details
3. Click "Sign up"
4. You should see the dashboard!

### Test 2: Check Firebase
1. Go to Firebase Console → Authentication
2. You should see your new user!

### Test 3: Launch an App
1. Click "Launch App" on Alphabet Tutorial
2. You should see the placeholder page

## 🔍 Troubleshooting

### "Failed to create account: Firebase: Error (auth/invalid-api-key)"
❌ **Problem:** Wrong Firebase API key  
✅ **Solution:** Double-check your `.env.local` file has the correct `VITE_FIREBASE_API_KEY`

### "Failed to create account: Firebase: Error (auth/operation-not-allowed)"
❌ **Problem:** Email/Password not enabled  
✅ **Solution:** Go to Firebase Console → Authentication → Sign-in method → Enable Email/Password

### Page is blank or white screen
❌ **Problem:** JavaScript error  
✅ **Solution:** 
1. Open browser console (F12)
2. Look for error messages
3. Most common: Check all environment variables are set

### "Module not found" errors
❌ **Problem:** Dependencies not installed  
✅ **Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Changes to .env.local not working
❌ **Problem:** Vite caches environment variables  
✅ **Solution:**
1. Stop the dev server (Ctrl+C)
2. Restart it: `npm run dev`

## 📝 Quick Reference

### Common Commands

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

### Important Files

| File | Purpose |
|------|---------|
| `.env.local` | Your Firebase credentials (NEVER commit!) |
| `src/App.jsx` | Main routing and app structure |
| `src/services/firebase.js` | Firebase configuration |
| `src/contexts/AuthContext.jsx` | Authentication logic |
| `src/pages/Dashboard.jsx` | User dashboard after login |

## 🎯 Next Steps

Now that it's running:

1. **Integrate your existing apps:**
   - Open `src/pages/apps/AlphabetTutorial.jsx`
   - Replace placeholder with your alphabet app code
   - Do the same for `LetterTracing.jsx`

2. **Customize the design:**
   - Edit CSS files in `src/pages/`
   - Change colors, fonts, layout

3. **Add Stripe (when ready):**
   - Follow the Stripe integration guide
   - Add subscription plans

## 🆘 Still Stuck?

1. Check all environment variables are correct
2. Make sure Firebase Authentication is enabled
3. Verify Firestore database is created
4. Check browser console for errors
5. Try deleting `node_modules` and reinstalling

---

**You're all set!** 🎉 Happy coding!
