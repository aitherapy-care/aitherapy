import { Toaster } from 'react-hot-toast';

import { api } from '@ait-convex/_generated/api';
import { ConvexHttpClient } from 'convex/browser';

import { getUserDBFieldFromAdmin } from '@lib/firebase/admin/firestore';

import { AuthProvider } from '@providers/authProvider';
import { ConvexClientProvider } from '@providers/convexClientProvider';
import { ReferralStoreProvider } from '@providers/referralStoreProvider';
import { UIStoreProvider } from '@providers/uiStoreProvider';
import { UserStoreProvider } from '@providers/userStoreProvider';

import { getAuthenticatedUserData } from '@actions';

import Home from '@containers/Home';
import LandingPage from '@containers/LandingPage';
import SetPassword from '@containers/SetPassword';

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export default async function Root() {
  const { tokens, user } = await getAuthenticatedUserData();

  if (!tokens || !user || !user.email) {
    return (
      <UserStoreProvider>
        <ReferralStoreProvider>
          <Toaster />
          <LandingPage />
        </ReferralStoreProvider>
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

  const isUserPremium = await getUserDBFieldFromAdmin(
    user.uid,
    'isSubscriptionActive',
  );

  const userNameInFirestore = await getUserDBFieldFromAdmin(user.uid, 'name');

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
