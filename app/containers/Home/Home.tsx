'use client';

import { UserRecord } from 'next-firebase-auth-edge/lib/auth/user-record';

import { useUserStore } from '@providers/userStoreProvider';

import Subscribe from '@containers/Subscribe';

import WelcomeAnimation from '@components/WelcomeAnimation';

import { MAX_ALLOWED_FREE_MESSAGE_COUNT } from '@config/freemium';

import ChatView from './ChatView';
import HomeHeader from './HomeHeader';

type HomeProps = {
  user: UserRecord;
  recordedUserName: string;
  isUserSubscriber: boolean;
  userHistory: string;
};

const Home = ({
  user,
  isUserSubscriber,
  userHistory,
  recordedUserName,
}: HomeProps) => {
  const todaysMessagesInStore = useUserStore(state => state.todaysMessages);

  const subscriptionRequired =
    todaysMessagesInStore >= MAX_ALLOWED_FREE_MESSAGE_COUNT &&
    !isUserSubscriber;

  return (
    <>
      <main className="flex h-[100svh] w-screen flex-col items-center justify-between overflow-hidden bg-light-base px-2 sm:px-6">
        {subscriptionRequired && (
          <Subscribe
            userEmail={user.email as string}
            usedAllFreeMessagesBefore={false}
          />
        )}
        <HomeHeader user={user} />
        <WelcomeAnimation removeBackground />
        <ChatView
          uid={user.uid}
          userName={user.displayName || recordedUserName}
          userHistory={userHistory}
        />
      </main>
    </>
  );
};

export default Home;
