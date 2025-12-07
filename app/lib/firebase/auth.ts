import { api } from '@ait-convex/_generated/api';
import { ConvexHttpClient } from 'convex/browser';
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
  type UserCredential,
  verifyPasswordResetCode,
} from 'firebase/auth';
import { arrayUnion, serverTimestamp } from 'firebase/firestore';

import type { ProviderId } from '@/app/components/Modals/DeleteAccount/ReauthenticationModal';

import { auth } from './firebase';
import { getUserDocumentByUserId, setUserDocument } from './firestore';

export { auth };
const convexClient = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

async function checkAndSetMissingReferralCodeForUser({
  email,
  fingerprint,
  idToken,
  uid,
}: {
  uid: string;
  idToken: string;
  email: string;
  fingerprint: string;
}) {
  convexClient.setAuth(idToken);

  const userReferralCodeData = await convexClient.query(
    api.referralCodes.getReferralCodeOfUser,
    { userId: uid },
  );

  if (!userReferralCodeData) {
    await convexClient.mutation(api.referralCodes.createUniqueReferralCode, {
      userId: uid,
      fingerprint,
      userEmail: email,
    });
  }
}

async function handleSignupWithReferral({
  idToken,
  usedReferralCode,
  userEmail,
  userId,
}: {
  idToken: string;
  userId: string;
  userEmail: string;
  usedReferralCode: string;
}) {
  convexClient.setAuth(idToken);

  await convexClient.mutation(api.referrals.addNewReferral, {
    usedReferralCode,
    userEmail,
    userId,
  });
}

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
  fingerprint: string,
) {
  try {
    await signInWithEmailAndPassword(auth, email, password);

    if (!auth.currentUser) return;

    const { uid } = auth.currentUser;
    const idToken = await auth.currentUser?.getIdToken();

    // for users who created their accounts before the referral codes were introduced
    await checkAndSetMissingReferralCodeForUser({
      email,
      fingerprint,
      idToken,
      uid,
    });

    setUserDocument(uid, {
      lastLogin: new Date(),
    });

    return idToken;
  } catch (error) {
    throw error;
  }
}

export async function signUpUserWithEmailAndPassword({
  email,
  fingerprint,
  name,
  password,
  playgroundThreadId,
  inviterReferralCode,
}: {
  email: string;
  password: string;
  name: string;
  playgroundThreadId: string;
  fingerprint: string;
  inviterReferralCode?: string;
}) {
  if (!email || !password) throw new Error('Email and password are required');

  try {
    const { user } = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    const idToken = await user.getIdToken();

    convexClient.setAuth(idToken);

    await convexClient.mutation(api.referralCodes.createUniqueReferralCode, {
      fingerprint,
      userEmail: email,
      userId: user.uid,
    });

    setUserDocument(user.uid, {
      email,
      name,
      isSubscriptionActive: false,
      signupDate: serverTimestamp(),
      signupMethods: arrayUnion('emailAndPassword'),
      playgroundThreadId,
    });

    if (!inviterReferralCode || !inviterReferralCode?.length) {
      return idToken;
    }

    await handleSignupWithReferral({
      idToken,
      usedReferralCode: inviterReferralCode,
      userEmail: email,
      userId: user.uid,
    });

    return idToken;
  } catch (error) {
    throw error;
  }
}

export async function handleRedirectResult({
  result,
  providerId,
  fingerprint,
  playgroundThreadId,
  inviterReferralCode,
}: {
  result: UserCredential;
  providerId: 'google.com' | 'apple.com';
  playgroundThreadId: string;
  fingerprint: string;
  inviterReferralCode?: string;
}) {
  const signupMethod = providerId.split('.')[0] as 'google' | 'apple';
  try {
    const {
      user: { email, uid },
    } = result;

    const idToken = (await result.user.getIdToken()) || '';

    if (!email || !idToken) return;

    // for users who created their accounts before the referral codes were introduced
    await checkAndSetMissingReferralCodeForUser({
      email,
      fingerprint,
      idToken,
      uid,
    });

    const userSnapshot = await getUserDocumentByUserId(uid);
    const userData = userSnapshot.data();

    if (userSnapshot.exists() && userData) {
      setUserDocument(uid, {
        lastLogin: serverTimestamp(),
        signupMethods: userSnapshot.exists()
          ? arrayUnion(signupMethod)
          : [signupMethod],
      });

      return idToken;
    }

    setUserDocument(uid, {
      email,
      lastLogin: serverTimestamp(),
      signupDate: serverTimestamp(),
      signupMethods: [signupMethod],
      playgroundThreadId,
    });

    if (!inviterReferralCode || !inviterReferralCode?.length) {
      return idToken;
    }

    await handleSignupWithReferral({
      idToken,
      usedReferralCode: inviterReferralCode,
      userEmail: email,
      userId: uid,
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
