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
  DocumentSnapshot,
  getDoc,
  serverTimestamp,
  setDoc,
  SetOptions,
} from 'firebase/firestore';

import { auth, db } from './firebase';
import type { FirebaseUser } from './types';

export const getUserDocumentReferenceByEmail = (
  email: string,
): DocumentReference<FirebaseUser> =>
  doc(db, `users`, email) as DocumentReference<FirebaseUser>;

export const getUserDocumentByEmail = (
  email: string,
): Promise<DocumentSnapshot<FirebaseUser>> =>
  getDoc(getUserDocumentReferenceByEmail(email));

export const setUserDocument = (
  email: string,
  data: Partial<FirebaseUser>,
  options?: SetOptions,
) => setDoc(getUserDocumentReferenceByEmail(email), data, options || {});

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

    await setUserDocument(email, {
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

    await setUserDocument(
      email,
      {
        lastLogin: new Date(),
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

    const userSnapshot = await getUserDocumentByEmail(email);

    if (!userSnapshot.exists()) {
      await setUserDocument(email, {
        email,
        signupDate: serverTimestamp(),
        lastLogin: serverTimestamp(),
        signupMethods: ['google'],
      });

      return idToken;
    }

    await setUserDocument(
      email,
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
