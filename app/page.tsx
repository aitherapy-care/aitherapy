import { cookies } from 'next/headers';
import {
  getFirebaseAuth,
  getTokens,
  type Tokens,
} from 'next-firebase-auth-edge';

import type { UserRecord } from 'firebase-admin/auth';

import { UserStats } from '@ait-types/user';

import { clientConfig, serverConfig } from '@lib/firebase';
import { getUserDBFieldFromAdmin } from '@lib/firebase/admin/firestore';

import { AuthProvider } from '@providers/authProvider';
import { ConvexClientProvider } from '@providers/convexClientProvider';
import { UserStoreProvider } from '@providers/userStoreProvider';

import Home from '@containers/Home';
import LandingPage from '@containers/LandingPage';
import SetPassword from '@containers/SetPassword';

const getAuthCookieString = async () => {
  const authCookie = cookies().get(serverConfig.cookieName)?.value ?? '';

  return `${serverConfig.cookieName}=${authCookie}`;
};

async function getAuthenticatedUserData(): Promise<{
  user: UserRecord | null;
  tokens: Tokens | null;
}> {
  try {
    // In Next.js 15 `cookies` function returns a Promise, so we need to precede it with `await` when bumping up Next.js version.
    const tokens = await getTokens(cookies(), {
      apiKey: clientConfig.apiKey,
      cookieName: serverConfig.cookieName,
      cookieSignatureKeys: serverConfig.cookieSignatureKeys,
      serviceAccount: serverConfig.serviceAccount,
    });

    if (!tokens) {
      return { tokens: null, user: null };
    }

    const { getUser, getUserByEmail } = getFirebaseAuth({
      apiKey: clientConfig.apiKey,
      serviceAccount: serverConfig.serviceAccount,
    });
    
    const userRecord = await getUser(tokens.decodedToken.uid);

    const user = userRecord?.toJSON() as UserRecord;

    return {
      tokens,
      user,
    };
  } catch (error) {
    console.error(error);
  }

  return { tokens: null, user: null };
}

export default async function Root() {
  const { tokens, user } = await getAuthenticatedUserData();

  if (!tokens) {
    return <LandingPage />;
  }

  if (!user || !user.email) {
    return <LandingPage />;
  }

  // for legacy users without a set password for their accounts
  if (!user.providerData[0]) {
    return <SetPassword userId={user.uid} email={user.email} />;
  }

  const isUserSubscriber = user.customClaims?.isSubscriber;

  console.log('user :>> ', user);
  console.log('tokens.decodedToken :>> ', tokens.decodedToken);

  const authCookie = await getAuthCookieString();

  const statsApiRoute = `${process.env.NEXT_PUBLIC_APP_URL}/api/user/${user.uid}/get-stats`;
  const stats = (await fetch(statsApiRoute, {
    headers: { Cookie: authCookie },
  })
    .then(res => res.json())
    .catch(console.log)) as UserStats;

  const userNameInFirestore = (await getUserDBFieldFromAdmin(
    user.uid,
    'name',
  )) as string;

  return (
    <AuthProvider user={user} tokens={tokens}>
      <ConvexClientProvider>
        <UserStoreProvider messageCount={stats?.lastDayMessages || 0}>
          <Home
            user={user}
            isUserSubscriber={
              !!isUserSubscriber || !!tokens.decodedToken.isSubscriber
            }
            recordedUserName={userNameInFirestore}
          />
        </UserStoreProvider>
      </ConvexClientProvider>
    </AuthProvider>
  );
}
