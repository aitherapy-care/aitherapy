import { cookies } from 'next/headers';
import { getFirebaseAuth, getTokens } from 'next-firebase-auth-edge';
import { UserRecord } from 'next-firebase-auth-edge/lib/auth/user-record';

import Home from '@containers/Home';
import LandingPage from '@containers/LandingPage';
import SetPassword from '@containers/SetPassword';
import Subscribe from '@containers/Subscribe';

import { clientConfig, serverConfig } from '@lib/firebase';
import { CustomUserClaims } from '@lib/firebase/types';

import { MAX_ALLOWED_FREE_MESSAGE_COUNT } from './config/freemium';

export default async function Root() {
  const tokens = await getTokens(cookies(), {
    apiKey: clientConfig.apiKey,
    cookieName: serverConfig.cookieName,
    cookieSignatureKeys: serverConfig.cookieSignatureKeys,
    serviceAccount: serverConfig.serviceAccount,
  });

  if (!tokens) {
    return <LandingPage />;
  }

  const { getUser } = getFirebaseAuth({
    apiKey: clientConfig.apiKey,
    serviceAccount: serverConfig.serviceAccount,
  });

  const user = await getUser(tokens.decodedToken.uid);

  if (!user || !user.email) {
    return <LandingPage />;
  }

  const customClaims = user.customClaims as Partial<CustomUserClaims>;

  const statsApiRoute = `${process.env.NEXT_PUBLIC_APP_URL}/api/user/${user.uid}/get-stats`;
  const stats = await fetch(statsApiRoute).then(res => res.json());
  console.log('stats', stats);

  // if (
  //   !customClaims?.isSubscriber &&
  //   stats.lastDayMessages >= MAX_ALLOWED_FREE_MESSAGE_COUNT
  // ) {
  //   return <Subscribe userEmail={user.email as string} />;
  // }

  const authProviders = customClaims?.authProviders;

  const shouldSetPassword =
    !authProviders?.includes('google.com') &&
    authProviders?.includes('password') &&
    !user.customClaims?.isPasswordSet;

  if (shouldSetPassword) {
    return <SetPassword email={user.email} userId={user.uid} />;
  }

  return <Home user={user.toJSON() as UserRecord} isUserSubscriber={!!(customClaims?.isSubscriber)} />;
}
