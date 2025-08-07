import {
  confirmPasswordReset,
  createUserWithEmailAndPassword,
  deleteUser,
  fetchSignInMethodsForEmail,
  getAuth,
  GoogleAuthProvider,
  OAuthProvider,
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

/**
 * @remarks This function was used to sign in users with custom tokens when the signup flow
 * was "password-last". This was used to sign in users without password. Now we require
 * password during the signup, so this function is not used anywhere.
 * @param {string} customToken token created in backend by using Admin SDK
 * @returns {string} an ID token to sign in the user with /api/login endpoint
 */
export async function signInUserWithCustomToken(customToken: string) {
  try {
    await signInWithCustomToken(auth, customToken);

    if (!auth.currentUser) return;

    const { uid } = auth.currentUser;
    const idToken = await auth.currentUser?.getIdToken();

    await setUserDocument(uid, {
      lastLogin: new Date(),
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
    await signInWithEmailAndPassword(auth, email, password);

    if (!auth.currentUser) return;

    const { uid } = auth.currentUser;
    const idToken = await auth.currentUser?.getIdToken();

    await setUserDocument(uid, {
      lastLogin: new Date(),
    });

    return idToken;
  } catch (error) {
    throw error;
  }
}

export async function signUpUserWithEmailAndPassword(
  email: string,
  password: string,
  name: string,
  playgroundThreadId: string,
) {
  if (!email || !password) throw new Error('Email and password are required');

  try {
    const { user } = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    const idToken = await user.getIdToken();

    await setUserDocument(user.uid, {
      email,
      name,
      isSubscriptionActive: false,
      signupDate: serverTimestamp(),
      signupMethods: arrayUnion('emailAndPassword'),
      playgroundThreadId,
    });

    return idToken;
  } catch (error) {
    throw error;
  }
}

export async function signInWithGoogle(playgroundThreadId: string) {
  const provider = new GoogleAuthProvider();

  try {
    const googleSigninResult = await signInWithPopup(auth, provider);

    const {
      user: { email, uid },
    } = googleSigninResult;

    const idToken = await auth.currentUser?.getIdToken();

    if (!email || !idToken) return;

    const userSnapshot = await getUserDocumentByUserId(uid);

    await setUserDocument(uid, {
      email,
      lastLogin: serverTimestamp(),
      signupDate: userSnapshot.exists()
        ? userSnapshot.data().lastLogin
        : serverTimestamp(),
      signupMethods: userSnapshot.exists() ? arrayUnion('google') : ['google'],
      playgroundThreadId,
    });

    return idToken;
  } catch (error) {
    throw error;
  }
}

export async function signInWithApple(playgroundThreadId: string) {
  const provider = new OAuthProvider('apple.com');
  provider.addScope('email');
  provider.addScope('name');

  try {
    const appleSigninResult = await signInWithPopup(auth, provider);

    const {
      user: { email, uid },
    } = appleSigninResult;

    const idToken = await auth.currentUser?.getIdToken();

    if (!email || !idToken) return;

    const userSnapshot = await getUserDocumentByUserId(uid);

    await setUserDocument(uid, {
      email,
      lastLogin: serverTimestamp(),
      signupDate: userSnapshot.exists()
        ? userSnapshot.data().lastLogin
        : serverTimestamp(),
      signupMethods: userSnapshot.exists() ? arrayUnion('apple') : ['apple'],
      playgroundThreadId,
    });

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

export async function deleteCurrentUser() {
  if (!auth.currentUser) return;

  return deleteUser(auth.currentUser);
}
