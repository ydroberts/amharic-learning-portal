# Amharic Learning Portal

A React-based learning portal for Amharic language education with Firebase authentication and multiple learning apps.

## 🚀 Features

- **User Authentication** - Sign up, login, and password reset with Firebase
- **Protected Routes** - Secure access to learning apps
- **Multiple Learning Apps** - Alphabet tutorial, letter tracing, and more
- **Modern UI** - Clean, responsive design
- **Firebase Integration** - Authentication and Firestore database
- **Ready for Stripe** - Structure prepared for subscription payments

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Firebase Account** - [Create account here](https://firebase.google.com/)

## 🔧 Installation

### Step 1: Install Dependencies

```bash
cd amharic-learning-portal
npm install
```

### Step 2: Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your existing Firebase project (or create a new one)
3. Go to **Project Settings** > **General** > **Your apps**
4. Click the **Web icon** (</>) to add a web app
5. Copy your Firebase configuration

### Step 3: Add Firebase Credentials

1. Open the `.env.local` file in the project root
2. Replace the placeholder values with your actual Firebase credentials:

```env
VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

### Step 4: Enable Firebase Authentication

1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Enable **Email/Password** provider
3. Click **Save**

### Step 5: Create Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click **Create database**
3. Start in **Production mode**
4. Choose your preferred region
5. Click **Enable**

### Step 6: Set Firestore Security Rules

1. In Firestore, go to **Rules** tab
2. Replace the rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      // Users can read their own data
      allow read: if request.auth != null && request.auth.uid == userId;
      
      // Users can update their own data
      allow update: if request.auth != null && request.auth.uid == userId;
      
      // Allow creation on signup
      allow create: if request.auth != null;
    }
  }
}
```

3. Click **Publish**

## 🎯 Running the Application

### Development Mode

```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
amharic-learning-portal/
├── src/
│   ├── components/         # Reusable components
│   │   └── ProtectedRoute.jsx
│   ├── contexts/          # React contexts
│   │   └── AuthContext.jsx
│   ├── pages/             # Page components
│   │   ├── Landing.jsx    # Landing page
│   │   ├── Login.jsx      # Login page
│   │   ├── Signup.jsx     # Signup page
│   │   ├── Dashboard.jsx  # User dashboard
│   │   └── apps/          # Learning apps
│   │       ├── AlphabetTutorial.jsx
│   │       └── LetterTracing.jsx
│   ├── services/          # External services
│   │   └── firebase.js    # Firebase configuration
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── .env.local             # Environment variables (your Firebase config)
├── package.json           # Dependencies
└── vite.config.js         # Vite configuration
```

## 🔐 Environment Variables

Create a `.env.local` file with your Firebase credentials:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

**⚠️ Important:** Never commit `.env.local` to version control!

## 🎨 Integrating Your Existing Apps

### Alphabet Tutorial

1. Open `src/pages/apps/AlphabetTutorial.jsx`
2. Replace the placeholder content with your existing alphabet tutorial code
3. Keep the header with the "Back to Dashboard" link

### Letter Tracing

1. Open `src/pages/apps/LetterTracing.jsx`
2. Replace the placeholder content with your existing letter tracing code
3. Keep the header with the "Back to Dashboard" link

### Example Integration

```jsx
import { Link } from 'react-router-dom';
import './Apps.css';

// Import your existing components
import YourAlphabetComponent from './YourAlphabetComponent';

export function AlphabetTutorial() {
  return (
    <div className="app-container">
      <div className="app-header">
        <Link to="/dashboard" className="back-link">← Back to Dashboard</Link>
        <h1 className="app-title">Amharic Alphabet Tutorial</h1>
      </div>
      
      <div className="app-content">
        {/* Your existing app code here */}
        <YourAlphabetComponent />
      </div>
    </div>
  );
}
```

## 🧪 Testing

1. **Sign Up**: Create a new account at `/signup`
2. **Login**: Login at `/login`
3. **Dashboard**: View all available apps
4. **Launch Apps**: Click on available apps to launch them
5. **Logout**: Click logout button in dashboard

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variables (all VITE_FIREBASE_* variables)
6. Deploy!

### Environment Variables in Vercel

In Vercel dashboard:
1. Go to **Settings** > **Environment Variables**
2. Add all variables from your `.env.local` file
3. Redeploy

## 📚 Next Steps

### Add Stripe Integration

1. Create Stripe account
2. Add Stripe keys to `.env.local`
3. Create subscription plans in Stripe Dashboard
4. Add payment components to dashboard
5. Create webhook handlers for subscription events

### Add More Learning Apps

1. Create new component in `src/pages/apps/`
2. Add route in `src/App.jsx`
3. Add app card in Dashboard

### Add Progress Tracking

Update Firestore when users:
- Complete lessons
- Practice activities
- Achieve milestones

## 🐛 Troubleshooting

### Firebase Authentication Errors

- Check if Email/Password is enabled in Firebase Console
- Verify environment variables are correct
- Check browser console for detailed error messages

### "Module not found" Errors

```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

- Ensure all dependencies are installed
- Check that all imports are correct
- Verify environment variables are set

## 📝 License

This project is private and proprietary.

## 🆘 Support

For issues:
1. Check Firebase Console for error logs
2. Check browser console for client-side errors
3. Review Firestore security rules

---

Built with ❤️ for Amharic language learners
