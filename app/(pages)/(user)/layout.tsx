import { Toaster } from 'react-hot-toast';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getFirebaseAuth, getTokens, Tokens } from 'next-firebase-auth-edge';

import type { UserRecord } from 'firebase-admin/auth';

import { clientConfig, serverConfig } from '@lib/firebase';
import { getUserDBFieldFromAdmin } from '@lib/firebase/admin/firestore';

import { AuthProvider } from '@providers/authProvider';
import { ConvexClientProvider } from '@providers/convexClientProvider';
import { ReferralStoreProvider } from '@providers/referralStoreProvider';
import { UIStoreProvider } from '@providers/uiStoreProvider';
import { UserStoreProvider } from '@providers/userStoreProvider';

import UserTopbar from '@components/UserTopbar/UserTopbar';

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
