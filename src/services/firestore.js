import { db } from './firebase';
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection,
  query,
  where,
  getDocs,
  serverTimestamp,
  arrayUnion
} from 'firebase/firestore';

// ==================== USER MANAGEMENT ====================

/**
 * Create a new user document in Firestore
 * Called when a user signs up
 */
export const createUserDocument = async (user) => {
  try {
    const userRef = doc(db, 'users', user.uid);
    
    // Check if user already exists
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      console.log('User document already exists');
      return userSnap.data();
    }
    
    const userData = {
      email: user.email,
      displayName: user.displayName || user.email.split('@')[0],
      subscriptionStatus: 'free',
      subscriptionTier: 'basic',
      createdAt: serverTimestamp(),
      lastLoginAt: serverTimestamp()
    };
    
    await setDoc(userRef, userData);
    
    // Also create initial user progress document
    await createUserProgress(user.uid);
    
    console.log('User document created successfully');
    return userData;
  } catch (error) {
    console.error('Error creating user document:', error);
    throw error;
  }
};

/**
 * Get user document from Firestore
 */
export const getUserDocument = async (userId) => {
  try {
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);
    
    if (userSnap.exists()) {
      return userSnap.data();
    }
    
    console.log('No user document found');
    return null;
  } catch (error) {
    console.error('Error getting user document:', error);
    throw error;
  }
};

/**
 * Update user's last login timestamp
 */
export const updateLastLogin = async (userId) => {
  try {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      lastLoginAt: serverTimestamp()
    });
    console.log('Last login updated');
  } catch (error) {
    console.error('Error updating last login:', error);
    throw error;
  }
};

/**
 * Update user profile information
 */
export const updateUserProfile = async (userId, updates) => {
  try {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      ...updates,
      updatedAt: serverTimestamp()
    });
    console.log('User profile updated');
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
};

// ==================== USER PROGRESS ====================

/**
 * Create initial user progress document
 */
export const createUserProgress = async (userId) => {
  try {
    const progressRef = doc(db, 'userProgress', userId);
    
    // Check if progress already exists
    const progressSnap = await getDoc(progressRef);
    if (progressSnap.exists()) {
      console.log('Progress document already exists');
      return progressSnap.data();
    }
    
    const progressData = {
      completedLessons: [],
      currentLesson: 'alphabet-basics',
      lastAccessedAt: serverTimestamp(),
      streakDays: 0,
      totalPoints: 0,
      achievements: []
    };
    
    await setDoc(progressRef, progressData);
    console.log('User progress created successfully');
    return progressData;
  } catch (error) {
    console.error('Error creating user progress:', error);
    throw error;
  }
};

/**
 * Get user progress
 */
export const getUserProgress = async (userId) => {
  try {
    const progressRef = doc(db, 'userProgress', userId);
    const progressSnap = await getDoc(progressRef);
    
    if (progressSnap.exists()) {
      return progressSnap.data();
    }
    
    console.log('No progress document found');
    return null;
  } catch (error) {
    console.error('Error getting user progress:', error);
    throw error;
  }
};

/**
 * Mark a lesson as completed
 */
export const markLessonComplete = async (userId, lessonId, pointsEarned = 10) => {
  try {
    const progressRef = doc(db, 'userProgress', userId);
    const progressSnap = await getDoc(progressRef);
    
    if (!progressSnap.exists()) {
      throw new Error('Progress document not found');
    }
    
    const currentData = progressSnap.data();
    const alreadyCompleted = currentData.completedLessons.includes(lessonId);
    
    await updateDoc(progressRef, {
      completedLessons: arrayUnion(lessonId),
      totalPoints: currentData.totalPoints + (alreadyCompleted ? 0 : pointsEarned),
      lastAccessedAt: serverTimestamp()
    });
    
    console.log(`Lesson ${lessonId} marked as complete`);
  } catch (error) {
    console.error('Error marking lesson complete:', error);
    throw error;
  }
};

/**
 * Update current lesson
 */
export const updateCurrentLesson = async (userId, lessonId) => {
  try {
    const progressRef = doc(db, 'userProgress', userId);
    await updateDoc(progressRef, {
      currentLesson: lessonId,
      lastAccessedAt: serverTimestamp()
    });
    console.log(`Current lesson updated to ${lessonId}`);
  } catch (error) {
    console.error('Error updating current lesson:', error);
    throw error;
  }
};

/**
 * Update streak days
 */
export const updateStreak = async (userId, days) => {
  try {
    const progressRef = doc(db, 'userProgress', userId);
    await updateDoc(progressRef, {
      streakDays: days,
      lastAccessedAt: serverTimestamp()
    });
    console.log(`Streak updated to ${days} days`);
  } catch (error) {
    console.error('Error updating streak:', error);
    throw error;
  }
};

// ==================== SUBSCRIPTION MANAGEMENT ====================

/**
 * Create subscription record
 */
export const createSubscription = async (userId, subscriptionData) => {
  try {
    const subscriptionRef = doc(collection(db, 'subscriptions'));
    
    const data = {
      userId,
      stripeCustomerId: subscriptionData.stripeCustomerId,
      stripeSubscriptionId: subscriptionData.stripeSubscriptionId,
      status: subscriptionData.status,
      planId: subscriptionData.planId,
      currentPeriodEnd: subscriptionData.currentPeriodEnd,
      createdAt: serverTimestamp()
    };
    
    await setDoc(subscriptionRef, data);
    
    // Update user's subscription status
    await updateUserSubscription(userId, subscriptionData.status, subscriptionData.planId);
    
    console.log('Subscription created successfully');
    return subscriptionRef.id;
  } catch (error) {
    console.error('Error creating subscription:', error);
    throw error;
  }
};

/**
 * Get user's subscription
 */
export const getUserSubscription = async (userId) => {
  try {
    const subscriptionsRef = collection(db, 'subscriptions');
    const q = query(subscriptionsRef, where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      const doc = querySnapshot.docs[0];
      return { id: doc.id, ...doc.data() };
    }
    
    return null;
  } catch (error) {
    console.error('Error getting subscription:', error);
    throw error;
  }
};

/**
 * Update subscription status
 */
export const updateSubscriptionStatus = async (subscriptionId, status) => {
  try {
    const subscriptionRef = doc(db, 'subscriptions', subscriptionId);
    await updateDoc(subscriptionRef, {
      status,
      updatedAt: serverTimestamp()
    });
    
    // Get the subscription to update user document
    const subscriptionSnap = await getDoc(subscriptionRef);
    if (subscriptionSnap.exists()) {
      const subData = subscriptionSnap.data();
      await updateUserSubscription(subData.userId, status, subData.planId);
    }
    
    console.log(`Subscription status updated to ${status}`);
  } catch (error) {
    console.error('Error updating subscription status:', error);
    throw error;
  }
};

/**
 * Update user's subscription information in users collection
 */
export const updateUserSubscription = async (userId, status, tier) => {
  try {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      subscriptionStatus: status,
      subscriptionTier: tier,
      updatedAt: serverTimestamp()
    });
    console.log('User subscription info updated');
  } catch (error) {
    console.error('Error updating user subscription:', error);
    throw error;
  }
};

// ==================== HELPER FUNCTIONS ====================

/**
 * Check if user has active subscription
 */
export const hasActiveSubscription = async (userId) => {
  try {
    const subscription = await getUserSubscription(userId);
    return subscription && subscription.status === 'active';
  } catch (error) {
    console.error('Error checking subscription status:', error);
    return false;
  }
};

/**
 * Initialize user data (call this on first login)
 */
export const initializeUserData = async (user) => {
  try {
    // Create user document if it doesn't exist
    await createUserDocument(user);
    
    // Update last login
    await updateLastLogin(user.uid);
    
    console.log('User data initialized');
  } catch (error) {
    console.error('Error initializing user data:', error);
    throw error;
  }
};