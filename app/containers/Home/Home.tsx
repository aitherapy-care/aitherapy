"use server";

import { UserRecord } from 'next-firebase-auth-edge/lib/auth/user-record';

import { getUserDBFieldFromAdmin } from '@lib/firebase/admin/firestore';
import dbConnect from '@lib/mongoose/dbConnect';
import Summary from '@lib/mongoose/models/Summary';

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

  await dbConnect();
  const userSummary = await Summary.findOne({ uid: user.uid }).exec();

  return (
    <main className="flex h-screen w-screen flex-col items-center justify-between overflow-hidden bg-light-base px-2 sm:px-6">
      <HomeHeader user={user} />
      <WelcomeAnimation removeBackground />
      <ChatView
        uid={user.uid}
        userName={user.displayName || userNameInFirestore}
        userHistory={userSummary?.summary}
      />
    </main>
  );
};

export default Home;
