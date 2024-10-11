'use server';

import { UserRecord } from 'next-firebase-auth-edge/lib/auth/user-record';

import { getUserDBFieldFromAdmin } from '@lib/firebase/admin/firestore';

import WelcomeAnimation from '@components/WelcomeAnimation';

import ChatView from './ChatView';
import HomeHeader from './HomeHeader';

type HomeProps = {
  user: UserRecord;
  isUserSubscriber: boolean;
};

const Home = async ({ user, isUserSubscriber }: HomeProps) => {
  const userNameInFirestore = (await getUserDBFieldFromAdmin(
    user.uid,
    'name',
  )) as string;

  const userSummaryData = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL}/api/user/${user.uid}/get-history`,
  ).then(res => res.json());
  const userHistory = userSummaryData?.userHistory;

  const statsApiRoute = `${process.env.NEXT_PUBLIC_APP_URL}/api/user/${user.uid}/get-stats`;
  const stats = await fetch(statsApiRoute).then(res => res.json());

  return (
    <main className="flex h-[100svh] w-screen flex-col items-center justify-between overflow-hidden bg-light-base px-2 sm:px-6">
      <HomeHeader user={user} />
      <WelcomeAnimation removeBackground />
      <ChatView
        lastDayMessages={stats?.lastDayMessages}
        uid={user.uid}
        userName={user.displayName || userNameInFirestore}
        userEmail={user.email || ''}
        userHistory={userHistory}
        isUserSubscriber={isUserSubscriber}
      />
    </main>
  );
};

export default Home;
