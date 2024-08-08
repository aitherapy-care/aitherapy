import { cookies } from 'next/headers';
import { getFirebaseAuth, getTokens } from 'next-firebase-auth-edge';
import { UserRecord } from 'next-firebase-auth-edge/lib/auth/user-record';

import Home from '@containers/Home';
import LandingPage from '@containers/LandingPage';
import SetPassword from '@containers/SetPassword';
import Subscribe from '@containers/Subscribe';

import { clientConfig, serverConfig } from '@lib/firebase';
import { CustomUserClaims } from '@lib/firebase/types';

const Root = async () => {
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

  if (!customClaims?.isSubscriber) {
    return <Subscribe userEmail={user.email as string} />;
  }

  const authProviders = customClaims?.authProviders;

  const shouldSetPassword =
    !authProviders?.includes('google.com') &&
    authProviders?.includes('password') &&
    !user.customClaims?.isPasswordSet;

  if (shouldSetPassword) {
    return <SetPassword email={user.email} userId={user.uid} />;
  }

  return <Home user={user.toJSON() as UserRecord} />;
};

export default Root;
