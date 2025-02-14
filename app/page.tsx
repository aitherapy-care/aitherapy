import { cookies } from 'next/headers';
import { getFirebaseAuth, getTokens } from 'next-firebase-auth-edge';
import { UserRecord } from 'next-firebase-auth-edge/lib/auth/user-record';

import { UserStats, UserSummary } from '@ait-types/user';

import { clientConfig, serverConfig } from '@lib/firebase';
import { getUserDBFieldFromAdmin } from '@lib/firebase/admin/firestore';
import { CustomUserClaims } from '@lib/firebase/types';

import { UserStoreProvider } from '@providers/userStoreProvider';

import Home from '@containers/Home';
import LandingPage from '@containers/LandingPage';
import SetPassword from '@containers/SetPassword';
import Subscribe from '@containers/Subscribe';

import { MAX_ALLOWED_FREE_MESSAGE_COUNT } from '@config/freemium';

const getAuthCookieString = async () => {
  const authCookie = cookies().get(serverConfig.cookieName)?.value ?? '';

  return `${serverConfig.cookieName}=${authCookie}`;
};

export default async function Root() {
  // In Next.js 15 `cookies` function returns a Promise, so we need to precede it with `await` when bumping up Next.js version.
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

  // for legacy users without a set password for their accounts
  if (!user.providerData[0]) {
    return <SetPassword userId={user.uid} email={user.email} />;
  }

  const customClaims = user.customClaims as Partial<CustomUserClaims>;

  const authCookie = await getAuthCookieString();

  const statsApiRoute = `${process.env.NEXT_PUBLIC_APP_URL}/api/user/${user.uid}/get-stats`;
  const stats = (await fetch(statsApiRoute, {
    headers: { Cookie: authCookie },
  })
    .then(res => res.json())
    .catch(console.log)) as UserStats;

  if (
    !customClaims?.isSubscriber &&
    stats?.lastDayMessages >= MAX_ALLOWED_FREE_MESSAGE_COUNT
  ) {
    return (
      <Subscribe userEmail={user.email as string} usedAllFreeMessagesBefore />
    );
  }

  const userNameInFirestore = (await getUserDBFieldFromAdmin(
    user.uid,
    'name',
  )) as string;

  const getHistoryApiRoute = `${process.env.NEXT_PUBLIC_APP_URL}/api/user/${user.uid}/get-history`;
  const userSummaryData = (await fetch(getHistoryApiRoute, {
    headers: { Cookie: authCookie },
  }).then(res => res.json())) as UserSummary;
  const userHistory = userSummaryData?.userHistory;

  return (
    <UserStoreProvider messageCount={stats?.lastDayMessages || 0}>
      <Home
        user={user.toJSON() as UserRecord}
        isUserSubscriber={!!customClaims?.isSubscriber}
        recordedUserName={userNameInFirestore}
        userHistory={userHistory}
        authCookie={authCookie}
        todaysMessages={stats?.lastDayMessages}
      />
    </UserStoreProvider>
  );
}
