'use client';
import { useCallback, useEffect, useRef, useState, useTransition } from 'react';

import { useSearchParams } from 'next/navigation';

import { getUserFingerprint } from '@utils';
import { Authenticated, useMutation, useQuery } from 'convex/react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import type { UserRecord } from 'firebase-admin/auth';

import { auth } from '@lib/firebase/auth';

import { useUserStore } from '@providers/userStoreProvider';

import Subscribe from '@containers/Subscribe';

import Spinner from '@components/Spinner';
import WelcomeAnimation from '@components/WelcomeAnimation';

import { MAX_ALLOWED_FREE_MESSAGE_COUNT } from '@config/freemium';

import ChatView from './ChatView';
import HomeHeader from './HomeHeader';
import { api } from '@/convex/_generated/api';

type HomeProps = {
  user: UserRecord;
  recordedUserName: string;
  isUserSubscriber: boolean;
};

const Home = ({ user, isUserSubscriber, recordedUserName }: HomeProps) => {
  const [showSubscribe, setShowSubscribe] = useState(false);
  const [subscriptionRequired, setSubscriptionRequired] = useState(false);
  const [isFirstSession, setIsFirstSession] = useState(false);

  const [isPending, startTransition] = useTransition();

  const welcomeAnimationShown = useRef(false);
  const isInitialLoad = useRef(true);

  const {
    playgroundThreadId,
    mainChatThreadId,
    setMainChatThreadId,
    setPlaygroundThreadId,
  } = useUserStore(state => state);

  const createOrGetThread = useMutation(api.chat.createOrGetUserThread);
  const usageStats = useQuery(api.stats.queryUserStats, { userId: user.uid });
  const referralCodeData = useQuery(api.referralCodes.getReferralCodeOfUser, {
    userId: user.uid,
  });
  const freePremiumData = useQuery(
    api.freePremiumDays.getFreePremiumDaysOfUser,
    { userId: user.uid },
  );
  const createReferralCode = useMutation(
    api.referralCodes.createUniqueReferralCode,
  );

  const searchParams = useSearchParams();
  const checkoutSuccess = searchParams.get('checkoutSuccess');
  const [showSpinner, setShowSpinner] = useState(checkoutSuccess === 'true');

  const getThreadIdAndSet = useCallback(async () => {
    const { threadId } = await createOrGetThread({ playgroundThreadId });
    setMainChatThreadId(threadId);
    setPlaygroundThreadId('');
  }, [
    createOrGetThread,
    playgroundThreadId,
    setMainChatThreadId,
    setPlaygroundThreadId,
  ]);

  const createMissingReferralCode = async () => {
    const fingerprint = await getUserFingerprint();
    createReferralCode({ fingerprint, userId: user.uid });
  };

  const checkUserSubscribed = async (
    maxAttempts: number,
    intervalMs: number,
  ) => {
    const currentUser = await new Promise<User | null>(resolve => {
      const unsubscribe = onAuthStateChanged(auth, user => {
        unsubscribe();
        resolve(user);
      });
    });

    if (!currentUser) {
      throw new Error('User is not authenticated');
    }

    return new Promise((resolve, reject) => {
      let attempts = 0;

      const checkDB = async () => {
        try {
          attempts++;

          await currentUser.getIdToken(true);
          const result = await currentUser.getIdTokenResult();

          if (result?.claims?.isSubscriber && window) {
            await fetch('/api/refresh-token', {
              method: 'POST',
              credentials: 'include',
            });

            window.history.replaceState(null, '', '/');
            window.location.reload();
            resolve(true);

            return;
          }

          if (attempts >= maxAttempts) {
            window.history.replaceState(null, '', '/');
            window.location.reload();
            resolve(false);
            return;
          }

          setTimeout(checkDB, intervalMs);
        } catch (error) {
          reject(error);
        }
      };

      checkDB();
    });
  };

  useEffect(() => {
    welcomeAnimationShown.current = true;

    if (!window.localStorage) return;

    window.localStorage.setItem('userLoggedIn', 'true');
  }, []);

  useEffect(() => {
    getThreadIdAndSet();
  }, [getThreadIdAndSet]);

  useEffect(() => {
    if (referralCodeData !== null) return;

    createMissingReferralCode();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [referralCodeData]);

  useEffect(() => {
    if (!checkoutSuccess) return;

    const updateSubscriberStatus = async () => {
      try {
        await checkUserSubscribed(15, 2000);
      } catch (err) {
        console.error('Error: ', err);
      } finally {
        setShowSpinner(false);
      }
    };

    updateSubscriberStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkoutSuccess]);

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
      isUserSubscriber ||
      (freePremiumData?.remainingFreePremiumDayCount ?? 0) > 0
    ) {
      setSubscriptionRequired(false);
      setShowSubscribe(false);
      return;
    }

    setSubscriptionRequired(true);

    if (freePremiumData?.expired) return;

    setShowSubscribe(true);
  }, [
    freePremiumData?.expired,
    freePremiumData?.remainingFreePremiumDayCount,
    isUserSubscriber,
    usageStats,
    usageStats?.lastDayMessages,
  ]);

  return (
    <>
      {showSpinner && <Spinner fullScreen isOverlay />}
      <main className="bg-light-base bg-chat-bg relative flex h-svh w-screen flex-col items-center justify-between overflow-hidden bg-cover bg-top bg-no-repeat px-2 sm:px-6 md:bg-center">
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
          userReferralCode={referralCodeData?.code || ''}
          remainingFreePremiumDayCount={
            freePremiumData?.remainingFreePremiumDayCount ?? 0
          }
          freePremiumExpired={!!freePremiumData?.expired}
        />
        {!welcomeAnimationShown.current && (
          <WelcomeAnimation removeBackground />
        )}
        {mainChatThreadId && !isPending ? (
          <Authenticated>
            <ChatView
              userName={recordedUserName || (user.displayName as string)}
              subscriptionRequired={subscriptionRequired}
              showSubscribe={showSubscribe}
              setShowSubscribe={setShowSubscribe}
              isUserSubscriber={isUserSubscriber}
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
