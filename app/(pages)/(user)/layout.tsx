import { Toaster } from 'react-hot-toast';

import { redirect } from 'next/navigation';

import { getUserDBFieldFromAdmin } from '@lib/firebase/admin/firestore';

import { AuthProvider } from '@providers/authProvider';
import { ConvexClientProvider } from '@providers/convexClientProvider';
import { ReferralStoreProvider } from '@providers/referralStoreProvider';
import { UIStoreProvider } from '@providers/uiStoreProvider';
import { UserStoreProvider } from '@providers/userStoreProvider';

import { getAuthenticatedUserData } from '@actions';

import UserTopbar from '@components/UserTopbar/UserTopbar';

export default async function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { tokens, user } = await getAuthenticatedUserData();

  if (!tokens || !user) redirect('/');

  const isUserPremium = await getUserDBFieldFromAdmin(
    user.uid,
    'isSubscriptionActive',
  );
  const userName = await getUserDBFieldFromAdmin(user.uid, 'name');

  return (
    <AuthProvider user={user} tokens={tokens}>
      <ConvexClientProvider>
        <UserStoreProvider>
          <ReferralStoreProvider>
            <UIStoreProvider>
              <Toaster />
              <UserTopbar
                user={user}
                isSubscriber={isUserPremium}
                recordedUserName={userName}
              />
              <main className="bg-light-base p-global-x-sm mt-[72px] flex min-h-[calc(100dvh-88px)] w-screen flex-col md:mt-[88px] lg:px-16">
                {children}
              </main>
            </UIStoreProvider>
          </ReferralStoreProvider>
        </UserStoreProvider>
      </ConvexClientProvider>
    </AuthProvider>
  );
}
