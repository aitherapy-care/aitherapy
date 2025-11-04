'use client';

import {
  type Dispatch,
  Fragment,
  type SetStateAction,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import Link from 'next/link';

import { api } from '@ait-convex/_generated/api';
import { toUIMessages, useThreadMessages } from '@convex-dev/agent/react';
import { useMutation } from 'convex/react';

import { formatDate } from '@utils';

import useVirtualKeyboard from '@hooks/useVirtualKeyboard';

import { ChatMessage, Input } from '@components/Chat';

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
  const [visibleDate, setVisibleDate] = useState('');
  const [isDateVisible, setIsDateVisible] = useState(false);

  // element references
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messageAreaRef = useRef<HTMLElement>(null);
  const topSentinelRef = useRef<HTMLDivElement>(null);
  const bottomSentinelRef = useRef<HTMLDivElement>(null);
  const firstMessageRef = useRef<HTMLElement>(null);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // behaviour tracking
  const previousScrollHeightRef = useRef(0);
  const isLoadingMoreRef = useRef(false);
  const isUserScrollingRef = useRef(false);
  const isInitialLoadRef = useRef(true);

  const userTimezoneOffset = new Date().getTimezoneOffset() / 60;
  const userLanguage = navigator.language || 'en-US';

  const isVirtualKeyboardOpen = useVirtualKeyboard();

  const sendMessage = useMutation(api.chat.sendMessage);
  const hasPremiumAccess = isUserSubscriber || hasFreePremiumDays;

  const { isLoading, loadMore, results, status } = useThreadMessages(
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
      inputRef.current.style.height = '64px';
    }
  };

  const mapMessagesToUI = (showUnlockHistory: boolean) =>
    uiMessages.map((message, idx) => {
      if ((showUnlockHistory && idx === 0) || !message._creationTime) return;

      const addDayIndicator =
        idx === 0 ||
        (uiMessages[idx - 1] &&
          new Date(message._creationTime).getDay() !==
            new Date(uiMessages[idx - 1]._creationTime).getDay());

      if (!addDayIndicator) {
        return (
          <ChatMessage
            key={message.id}
            message={message}
            data-message-id={message.id}
          />
        );
      }

      const formattedDate = formatDate(new Date(message._creationTime));

      return (
        <Fragment key={`${formattedDate}-indicator-container`}>
          <div
            key={`${formattedDate}-indicator`}
            className="max-w-fit self-center rounded-full bg-neutral-50 px-3 py-1 text-xs font-semibold text-neutral-700 backdrop-blur-xs transition-opacity duration-300 md:text-sm"
          >
            {formattedDate}
          </div>
          <ChatMessage
            key={message.id}
            message={message}
            data-message-id={message.id}
          />
        </Fragment>
      );
    });

  const handleScroll = () => {
    if (!messageAreaRef.current) return;

    isUserScrollingRef.current = true;

    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    scrollTimeoutRef.current = setTimeout(() => {
      setIsDateVisible(false);
    }, 1500);

    const container = messageAreaRef.current;
    const containerRect = container.getBoundingClientRect();
    const messageElements = container.querySelectorAll('[data-message-id]');

    let topVisibleMessageId: string | undefined;

    for (const messageElement of Array.from(messageElements)) {
      const messageRect = messageElement.getBoundingClientRect();
      if (
        messageRect.bottom > containerRect.top &&
        messageRect.top < containerRect.bottom
      ) {
        topVisibleMessageId = (messageElement as HTMLElement).dataset.messageId;
        break;
      }
    }

    if (topVisibleMessageId) {
      const message = uiMessages.find(m => m.id === topVisibleMessageId);
      if (message?._creationTime) {
        const newDate = formatDate(new Date(message._creationTime));
        setVisibleDate(newDate);
        setIsDateVisible(true);
      }
    }
  };

  const scrollToBottom = (behavior?: ScrollBehavior) => {
    if (bottomSentinelRef.current) {
      bottomSentinelRef.current.scrollIntoView({
        behavior: behavior || 'smooth',
      });
    }
  };

  const handleLoadMore = useCallback(async () => {
    if (
      !hasPremiumAccess ||
      status !== 'CanLoadMore' ||
      isLoadingMoreRef.current
    )
      return;

    isLoadingMoreRef.current = true;

    if (messageAreaRef.current) {
      previousScrollHeightRef.current = messageAreaRef.current.scrollHeight;
    }

    loadMore(messageCountPerPage);
    isLoadingMoreRef.current = false;
  }, [hasPremiumAccess, loadMore, status]);

  // Update the query when sessionMessageCount changes for non-subscribers
  useEffect(() => {
    if (!hasPremiumAccess && sessionMessageCount > freemiumMessageCount) {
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

  // Maintain scroll position after loading more messages
  useEffect(() => {
    if (
      !messageAreaRef.current ||
      previousScrollHeightRef.current === 0 ||
      !uiMessages.length ||
      !isUserScrollingRef.current
    )
      return;

    const newScrollHeight = messageAreaRef.current.scrollHeight;
    const scrollDiff = newScrollHeight - previousScrollHeightRef.current;

    if (scrollDiff > 0) {
      messageAreaRef.current.scrollTo({
        behavior: 'instant',
        left: 0,
        top: messageAreaRef.current.scrollTop + scrollDiff,
      });
      previousScrollHeightRef.current = 0;
    }
  }, [uiMessages]);

  const lastMessage = uiMessages.at(-1);

  useEffect(() => {
    if (!messageAreaRef.current) return;

    messageAreaRef.current.scrollTop = messageAreaRef.current.scrollHeight;
  }, []);

  // scroll to bottom when there is a new message
  useEffect(() => {
    if (!messageAreaRef.current || isLoadingMoreRef.current) return;

    scrollToBottom();
  }, [lastMessage?.id]);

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
      scrollToBottom();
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
    if (lastMessage?.status !== 'pending') {
      setIsAgentReplying(false);
      inputRef.current?.focus();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastMessage?.status]);

  useEffect(() => {
    if (!topSentinelRef.current || !messageAreaRef.current) return;

    const observer = new IntersectionObserver(
      entries => {
        const [entry] = entries;

        if (
          entry.isIntersecting &&
          status === 'CanLoadMore' &&
          !isLoadingMoreRef.current &&
          !subscriptionRequired
        ) {
          handleLoadMore();
        }
      },
      {
        threshold: 0.1,
        root: messageAreaRef.current,
        rootMargin: '50px 0px 0px 0px',
      },
    );

    const observed = topSentinelRef.current;

    observer.observe(observed);

    return () => {
      if (observed) {
        observer.unobserve(observed);
      }
    };
  }, [handleLoadMore, isLoading, loadMore, status, subscriptionRequired]);

  const showUnlockHistory =
    !hasPremiumAccess &&
    !isFirstSession &&
    uiMessages.length > freemiumMessageCount - 1;
  const firstMessageHeight = Number(
    firstMessageRef.current?.getBoundingClientRect().height || 0,
  );

  const showIndicator = isAgentReplying || results.at(-1)?.status === 'pending';

  return (
    <>
      <section
        className={`${styles.customScrollbar} 3xl:w-[55vw] relative mt-24 flex h-full w-full flex-col gap-y-5 overflow-x-hidden overflow-y-auto px-4 py-4 sm:px-16 md:px-20 lg:w-[70vw] [&>*:first-child]:mt-auto`}
        ref={messageAreaRef}
        onScroll={handleScroll}
      >
        {!showSubscribe ? (
          <div
            className={`bg-primary-light/80 fixed top-24 left-1/2 z-20 -translate-x-1/2 rounded-full px-3 py-1 text-sm text-neutral-700 backdrop-blur-xs transition-opacity duration-300 ${
              isDateVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {visibleDate}
          </div>
        ) : null}

        {status === 'CanLoadMore' && (
          <div
            ref={topSentinelRef}
            className="absolute top-0 right-0 left-0 h-px"
          />
        )}
        {showUnlockHistory ? (
          <section
            style={{ minHeight: Math.max(firstMessageHeight, 250) }}
            className="my-5 grid"
          >
            <div
              className="col-start-1 row-start-1"
              style={{ height: firstMessageHeight }}
            >
              <ChatMessage
                className={`opacity-5 ${uiMessages[0].role === 'user' ? 'place-self-end' : 'place-self-start'}`}
                ref={firstMessageRef}
                message={uiMessages[0]}
                data-message-id={uiMessages[0].id}
              />
            </div>
            <div className="z-0 col-start-1 row-start-1 flex flex-col items-center justify-center gap-12 py-4">
              <p className="text-2xl font-medium">Unlock full chat history.</p>
              <button
                className="border-primary bg-primary xsm:px-2 xsm:text-sm rounded-full border-2 px-1 py-2 text-center text-xs font-semibold text-white transition duration-300 ease-in-out hover:cursor-pointer hover:brightness-90 md:px-4 md:text-base"
                onClick={() => setShowSubscribe(true)}
              >
                Upgrade to Premium
              </button>
            </div>
          </section>
        ) : null}
        {mapMessagesToUI(showUnlockHistory)}
        <div className="h-px" ref={bottomSentinelRef} />
      </section>
      <section className="3xl:w-[45vw] mb-4 flex h-[20vh] max-h-[20vh] w-full flex-col items-center justify-center gap-4 pt-1 sm:px-16 md:px-20 lg:w-[60vw]">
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
              isDisabled={subscriptionRequired || showIndicator}
            />
            {!isVirtualKeyboardOpen ? (
              <p
                className={`text-[10px] lg:text-xs ${isFirstSession ? 'text-slate-500' : 'text-slate-400'} text-center`}
              >
                Aitherapy uses{' '}
                <Link className="underline" href="/how-aitherapy-works">
                  CBT techniques
                </Link>{' '}
                to help you manage thoughts and emotions.
              </p>
            ) : null}
          </>
        )}
      </section>
    </>
  );
}
