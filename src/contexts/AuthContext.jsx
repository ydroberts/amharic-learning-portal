import { createContext, useContext, useState, useEffect } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth';
import { auth } from '../services/firebase';
import {
  createUserDocument,
  getUserDocument,
  updateLastLogin,
  getUserProgress,
  initializeUserData
} from '../services/firestore';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [userProgress, setUserProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sign up new user
  async function signup(email, password, displayName) {
    try {
      const { user: newUser } = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update the user's display name in Firebase Auth
      if (displayName) {
        await updateProfile(newUser, { displayName });
      }
      
      // Create user document in Firestore using helper function
      await createUserDocument({
        uid: newUser.uid,
        email: newUser.email,
        displayName: displayName || email.split('@')[0]
      });
      
      console.log('User signed up successfully');
      return newUser;
    } catch (error) {
      console.error('Error signing up:', error);
      throw error;
    }
  }

  // Sign in existing user
  async function login(email, password) {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      
      // Update last login timestamp
      await updateLastLogin(result.user.uid);
      
      console.log('User logged in successfully');
      return result;
    } catch (error) {
      console.error('Error logging in:', error);
      throw error;
    }
  }

  // Sign out
  async function logout() {
    try {
      await signOut(auth);
      setUserData(null);
      setUserProgress(null);
      console.log('User logged out successfully');
    } catch (error) {
      console.error('Error logging out:', error);
      throw error;
    }
  }

  // Reset password
  function resetPassword(email) {
    return sendPasswordResetEmail(auth, email);
  }

  // Fetch user data from Firestore
  async function fetchUserData(uid) {
    try {
      const data = await getUserDocument(uid);
      if (data) {
        setUserData(data);
      } else {
        console.log('No user data found, initializing...');
        // If user data doesn't exist, create it
        await initializeUserData({ uid, email: user?.email });
        const newData = await getUserDocument(uid);
        setUserData(newData);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  }

  // Fetch user progress from Firestore
  async function fetchUserProgress(uid) {
    try {
      const progress = await getUserProgress(uid);
      if (progress) {
        setUserProgress(progress);
      }
    } catch (error) {
      console.error('Error fetching user progress:', error);
    }
  }

  // Refresh user data (useful after subscription changes)
  async function refreshUserData() {
    if (user) {
      await fetchUserData(user.uid);
      await fetchUserProgress(user.uid);
    }
  }

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        // Fetch user data and progress when user logs in
        await fetchUserData(currentUser.uid);
        await fetchUserProgress(currentUser.uid);
      } else {
        // Clear data when user logs out
        setUserData(null);
        setUserProgress(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    user,
    userData,
    userProgress,
    signup,
    login,
    logout,
    resetPassword,
    refreshUserData,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
