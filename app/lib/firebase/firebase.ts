import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  type Auth,
  browserLocalPersistence,
  browserPopupRedirectResolver,
  getAuth,
  indexedDBLocalPersistence,
  initializeAuth,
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
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

const getPersistence = () => {
  if (typeof window === 'undefined') return browserLocalPersistence;
  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  return isSafari ? indexedDBLocalPersistence : browserLocalPersistence;
};

let auth: Auth;

if (typeof window !== 'undefined') {
  try {
    auth = initializeAuth(firebaseApp, {
      persistence: getPersistence(),
      popupRedirectResolver: browserPopupRedirectResolver,
    });
  } catch (e: any) {
    auth = getAuth(firebaseApp);
  }
} else {
  auth = getAuth(firebaseApp);
}

export { auth, firebaseApp };
