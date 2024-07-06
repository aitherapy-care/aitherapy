import {
  confirmPasswordReset,
  createUserWithEmailAndPassword,
  fetchSignInMethodsForEmail,
  GoogleAuthProvider,
  NextOrObserver,
  onAuthStateChanged as _onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  User,
  verifyPasswordResetCode,
} from 'firebase/auth';
import {
  arrayUnion,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';

import { auth, db } from './firebase';

export function onAuthStateChanged(cb: NextOrObserver<User>) {
  return _onAuthStateChanged(auth, cb);
}

export async function signUpUserWithEmailAndPassword(
  email: string,
  password: string,
) {
  try {
    const credentials = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    const idToken = await credentials.user.getIdToken();

    const userRef = doc(db, 'users', email);

    await setDoc(userRef, {
      email,
      signupDate: serverTimestamp(),
      lastLogin: serverTimestamp(),
      signupMethods: ['emailAndPassword'],
    });

    return idToken;
  } catch (error) {
    throw error;
  }
}

export async function signInUserWithEmailAndPassword(
  email: string,
  password: string,
) {
  try {
    const credentials = await signInWithEmailAndPassword(auth, email, password);
    const idToken = await credentials.user.getIdToken();

    const userRef = doc(db, 'users', email);
    await setDoc(
      userRef,
      {
        lastLogin: Date.now(),
      },
      { merge: true },
    );

    return idToken;
  } catch (error) {
    throw error;
  }
}

export async function sendPasswordResetEmailTo(email: string) {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    console.error('Error sending password reset email', error);
  }
}

export async function verifyResetPassword(actionCode: string) {
  return verifyPasswordResetCode(auth, actionCode);
}

export async function confirmResetPassword(
  actionCode: string,
  newPassword: string,
) {
  try {
    await confirmPasswordReset(auth, actionCode, newPassword);
  } catch (error) {
    console.error(`New password couldn't be set`, error);
  }
}

export async function fetchSignInMethods(email: string) {
  return fetchSignInMethodsForEmail(auth, email);
}

export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();

  try {
    const googleSigninResult = await signInWithPopup(auth, provider);

    const {
      user: { email },
    } = googleSigninResult;

    const idToken = await auth.currentUser?.getIdToken();

    if (!email || !idToken) return;

    const userRef = doc(db, 'users', email);
    const userSnapshot = await getDoc(userRef);

    if (!userSnapshot.exists()) {
      await setDoc(userRef, {
        email,
        signupDate: serverTimestamp(),
        lastLogin: serverTimestamp(),
        signupMethods: ['google'],
      });

      return idToken;
    }

    await setDoc(
      userRef,
      {
        lastLogin: serverTimestamp(),
        signupMethods: arrayUnion('google'),
      },
      { merge: true },
    );

    return idToken;
  } catch (error) {
    throw error;
  }
}
