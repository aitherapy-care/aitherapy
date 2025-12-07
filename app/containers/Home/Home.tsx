'use client';
import { useCallback, useEffect, useRef, useState, useTransition } from 'react';

import { useSearchParams } from 'next/navigation';

import { api } from '@ait-convex/_generated/api';
import { Authenticated, useMutation, useQuery } from 'convex/react';
import { onSnapshot } from 'firebase/firestore';
import type { UserRecord } from 'firebase-admin/auth';

import { getUserDocumentReferenceByUserId } from '@lib/firebase/firestore';

import { useUIStore } from '@providers/uiStoreProvider';
import { useUserStore } from '@providers/userStoreProvider';

import { revalidateHome } from '@actions';

import Subscribe from '@containers/Subscribe';

import Spinner from '@components/Spinner';
import UserTopbar from '@components/UserTopbar/UserTopbar';
import WelcomeAnimation from '@components/WelcomeAnimation';

import { MAX_ALLOWED_FREE_MESSAGE_COUNT } from '@config/freemium';

import ChatView from './ChatView';

type HomeProps = {
  user: UserRecord;
  recordedUserName: string;
  isUserSubscriber: boolean;
};

const Home = ({ user, isUserSubscriber, recordedUserName }: HomeProps) => {
  const [isUserPremium, setIsUserPremium] = useState(isUserSubscriber);
  const [subscriptionRequired, setSubscriptionRequired] = useState(false);
  const [isFirstSession, setIsFirstSession] = useState(false);

  const [isPending, startTransition] = useTransition();

  const welcomeAnimationShown = useRef(false);
  const isInitialLoad = useRef(true);

  const { isSubscribeOverlayVisible, setIsSubscribeOverlayVisible } =
    useUIStore(state => state);

  const {
    playgroundThreadId,
    mainChatThreadId,
    setMainChatThreadId,
    setPlaygroundThreadId,
  } = useUserStore(state => state);

  const createOrGetThread = useMutation(api.v2.chat.createOrGetUserThread);
  const usageStats = useQuery(api.stats.queryUserStats, { userId: user.uid });

  const searchParams = useSearchParams();
  const checkoutParam = searchParams.get('checkout');

  const [showSpinner, setShowSpinner] = useState(checkoutParam === 'success');

  const userTimezoneOffset = new Date().getTimezoneOffset() / 60;
  const userLanguage = navigator.language || 'en-US';

  const getThreadIdAndSet = useCallback(async () => {
    const { threadId } = await createOrGetThread({
      playgroundThreadId,
      userTimezoneOffset,
      userLanguage,
      userName: recordedUserName || (user.displayName as string),
    });
    setMainChatThreadId(threadId);
    setPlaygroundThreadId('');
  }, [
    createOrGetThread,
    playgroundThreadId,
    recordedUserName,
    setMainChatThreadId,
    setPlaygroundThreadId,
    user.displayName,
    userLanguage,
    userTimezoneOffset,
  ]);

  useEffect(() => {
    const userDocReference = getUserDocumentReferenceByUserId(user.uid);

    const unsubscribe = onSnapshot(userDocReference, docSnapshot => {
      const data = docSnapshot.data();

      if (!data) return;

      if (isUserPremium !== !!data.isSubscriptionActive) {
        setIsUserPremium(data.isSubscriptionActive);

        try {
          revalidateHome();
        } catch (error) {
          console.error('Error revalidating:', error);
        }
      }

      if (data.isSubscriptionActive) {
        setShowSpinner(false);
        window.history.replaceState(null, '', '/');
      }
    });

    return () => unsubscribe();
  }, [isUserPremium, isUserSubscriber, user.uid]);

  useEffect(() => {
    welcomeAnimationShown.current = true;

    if (!window.localStorage) return;

    window.localStorage.setItem('userLoggedIn', 'true');
  }, []);

  useEffect(() => {
    getThreadIdAndSet();
  }, [getThreadIdAndSet]);

  useEffect(() => {
    if (!usageStats) return;

    if (
      (usageStats.totalMessages < 2 ||
        (usageStats.totalMessages < 6 && usageStats.playgroundMessages)) &&
      isInitialLoad.current
    ) {
      startTransition(() => {
        setIsFirstSession(true);
      });
    }

    isInitialLoad.current = false;

    if (
      usageStats.lastDayMessages < MAX_ALLOWED_FREE_MESSAGE_COUNT ||
      isUserPremium
    ) {
      setSubscriptionRequired(false);
      setIsSubscribeOverlayVisible(false);
      return;
    }

    setSubscriptionRequired(true);
    setIsSubscribeOverlayVisible(true);
  }, [
    isUserPremium,
    setIsSubscribeOverlayVisible,
    usageStats,
    usageStats?.lastDayMessages,
  ]);

  return (
    <>
      {showSpinner && <Spinner fullScreen isOverlay />}
      <main className="bg-light-base bg-chat-bg relative flex h-svh w-screen flex-col items-center justify-between overflow-hidden bg-cover bg-top bg-no-repeat px-2 sm:px-6 md:bg-center">
        {subscriptionRequired && isSubscribeOverlayVisible ? (
          <Subscribe
            userEmail={user.email as string}
            userId={user.uid}
            usedAllFreeMessagesBefore
          />
        ) : null}
        {isSubscribeOverlayVisible && !subscriptionRequired ? (
          <Subscribe
            userEmail={user.email as string}
            userId={user.uid}
            usedAllFreeMessagesBefore={false}
            isUserInitiated
          />
        ) : null}
        <UserTopbar
          user={user}
          isSubscriber={isUserPremium}
          recordedUserName={recordedUserName}
        />
        {!welcomeAnimationShown.current && (
          <WelcomeAnimation removeBackground />
        )}
        {mainChatThreadId && !isPending ? (
          <Authenticated>
            <ChatView
              subscriptionRequired={subscriptionRequired}
              isUserSubscriber={isUserPremium}
              threadId={mainChatThreadId}
              isFirstSession={isFirstSession}
            />
          </Authenticated>
        ) : null}
      </main>
    </>
  );
};

export default Home;
