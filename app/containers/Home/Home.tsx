'use client';
import { useCallback, useEffect, useRef, useState, useTransition } from 'react';

import { useSearchParams } from 'next/navigation';

import { Authenticated, useMutation, useQuery } from 'convex/react';
import { onSnapshot } from 'firebase/firestore';
import type { UserRecord } from 'firebase-admin/auth';

import { getUserDocumentReferenceByUserId } from '@lib/firebase/firestore';

import { getUserFingerprint } from '@utils';

import { useUserStore } from '@providers/userStoreProvider';

import { revalidateHome } from '@actions';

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
  const [isUserPremium, setIsUserPremium] = useState(isUserSubscriber);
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

  const hasFreePremiumDays =
    (freePremiumData?.remainingFreePremiumDayCount ?? 0) > 0;

  const searchParams = useSearchParams();
  const checkoutParam = searchParams.get('checkout');

  const [showSpinner, setShowSpinner] = useState(checkoutParam === 'success');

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

  useEffect(() => {
    console.log('effect called');
    const userDocReference = getUserDocumentReferenceByUserId(user.uid);

    const unsubscribe = onSnapshot(userDocReference, docSnapshot => {
      const data = docSnapshot.data();

      console.log(`in snapshot with data: ${JSON.stringify(data)}`);
      console.log('isUserSubscriber :>> ', isUserSubscriber);

      if (!data) return;

      if (isUserPremium !== data.isSubscriptionActive) {
        console.log('calling set state... current state: ', isUserPremium);
        setIsUserPremium(data.isSubscriptionActive);
        console.log('set state called xx');

        try {
          console.log('revalidating cache');
          revalidateHome();
        } catch (error) {
          console.error('Error revalidating:', error);
        }
      }

      if (data.isSubscriptionActive) {
        console.log('getting rid of spinner');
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
    if (referralCodeData !== null) return;

    createMissingReferralCode();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [referralCodeData]);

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
      isUserPremium ||
      hasFreePremiumDays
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
    hasFreePremiumDays,
    isUserPremium,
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
          isSubscriber={isUserPremium}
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
              isUserSubscriber={isUserPremium}
              threadId={mainChatThreadId}
              isFirstSession={isFirstSession}
              hasFreePremiumDays={hasFreePremiumDays}
            />
          </Authenticated>
        ) : null}
      </main>
    </>
  );
};

export default Home;
