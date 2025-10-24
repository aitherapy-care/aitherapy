import {
  confirmPasswordReset,
  createUserWithEmailAndPassword,
  deleteUser,
  EmailAuthProvider,
  fetchSignInMethodsForEmail,
  getAuth,
  GoogleAuthProvider,
  OAuthProvider,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  sendPasswordResetEmail,
  signInWithCustomToken,
  signInWithEmailAndPassword,
  signInWithPopup,
  verifyPasswordResetCode,
} from 'firebase/auth';
import { arrayUnion, serverTimestamp } from 'firebase/firestore';

import type { ProviderId } from '@containers/Home/DeleteAccount/ReauthenticationModal';

import { createReferralCode } from '../utils';
import { firebaseApp } from './firebase';
import {
  getReferralCodeDocument,
  getUserDocumentByUserId,
  setReferralCodeDocument,
  setUserDocument,
} from './firestore';

export const auth = getAuth(firebaseApp);

async function createUniqueReferralCode() {
  let referralCode = createReferralCode();
  let referralCodeDoc = await getReferralCodeDocument(referralCode);

  while (referralCodeDoc?.exists()) {
    referralCode = createReferralCode();
    referralCodeDoc = await getReferralCodeDocument(referralCode);
  }

  return referralCode;
}

async function rewardReferral(
  referralCode: string,
  clientFingerprint: string,
) {}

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

    const userDoc = await getUserDocumentByUserId(uid);
    const data = userDoc.data();

    if (data?.referralCode) {
      await setUserDocument(
        uid,
        {
          lastLogin: new Date(),
        },
        { merge: true },
      );

      return idToken;
    }

    const referralCode = await createUniqueReferralCode();

    await setReferralCodeDocument(referralCode, { uid });
    await setUserDocument(
      uid,
      {
        lastLogin: new Date(),
        referralCode,
      },
      { merge: true },
    );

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
  referralCode?: string,
  clientFingerprint?: string,
) {
  if (!email || !password) throw new Error('Email and password are required');

  try {
    const { user } = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    const idToken = await user.getIdToken();
    const referralCode = await createUniqueReferralCode();

    await setReferralCodeDocument(referralCode, { uid: user.uid });
    await setUserDocument(user.uid, {
      email,
      name,
      isSubscriptionActive: false,
      signupDate: serverTimestamp(),
      signupMethods: arrayUnion('emailAndPassword'),
      playgroundThreadId,
      referralCode,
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
    const userData = userSnapshot.data();
    let referralCode;

    if (!userData?.referralCode) {
      referralCode = await createUniqueReferralCode();
      await setReferralCodeDocument(referralCode, { uid });
    }

    await setUserDocument(uid, {
      email,
      lastLogin: serverTimestamp(),
      signupDate: userData?.lastLogin || serverTimestamp(),
      signupMethods: userSnapshot.exists() ? arrayUnion('google') : ['google'],
      playgroundThreadId,
      referralCode: userData?.referralCode || referralCode,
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
    const userData = userSnapshot.data();
    let referralCode;

    if (!userData?.referralCode) {
      referralCode = await createUniqueReferralCode();
      await setReferralCodeDocument(referralCode, { uid });
    }

    await setUserDocument(uid, {
      email,
      lastLogin: serverTimestamp(),
      signupDate: userSnapshot.data()?.lastLogin || serverTimestamp(),
      signupMethods: userSnapshot.exists() ? arrayUnion('apple') : ['apple'],
      playgroundThreadId,
      referralCode: userData?.referralCode || referralCode,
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

export async function reauthenticateUser(
  providerId: ProviderId,
  password?: string,
) {
  const auth = getAuth();
  const user = auth.currentUser;

  if (!user || !user.email) throw new Error('No user signed in');

  try {
    switch (providerId) {
      case 'password':
        if (!password || !password.trim().length) {
          throw new Error('Password required for email authentication');
        }
        const credential = EmailAuthProvider.credential(user.email, password);
        await reauthenticateWithCredential(user, credential);
        break;

      case 'google.com':
        const googleProvider = new GoogleAuthProvider();
        await reauthenticateWithPopup(user, googleProvider);
        break;

      case 'apple.com':
        const appleProvider = new OAuthProvider('apple.com');
        await reauthenticateWithPopup(user, appleProvider);
        break;

      default:
        throw new Error(`Unsupported provider: ${providerId}`);
    }
  } catch (error) {
    console.error('Reauthentication failed:', error);
    throw error;
  }
}

export async function deleteCurrentUser() {
  if (!auth.currentUser) return;

  return deleteUser(auth.currentUser);
}
