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
  signInWithPopup,
  signInWithRedirect,
  verifyPasswordResetCode,
} from 'firebase/auth';
import { arrayUnion, serverTimestamp } from 'firebase/firestore';

import type { ProviderId } from '@containers/Home/DeleteAccount/ReauthenticationModal';

import { auth } from './firebase';
import { getUserDocumentByUserId, setUserDocument } from './firestore';

export { auth };
const convexClient = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

async function checkAndSetMissingReferralCodeForUser(
  uid: string,
  idToken: string,
  fingerprint: string,
) {
  convexClient.setAuth(idToken);

  const userReferralCodeData = await convexClient.query(
    api.referralCodes.getReferralCodeOfUser,
    { userId: uid },
  );

  if (!userReferralCodeData) {
    await convexClient.mutation(api.referralCodes.createUniqueReferralCode, {
      userId: uid,
      fingerprint,
    });
  }
}

async function rewardReferral(
  inviterReferralCode: string,
  referralFingerprint: string,
  referralClaimedAtUTCHour: number,
) {
  const referralCodeData = await convexClient.query(
    api.referralCodes.getReferralCodeData,
    { referralCode: inviterReferralCode },
  );

  if (!referralCodeData) {
    console.error('No user found to reward with this referral code');

    return;
  }

  await convexClient.mutation(
    api.freePremiumDays.rewardUserWithAFreePremiumDay,
    {
      fingerprint: referralFingerprint,
      userId: referralCodeData.userId,
      utcHourForFreePremiumExpiration: referralClaimedAtUTCHour,
    },
  );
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

    await checkAndSetMissingReferralCodeForUser(uid, idToken, fingerprint);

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
  referralClaimedAtUTCHour,
}: {
  email: string;
  password: string;
  name: string;
  playgroundThreadId: string;
  fingerprint: string;
  inviterReferralCode?: string;
  referralClaimedAtUTCHour?: number;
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

    if (
      !inviterReferralCode ||
      !inviterReferralCode?.length ||
      referralClaimedAtUTCHour === undefined
    ) {
      return idToken;
    }

    await rewardReferral(
      inviterReferralCode,
      fingerprint,
      referralClaimedAtUTCHour,
    );

    return idToken;
  } catch (error) {
    throw error;
  }
}

export async function signInWithGoogle({
  fingerprint,
  playgroundThreadId,
  referralClaimedAtUTCHour,
  inviterReferralCode,
}: {
  playgroundThreadId: string;
  fingerprint: string;
  inviterReferralCode?: string;
  referralClaimedAtUTCHour?: number;
}) {
  const provider = new GoogleAuthProvider();

  try {
    await signInWithRedirect(auth, provider);

    // const {
    //   user: { email, uid },
    // } = googleSigninResult;

    // const idToken = await auth.currentUser?.getIdToken();

    // if (!email || !idToken) return;

    // await checkAndSetMissingReferralCodeForUser(uid, idToken, fingerprint);

    // const userSnapshot = await getUserDocumentByUserId(uid);
    // const userData = userSnapshot.data();

    // if (userSnapshot.exists() && userData) {
    //   setUserDocument(uid, {
    //     lastLogin: serverTimestamp(),
    //     signupMethods: arrayUnion('google'),
    //   });

    //   return idToken;
    // }

    // setUserDocument(uid, {
    //   email,
    //   lastLogin: serverTimestamp(),
    //   signupDate: serverTimestamp(),
    //   signupMethods: ['google'],
    //   playgroundThreadId,
    // });

    // if (
    //   !inviterReferralCode ||
    //   !inviterReferralCode?.length ||
    //   referralClaimedAtUTCHour === undefined
    // ) {
    //   return idToken;
    // }

    // await rewardReferral(
    //   inviterReferralCode,
    //   fingerprint,
    //   referralClaimedAtUTCHour,
    // );

    // return idToken;
  } catch (error) {
    throw error;
  }
}

export async function signInWithApple({
  fingerprint,
  playgroundThreadId,
  referralClaimedAtUTCHour,
  inviterReferralCode,
}: {
  playgroundThreadId: string;
  fingerprint: string;
  inviterReferralCode?: string;
  referralClaimedAtUTCHour?: number;
}) {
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

    await checkAndSetMissingReferralCodeForUser(uid, idToken, fingerprint);

    const userSnapshot = await getUserDocumentByUserId(uid);
    const userData = userSnapshot.data();

    if (userSnapshot.exists() && userData) {
      setUserDocument(uid, {
        email,
        lastLogin: serverTimestamp(),
        signupDate: userSnapshot.data()?.lastLogin || serverTimestamp(),
        signupMethods: userSnapshot.exists() ? arrayUnion('apple') : ['apple'],
        playgroundThreadId,
      });

      return idToken;
    }

    setUserDocument(uid, {
      email,
      lastLogin: serverTimestamp(),
      signupDate: userSnapshot.data()?.lastLogin || serverTimestamp(),
      signupMethods: userSnapshot.exists() ? arrayUnion('apple') : ['apple'],
      playgroundThreadId,
    });

    if (
      !inviterReferralCode ||
      !inviterReferralCode?.length ||
      referralClaimedAtUTCHour === undefined
    ) {
      return idToken;
    }

    await rewardReferral(
      inviterReferralCode,
      fingerprint,
      referralClaimedAtUTCHour,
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
