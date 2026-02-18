import { cookies } from 'next/headers';
import {
  getFirebaseAuth,
  getTokens,
  type Tokens,
} from 'next-firebase-auth-edge';

import type { UserRecord } from 'firebase-admin/auth';

import { clientConfig, serverConfig } from '@lib/firebase';
import { getUserDBFieldFromAdmin } from '@lib/firebase/admin/firestore';

import { ReferralStoreProvider } from '@providers/referralStoreProvider';
import { UIStoreProvider } from '@providers/uiStoreProvider';
import { UserStoreProvider } from '@providers/userStoreProvider';

import LandingPage from '@containers/LandingPage';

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

export default async function Root() {
  const { tokens, user } = await getAuthenticatedUserData();

  if (!tokens || !user || !user.email) {
    return <LandingPage />;
  }

  // for legacy users without a set password for their accounts
  if (!user.providerData[0]) {
    const SetPassword = (await import('./containers/SetPassword')).default;
    return <SetPassword userId={user.uid} email={user.email} />;
  }

  const { ConvexHttpClient } = await import('convex/browser');
  const { ConvexClientProvider } = await import(
    '@providers/convexClientProvider'
  );
  const { api } = await import('@ait-convex/_generated/api');
  const { AuthProvider } = await import('@providers/authProvider');
  const { Toaster } = await import('react-hot-toast');
  const Home = (await import('./containers/Home')).default;

  const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

  convex.setAuth(tokens?.token || '');
  const stats = await convex.query(api.stats.queryUserStats, {
    userId: user?.uid,
  });

  const isUserPremium = await getUserDBFieldFromAdmin(
    user.uid,
    'isSubscriptionActive',
  );

  const userNameInFirestore = await getUserDBFieldFromAdmin(user.uid, 'name');

  console.log('tokens :>> ', tokens);

  return (
    <AuthProvider user={user} tokens={tokens}>
      <ConvexClientProvider>
        <UserStoreProvider messageCount={stats?.lastDayMessages || 0}>
          <UIStoreProvider>
            <ReferralStoreProvider>
              <Toaster />
              <Home
                user={user}
                isUserSubscriber={!!isUserPremium}
                recordedUserName={userNameInFirestore}
              />
            </ReferralStoreProvider>
          </UIStoreProvider>
        </UserStoreProvider>
      </ConvexClientProvider>
    </AuthProvider>
  );
}
