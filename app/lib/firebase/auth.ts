import {
  confirmPasswordReset,
  createUserWithEmailAndPassword,
  fetchSignInMethodsForEmail,
  getAuth,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithCustomToken,
  signInWithEmailAndPassword,
  signInWithPopup,
  verifyPasswordResetCode,
} from 'firebase/auth';
import { arrayUnion, serverTimestamp } from 'firebase/firestore';

import { firebaseApp } from './firebase';
import { getUserDocumentByUserId, setUserDocument } from './firestore';

export const auth = getAuth(firebaseApp);

export async function signUpUserWithEmailAndPassword(
  email: string,
  password: string,
) {
  try {
    await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    if (!auth.currentUser) return;

    const { uid } = auth.currentUser;
    const idToken = await auth.currentUser?.getIdToken();

    await setUserDocument(uid, {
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

export async function signInUserWithCustomToken(customToken: string) {
  try {
    await signInWithCustomToken(auth, customToken);

    if (!auth.currentUser) return;

    const { uid } = auth.currentUser;
    const idToken = await auth.currentUser?.getIdToken();

    await setUserDocument(
      uid,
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

export async function signInUserWithEmailAndPassword(
  email: string,
  password: string,
) {
  try {
    await signInWithEmailAndPassword(auth, email, password);

    if (!auth.currentUser) return;

    const { uid } = auth.currentUser;
    const idToken = await auth.currentUser?.getIdToken();

    await setUserDocument(
      uid,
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
      user: { email, uid },
    } = googleSigninResult;

    const idToken = await auth.currentUser?.getIdToken();

    if (!email || !idToken) return;

    const userSnapshot = await getUserDocumentByUserId(uid);

    if (!userSnapshot.exists()) {
      await setUserDocument(uid, {
        email,
        signupDate: serverTimestamp(),
        lastLogin: serverTimestamp(),
        signupMethods: ['google'],
      });

      return idToken;
    }

    await setUserDocument(
      uid,
      {
        lastLogin: serverTimestamp(),
        signupMethods: arrayUnion('google'),
        ...(email !== userSnapshot.data().email
          ? { email: arrayUnion(email) }
          : {}),
      },
      { merge: true },
    );

    return idToken;
  } catch (error) {
    throw error;
  }
}
