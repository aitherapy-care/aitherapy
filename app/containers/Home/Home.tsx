"use server";

import { UserRecord } from 'next-firebase-auth-edge/lib/auth/user-record';

import { getUserDBFieldFromAdmin } from '@lib/firebase/admin/firestore';

import WelcomeAnimation from '@components/WelcomeAnimation';

import ChatView from './ChatView';
import HomeHeader from './HomeHeader';

type HomeProps = {
  user: UserRecord;
};

const Home = async ({ user }: HomeProps) => {
  const userNameInFirestore = (await getUserDBFieldFromAdmin(
    user.uid,
    'name',
  )) as string;
  return (
    <main className="flex h-screen w-screen flex-col items-center justify-between overflow-hidden bg-light-base px-2 sm:px-6">
      <HomeHeader user={user} />
      <WelcomeAnimation removeBackground />
      <ChatView
        uid={user.uid}
        userName={user.displayName || userNameInFirestore}
      />
    </main>
  );
};

export default Home;
