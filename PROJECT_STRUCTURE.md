# 📁 Project Structure Overview

## Complete File Tree

```
amharic-learning-portal/
│
├── 📄 .env.local                    # Firebase credentials (YOU NEED TO EDIT THIS!)
├── 📄 .gitignore                    # Files to ignore in git
├── 📄 index.html                    # HTML entry point
├── 📄 package.json                  # Project dependencies
├── 📄 vite.config.js                # Vite configuration
├── 📄 README.md                     # Full documentation
├── 📄 SETUP_GUIDE.md                # Quick setup instructions
│
└── src/
    │
    ├── 📄 main.jsx                  # React entry point
    ├── 📄 App.jsx                   # Main app with routing
    ├── 📄 index.css                 # Global styles
    │
    ├── components/                  # Reusable components
    │   └── 📄 ProtectedRoute.jsx    # Route guard for auth
    │
    ├── contexts/                    # React Context providers
    │   └── 📄 AuthContext.jsx       # Authentication state management
    │
    ├── services/                    # External service integrations
    │   └── 📄 firebase.js           # Firebase configuration
    │
    ├── pages/                       # Page components
    │   ├── 📄 Landing.jsx           # Landing page (public)
    │   ├── 📄 Landing.css           # Landing page styles
    │   ├── 📄 Login.jsx             # Login page (public)
    │   ├── 📄 Signup.jsx            # Signup page (public)
    │   ├── 📄 Auth.css              # Shared auth pages styles
    │   ├── 📄 Dashboard.jsx         # User dashboard (protected)
    │   ├── 📄 Dashboard.css         # Dashboard styles
    │   │
    │   └── apps/                    # Learning applications
    │       ├── 📄 AlphabetTutorial.jsx    # Alphabet learning app
    │       ├── 📄 LetterTracing.jsx       # Letter tracing app
    │       └── 📄 Apps.css                # Shared app styles
    │
    └── assets/                      # Static assets (images, fonts, etc.)
```

## 🎯 Key Files to Understand

### 1. Configuration Files

**`.env.local`** - Your Firebase credentials
```
CRITICAL: This file contains your Firebase credentials.
You MUST edit this file with your actual Firebase project values.
Never commit this file to git (it's already in .gitignore).
```

**`vite.config.js`** - Vite bundler configuration
```
Sets up React plugin and dev server settings.
Usually don't need to modify this.
```

**`package.json`** - Project dependencies and scripts
```
Lists all npm packages the project uses.
Contains scripts: dev, build, preview
```

### 2. Entry Points

**`index.html`** - HTML entry point
```
The single HTML file that loads the React app.
Contains the <div id="root"> where React renders.
```

**`src/main.jsx`** - JavaScript entry point
```
Imports React and renders the App component.
This is where the React app starts.
```

**`src/App.jsx`** - Main application component
```
Contains all route definitions.
Wraps everything in AuthProvider for authentication.
This is the heart of your application routing.
```

### 3. Authentication System

**`src/contexts/AuthContext.jsx`**
```
Purpose: Manages user authentication state across the app
Functions:
  - signup(email, password, displayName)
  - login(email, password)
  - logout()
  - Listens to Firebase auth state changes
  - Fetches user data from Firestore
```

**`src/services/firebase.js`**
```
Purpose: Initialize Firebase services
Exports:
  - auth (Firebase Authentication)
  - db (Firestore Database)
  - analytics (Firebase Analytics)
```

**`src/components/ProtectedRoute.jsx`**
```
Purpose: Protects routes that require authentication
Usage: Wraps around any route that needs login
Redirects to /login if user is not authenticated
```

### 4. Pages

**Public Pages (No Login Required):**

`src/pages/Landing.jsx` - Marketing homepage
```
Shows: Hero section, features, call-to-action
Links to: /signup and /login
```

`src/pages/Login.jsx` - User login
```
Form: Email + Password
On success: Redirects to /dashboard
Uses: AuthContext.login()
```

`src/pages/Signup.jsx` - New user registration
```
Form: Name + Email + Password
On success: Creates user in Firebase + Firestore
Redirects to: /dashboard
```

**Protected Pages (Login Required):**

`src/pages/Dashboard.jsx` - User portal
```
Shows: Available learning apps as cards
Features: User greeting, logout button
Links to: Individual app pages
```

`src/pages/apps/AlphabetTutorial.jsx` - Alphabet learning app
```
Current: Placeholder with instructions
TODO: Replace with your actual alphabet tutorial code
```

`src/pages/apps/LetterTracing.jsx` - Letter tracing app
```
Current: Placeholder with instructions
TODO: Replace with your actual letter tracing code
```

## 🔄 How the App Flows

### 1. Initial Load
```
index.html
  → loads main.jsx
    → renders App.jsx
      → wraps in AuthProvider (checks if user is logged in)
        → shows appropriate route based on URL
```

### 2. User Journey - New User
```
1. Visit / (Landing page)
2. Click "Start Learning Free"
3. Redirected to /signup
4. Fill form and submit
5. AuthContext.signup() creates:
   - Firebase auth user
   - Firestore user document
6. Automatically logged in
7. Redirected to /dashboard
8. Can now access learning apps
```

### 3. User Journey - Returning User
```
1. Visit / (Landing page)
2. Click "Sign In"
3. Redirected to /login
4. Enter credentials
5. AuthContext.login() authenticates
6. Redirected to /dashboard
7. Can access learning apps
```

### 4. Protected Route Access
```
User tries to visit /apps/alphabet-tutorial
  → ProtectedRoute checks if user is logged in
    → IF logged in: Show the app
    → IF NOT logged in: Redirect to /login
```

## 🎨 Styling Architecture

### Global Styles
`src/index.css` - Base styles, CSS reset, utility classes

### Page-Specific Styles
- `Landing.css` - Landing page only
- `Auth.css` - Shared by Login and Signup
- `Dashboard.css` - Dashboard only
- `Apps.css` - Shared by all learning apps

### Style Organization
```
Each page imports its own CSS file.
This keeps styles modular and organized.
Example: Landing.jsx imports './Landing.css'
```

## 🔐 Security Notes

### Environment Variables
```
All Firebase credentials are in .env.local
These are loaded at BUILD TIME (not runtime)
Must start with VITE_ to be accessible in code
Never commit .env.local to git
```

### Firestore Security Rules
```
Located in: Firebase Console (not in code)
Current rules: Users can only read/write their own data
Update rules in Firebase Console → Firestore → Rules tab
```

### Protected Routes
```
ProtectedRoute component checks authentication
Prevents access to app pages without login
Redirects unauthorized users to /login
```

## 📦 Dependencies Explained

### Core Dependencies
- `react` - The React library
- `react-dom` - React rendering for web
- `react-router-dom` - Client-side routing
- `firebase` - Firebase SDK for auth and database

### Dev Dependencies
- `vite` - Fast build tool and dev server
- `@vitejs/plugin-react` - React support for Vite
- `@types/react` - TypeScript types for React

## 🚀 Build Process

### Development Mode (`npm run dev`)
```
1. Vite starts dev server
2. Watches for file changes
3. Hot reloads when you save files
4. Runs on http://localhost:3000
```

### Production Build (`npm run build`)
```
1. Vite bundles all files
2. Optimizes and minifies code
3. Outputs to /dist folder
4. Ready for deployment
```

## 📝 What You Need to Edit

### Must Edit:
1. ✅ `.env.local` - Add your Firebase credentials

### Should Edit (to integrate your apps):
2. ✅ `src/pages/apps/AlphabetTutorial.jsx` - Add your alphabet app
3. ✅ `src/pages/apps/LetterTracing.jsx` - Add your tracing app

### Optional to Edit:
4. ⚙️ `src/pages/Landing.jsx` - Customize marketing copy
5. ⚙️ `src/pages/Dashboard.jsx` - Customize dashboard layout
6. ⚙️ CSS files - Change colors, fonts, styles

### Don't Edit (unless you know what you're doing):
- `src/main.jsx`
- `vite.config.js`
- `src/services/firebase.js`
- `src/contexts/AuthContext.jsx`
- `src/components/ProtectedRoute.jsx`

## 🎯 Next Steps After Setup

1. **Get it running**: Follow SETUP_GUIDE.md
2. **Test authentication**: Sign up and log in
3. **Integrate your apps**: Replace placeholders in /apps folder
4. **Customize design**: Edit CSS files to match your brand
5. **Add features**: Stripe, progress tracking, etc.

---

This structure is designed to be:
- ✅ Easy to understand
- ✅ Easy to extend
- ✅ Ready for production
- ✅ Scalable for future apps
