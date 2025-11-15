import { getApps, initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  browserSessionPersistence,
  getAuth,
  indexedDBLocalPersistence,
  setPersistence,
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const firebaseApp =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

console.log('Firebase initialized:', {
  apps: getApps().length,
  authDomain: firebaseConfig.authDomain,
});

const auth = getAuth(firebaseApp);

if (typeof window !== 'undefined') {
  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

  // Use IndexedDB for Safari/iOS, localStorage for others
  const persistence = isSafari
    ? indexedDBLocalPersistence
    : browserLocalPersistence;

  setPersistence(auth, persistence)
    .then(() => {
      console.log('✅ Auth persistence set:', persistence.type);
    })
    .catch(error => {
      console.error('❌ Error setting persistence:', error);
      // Fallback to session persistence if local fails
      setPersistence(auth, browserSessionPersistence);
    });
}

export { auth, firebaseApp };
