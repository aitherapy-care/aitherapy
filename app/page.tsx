import { cookies } from 'next/headers';
import { getFirebaseAuth, getTokens } from 'next-firebase-auth-edge';
import { UserRecord } from 'next-firebase-auth-edge/lib/auth/user-record';

import { clientConfig, serverConfig } from '@lib/firebase';

import Home from './Home';
import LandingPage from './LandingPage';
import Subscribe from './Subscribe';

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

  console.log('user.customClaims', user?.customClaims);

  if (!user) {
    return <LandingPage />;
  }

  if (!user.customClaims?.isSubscriber) {
    return <Subscribe userEmail={user.email as string} />;
  }

  return <Home user={user.toJSON() as UserRecord} />;
};

export default Root;
