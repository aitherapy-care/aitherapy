'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

import { useSearchParams } from 'next/navigation';
import { UserRecord } from 'next-firebase-auth-edge/lib/auth/user-record';

import Loading from '@app/loading';

import { getUserDocumentByUserId } from '@lib/firebase/firestore';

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
  authCookie: string;
  todaysMessages: number;
};

const Home = ({
  user,
  isUserSubscriber,
  userHistory,
  recordedUserName,
  authCookie,
  todaysMessages,
}: HomeProps) => {
  const { todaysMessages: todaysMessagesInStore, setTodaysMessages } =
    useUserStore(state => state);

  const searchParams = useSearchParams();
  const checkoutSuccess = searchParams.get('checkoutSuccess');

  const subscribeShown = useRef(false);

  const [showSubscribe, setShowSubscribe] = useState(false);
  const [showSpinner, setShowSpinner] = useState(checkoutSuccess === 'true');
  const [subscriptionRequired, setSubscriptionRequired] = useState(false);

  const checkUserSubscribed = () => {
    getUserDocumentByUserId(user.uid).then(doc => {
      const userData = doc.data();

      if (userData?.isSubscriptionActive && window) {
        setShowSpinner(false);
        window.history.replaceState(null, '', '/');

        return;
      }

      setTimeout(checkUserSubscribed, 1000);
    });
  };

  useEffect(() => {
    if (!showSubscribe) return;

    subscribeShown.current = true;
  }, [showSubscribe]);

  useEffect(() => {
    setTodaysMessages(todaysMessages);
  }, [setTodaysMessages, todaysMessages]);

  useEffect(() => {
    if (checkoutSuccess === 'true') {
      checkUserSubscribed();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkoutSuccess]);

  useEffect(() => {
    if (
      todaysMessagesInStore < MAX_ALLOWED_FREE_MESSAGE_COUNT ||
      isUserSubscriber
    )
      return;

    setSubscriptionRequired(true);
    setShowSubscribe(true);
  }, [isUserSubscriber, todaysMessagesInStore]);

  return (
    <>
      <main className="relative flex h-svh w-screen flex-col items-center justify-between overflow-hidden bg-light-base bg-chat-bg bg-cover bg-top bg-no-repeat px-2 sm:px-6 md:bg-center">
        {showSpinner && <Loading />}
        {subscriptionRequired && showSubscribe ? (
          <Subscribe
            userEmail={user.email as string}
            userId={user.uid}
            usedAllFreeMessagesBefore
            setShowSubscribe={setShowSubscribe}
          />
        ) : null}
        {showSubscribe && !subscriptionRequired ? (
          <Subscribe
            userEmail={user.email as string}
            userId={user.uid}
            usedAllFreeMessagesBefore={false}
            isUserInitiated
            setShowSubscribe={setShowSubscribe}
          />
        ) : null}
        <HomeHeader
          user={user}
          isSubscriber={isUserSubscriber}
          setShowSubscribe={setShowSubscribe}
          recordedUserName={recordedUserName}
        />
        {!subscribeShown.current && <WelcomeAnimation removeBackground />}
        <ChatView
          uid={user.uid}
          userName={recordedUserName || (user.displayName as string)}
          userHistory={userHistory}
          authCookie={authCookie}
          subscriptionRequired={subscriptionRequired}
          setShowSubscribe={setShowSubscribe}
          isSubscriber={isUserSubscriber}
        />
      </main>
    </>
  );
};

export default Home;
