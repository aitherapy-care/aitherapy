import { cookies } from 'next/headers';
import { getFirebaseAuth,getTokens } from 'next-firebase-auth-edge';

import { clientConfig, serverConfig } from '@lib/firebase/config';

import Home from './Home';
import LandingPage from './LandingPage';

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

  const { getUser } = await getFirebaseAuth({
    apiKey: clientConfig.apiKey,
    serviceAccount: serverConfig.serviceAccount,
  });

  const user = await getUser(tokens.decodedToken.uid);

  return <Home />;
};

export default Root;
