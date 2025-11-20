'use client';

import {
  type Dispatch,
  type SetStateAction,
  useEffect,
  useRef,
  useState,
} from 'react';

import Link from 'next/link';

import { api } from '@ait-convex/_generated/api';
import { toUIMessages, useThreadMessages } from '@convex-dev/agent/react';
import { useMutation } from 'convex/react';
import type { VListHandle } from 'virtua';

import useScreenSize from '@hooks/useScreenSize';
import useVirtualKeyboard from '@hooks/useVirtualKeyboard';

import { Input } from '@components/Chat';
import VirtualizedMessageList from '@components/VirtualizedMessageList/VirtualizedMessageList';

import styles from './Home.module.css';

type ChatViewProps = {
  userName: string;
  subscriptionRequired: boolean;
  showSubscribe: boolean;
  setShowSubscribe: Dispatch<SetStateAction<boolean>>;
  threadId: string;
  isUserSubscriber: boolean;
  isFirstSession: boolean;
  hasFreePremiumDays: boolean;
};

const FIFTEEN_MINUTES_IN_MILLISECONDS = 900_000;
const messageCountPerPage = 20;
const freemiumMessageCount = 3 + 1; // add 1 to get an extra message to blur for freemium users

export default function ChatView({
  userName,
  subscriptionRequired,
  showSubscribe,
  setShowSubscribe,
  threadId,
  isUserSubscriber,
  isFirstSession,
  hasFreePremiumDays,
}: ChatViewProps) {
  const [isAgentReplying, setIsAgentReplying] = useState(false);
  const [sessionMessageCount, setSessionMessageCount] =
    useState(freemiumMessageCount);

  // element references
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messageListRef = useRef<VListHandle>(null);
  // behaviour tracking
  const isInitialLoadRef = useRef(true);

  const userTimezoneOffset = new Date().getTimezoneOffset() / 60;
  const userLanguage = navigator.language || 'en-US';

  const isVirtualKeyboardOpen = useVirtualKeyboard();
  const screenSize = useScreenSize();

  const isSmallScreen = screenSize.width < 768;

  const sendMessage = useMutation(api.chat.sendMessage);
  const hasPremiumAccess = isUserSubscriber || hasFreePremiumDays;

  const { isLoading, loadMore, status, results } = useThreadMessages(
    api.chat.listChatMessages,
    { threadId },
    {
      initialNumItems:
        hasPremiumAccess || isFirstSession
          ? messageCountPerPage
          : sessionMessageCount,
      stream: true,
    },
  );

  const uiMessages = toUIMessages(results);
  const userMessageLength = uiMessages.filter(
    msg => msg.role === 'user',
  ).length;

  const handleMessageSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (subscriptionRequired || !event.currentTarget.textContent?.trim().length)
      return;

    event.preventDefault();

    // Increment by 2 to account for both user message and expected assistant response
    if (!hasPremiumAccess) {
      setSessionMessageCount(prev => prev + 2);
    }

    setIsAgentReplying(true);
    sendMessage({
      message: event.currentTarget.textContent.trim(),
      threadId: threadId,
      userName,
      userTimezoneOffset,
      userLanguage,
    });

    if (inputRef.current) {
      if (isSmallScreen) {
        inputRef.current.style.height = '50px';
      } else {
        inputRef.current.style.height = '64px';
      }
    }
  };

  // Update the query when sessionMessageCount changes for non-subscribers
  useEffect(() => {
    if (hasPremiumAccess) return;

    if (sessionMessageCount >= freemiumMessageCount) {
      loadMore(sessionMessageCount - uiMessages.length);
    }
  }, [sessionMessageCount, loadMore, uiMessages.length, hasPremiumAccess]);

  useEffect(() => {
    if (!inputRef.current) return;

    if (showSubscribe) {
      inputRef.current.blur();
      return;
    }

    inputRef.current.focus();
  }, [showSubscribe]);

  const lastMessage = uiMessages.at(-1);

  // get a greeting message
  useEffect(() => {
    if (status === 'LoadingFirstPage' || !isInitialLoadRef.current) {
      return;
    }

    if (inputRef.current) {
      inputRef.current.focus();
    }

    const shouldSendGreeting =
      !lastMessage ||
      (lastMessage._creationTime &&
        Date.now() >=
          new Date(lastMessage._creationTime).getTime() +
            FIFTEEN_MINUTES_IN_MILLISECONDS);

    if (shouldSendGreeting && !subscriptionRequired) {
      setIsAgentReplying(true);
      sendMessage({
        threadId,
        message: '',
        userName,
        userTimezoneOffset,
        isFirstSession,
        userLanguage,
      });
    }

    isInitialLoadRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, lastMessage]);

  useEffect(() => {
    if (
      lastMessage?.status !== 'pending' &&
      inputRef.current &&
      messageListRef.current
    ) {
      setIsAgentReplying(false);
      inputRef.current.focus();
      messageListRef.current.scrollToIndex(uiMessages.length - 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastMessage?.status]);

  const showUnlockHistory =
    !hasPremiumAccess &&
    !isFirstSession &&
    uiMessages.length > freemiumMessageCount - 1;

  const canLoadMoreMessages = status === 'CanLoadMore' && hasPremiumAccess;

  const showIndicator = isAgentReplying || results.at(-1)?.status === 'pending';

  return (
    <>
      <section
        className={`${styles.customScrollbar} relative mt-20 flex h-full w-full flex-1 flex-col items-center gap-y-5 overflow-x-hidden overflow-y-auto [&>*:first-child]:mt-auto`}
      >
        <VirtualizedMessageList
          canLoadMore={canLoadMoreMessages}
          data={uiMessages}
          isLoading={isLoading}
          loadMore={loadMore}
          setShowSubscribe={setShowSubscribe}
          showSubscribe={showSubscribe}
          showUnlockHistory={showUnlockHistory}
          ref={messageListRef}
        />
      </section>
      <section className="3xl:w-[45vw] mb-4 flex max-h-[20vh] w-full flex-col items-center justify-center gap-4 pt-1 sm:px-16 md:px-20 lg:w-[60vw]">
        {showIndicator ? (
          <span className="loading loading-dots loading-sm text-primary self-start"></span>
        ) : null}
        {subscriptionRequired ? (
          <button
            className="btn btn-primary btn-lg rounded-full text-xl text-white"
            onClick={() => setShowSubscribe(true)}
          >
            Get Unlimited Messaging!
          </button>
        ) : (
          <>
            <Input
              onSubmit={handleMessageSubmit}
              ref={inputRef}
              showAnimatedPlaceholder={userMessageLength < 1}
              isDisabled={
                subscriptionRequired ||
                showIndicator ||
                status === 'LoadingFirstPage'
              }
            />
            {!isVirtualKeyboardOpen ? (
              <p
                className={`text-[10px] ${isFirstSession ? 'text-slate-500' : 'text-slate-400'} text-center`}
              >
                Aitherapy uses{' '}
                <Link className="underline" href="/how-aitherapy-works">
                  CBT techniques
                </Link>{' '}
                to help you manage thoughts and emotions. Your chats are private
                and protected with{' '}
                <Link className="underline" href="/data-privacy">
                  HIPAA safeguards
                </Link>
                .
              </p>
            ) : null}
          </>
        )}
      </section>
    </>
  );
}
