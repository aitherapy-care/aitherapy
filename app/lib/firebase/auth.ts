import {
  confirmPasswordReset,
  createUserWithEmailAndPassword,
  fetchSignInMethodsForEmail,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  verifyPasswordResetCode,
} from 'firebase/auth';
import {
  arrayUnion,
  doc,
  DocumentReference,
  getDoc,
  serverTimestamp,
  setDoc,
  SetOptions,
} from 'firebase/firestore';

import { auth, db } from './firebase';
import type { FirebaseUser } from './types';

export const getUserDocumentReferenceByEmail = (
  email: string,
): DocumentReference<FirebaseUser> => {
  return doc(db, `users`, email) as DocumentReference<FirebaseUser>;
};

export const setUserDocument = (
  ref: DocumentReference<FirebaseUser>,
  data: Partial<FirebaseUser>,
  options?: SetOptions,
) => {
  return setDoc(ref, data, options || {});
};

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

    const userRef = doc(db, 'users', email) as DocumentReference<Partial<FirebaseUser>>;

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
