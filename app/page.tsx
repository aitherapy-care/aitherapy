import { Toaster } from 'react-hot-toast';

import { cookies } from 'next/headers';
import {
  getFirebaseAuth,
  getTokens,
  type Tokens,
} from 'next-firebase-auth-edge';

import { ConvexHttpClient } from 'convex/browser';
import type { UserRecord } from 'firebase-admin/auth';

import { clientConfig, serverConfig } from '@lib/firebase';
import { getUserDBFieldFromAdmin } from '@lib/firebase/admin/firestore';

import { AuthProvider } from '@providers/authProvider';
import { ConvexClientProvider } from '@providers/convexClientProvider';
import { ReferralStoreProvider } from '@providers/referralStoreProvider';
import { UserStoreProvider } from '@providers/userStoreProvider';

import Home from '@containers/Home';
import LandingPage from '@containers/LandingPage';
import SetPassword from '@containers/SetPassword';

import { api } from '@/convex/_generated/api';

async function getAuthenticatedUserData(): Promise<{
  user: UserRecord | null;
  tokens: Tokens | null;
}> {
  try {
    const tokens = await getTokens(await cookies(), {
      apiKey: clientConfig.apiKey,
      cookieName: serverConfig.cookieName,
      cookieSignatureKeys: serverConfig.cookieSignatureKeys,
      serviceAccount: serverConfig.serviceAccount,
    });

    if (!tokens) {
      return { tokens: null, user: null };
    }

    const { getUser } = getFirebaseAuth({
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

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export default async function Root() {
  const { tokens, user } = await getAuthenticatedUserData();

  if (!tokens) {
    return (
      <UserStoreProvider>
        <Toaster />
        <LandingPage />
      </UserStoreProvider>
    );
  }

  if (!user || !user.email) {
    return (
      <UserStoreProvider>
        <Toaster />
        <LandingPage />
      </UserStoreProvider>
    );
  }

  convex.setAuth(tokens?.token || '');
  const stats = await convex.query(api.stats.queryUserStats, {
    userId: user?.uid,
  });

  // for legacy users without a set password for their accounts
  if (!user.providerData[0]) {
    return <SetPassword userId={user.uid} email={user.email} />;
  }

  const isUserSubscriber = user.customClaims?.isSubscriber;

  const userNameInFirestore = (await getUserDBFieldFromAdmin(
    user.uid,
    'name',
  )) as string;

  return (
    <AuthProvider user={user} tokens={tokens}>
      <ConvexClientProvider>
        <UserStoreProvider messageCount={stats?.lastDayMessages || 0}>
          <ReferralStoreProvider>
            <Toaster />
            <Home
              user={user}
              isUserSubscriber={
                !!isUserSubscriber || !!tokens.decodedToken.isSubscriber
              }
              recordedUserName={userNameInFirestore}
            />
          </ReferralStoreProvider>
        </UserStoreProvider>
      </ConvexClientProvider>
    </AuthProvider>
  );
}
