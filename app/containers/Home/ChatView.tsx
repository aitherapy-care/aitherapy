'use client';

import {
  type Dispatch,
  type SetStateAction,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import { toUIMessages, useThreadMessages } from '@convex-dev/agent/react';
import { useMutation } from 'convex/react';

import { ChatMessage, Input } from '@components/Chat';

import styles from './Home.module.css';
import { api } from '@/convex/_generated/api';

type ChatViewProps = {
  userName: string;
  subscriptionRequired: boolean;
  setShowSubscribe: Dispatch<SetStateAction<boolean>>;
  threadId: string;
  isUserSubscriber: boolean;
  isFirstSession: boolean;
};

const FIFTEEN_MINUTES_IN_MILLISECONDS = 900_000;
const messageCountPerPage = 20;
const freemiumMessageCount = 3 + 1; // add 1 to get an extra message to blur for freemium users

export default function ChatView({
  userName,
  subscriptionRequired,
  setShowSubscribe,
  threadId,
  isUserSubscriber,
  isFirstSession,
}: ChatViewProps) {
  const [isAgentReplying, setIsAgentReplying] = useState(false);
  const [sessionMessageCount, setSessionMessageCount] =
    useState(freemiumMessageCount);

  // element references
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messageAreaRef = useRef<HTMLElement>(null);
  const topSentinelRef = useRef<HTMLDivElement>(null);
  const bottomSentinelRef = useRef<HTMLDivElement>(null);
  const firstMessageRef = useRef<HTMLElement>(null);
  // behaviour tracking
  const previousScrollHeightRef = useRef(0);
  const isLoadingMoreRef = useRef(false);
  const isUserScrollingRef = useRef(false);
  const isInitialLoadRef = useRef(true);

  const sendMessage = useMutation(api.chat.sendMessage);

  console.log('isUserSubscriber :>> ', isUserSubscriber);

  const { isLoading, loadMore, results, status } = useThreadMessages(
    api.chat.listChatMessages,
    { threadId },
    {
      initialNumItems: isUserSubscriber
        ? messageCountPerPage
        : sessionMessageCount,
      stream: true,
    },
  );

  const uiMessages = toUIMessages(results);

  console.log('uiMessages.length :>> ', uiMessages.length);

  const handleMessageSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (subscriptionRequired || !event.currentTarget.textContent?.trim().length)
      return;

    event.preventDefault();

    // Increment by 2 to account for both user message and expected assistant response
    if (!isUserSubscriber) {
      setSessionMessageCount(prev => prev + 2);
    }

    setIsAgentReplying(true);
    sendMessage({
      message: event.currentTarget.textContent.trim(),
      threadId: threadId,
      userName,
    });

    if (inputRef.current) {
      inputRef.current.style.height = '64px';
    }
  };

  const mapMessagesToUI = (showUnlockHistory: boolean) =>
    uiMessages.map((message, idx) => {
      if (showUnlockHistory && idx === 0) return;

      return <ChatMessage key={message.id} message={message} />;
    });

  const scrollToBottom = (behavior?: ScrollBehavior) => {
    if (bottomSentinelRef.current) {
      bottomSentinelRef.current.scrollIntoView({
        behavior: behavior || 'smooth',
      });
    }
  };

  const handleLoadMore = useCallback(async () => {
    if (
      !isUserSubscriber ||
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
  }, [isUserSubscriber, loadMore, status]);

  // Update the query when sessionMessageCount changes for non-subscribers
  useEffect(() => {
    if (!isUserSubscriber && sessionMessageCount > freemiumMessageCount) {
      console.log('sessionMessageCount :>> ', sessionMessageCount);
      console.log('freemiumMessageCount :>> ', freemiumMessageCount);
      loadMore(sessionMessageCount - uiMessages.length);
    }
  }, [sessionMessageCount, isUserSubscriber, loadMore, uiMessages.length]);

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
      (lastMessage.createdAt &&
        Date.now() >=
          lastMessage.createdAt.getTime() + FIFTEEN_MINUTES_IN_MILLISECONDS);

    if (shouldSendGreeting && !subscriptionRequired) {
      scrollToBottom();
      setIsAgentReplying(true);
      sendMessage({ threadId, message: '', userName });
      console.log('sent message for greeting');
    }

    isInitialLoadRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, lastMessage]);

  useEffect(() => {
    if (
      lastMessage?.role === 'assistant' &&
      lastMessage?.status !== 'pending'
    ) {
      setIsAgentReplying(false);
    }
  }, [lastMessage]);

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
    !isUserSubscriber &&
    !isFirstSession &&
    uiMessages.length > freemiumMessageCount - 1;
  const firstMessageHeight = Number(
    firstMessageRef.current?.getBoundingClientRect().height,
  );

  const showIndicator =
    isAgentReplying ||
    results.at(-1)?.status === 'pending' ||
    (isUserSubscriber && isLoading);

  return (
    <>
      <section
        className={`${styles.customScrollbar} relative mt-24 flex h-full w-full flex-col gap-y-5 overflow-y-auto overflow-x-hidden px-4 py-4 sm:px-16 md:px-20 lg:w-[70vw] 3xl:w-[55vw] [&>*:first-child]:mt-auto`}
        ref={messageAreaRef}
        onScroll={event => (isUserScrollingRef.current = true)}
      >
        {status === 'CanLoadMore' && (
          <div
            ref={topSentinelRef}
            className="absolute left-0 right-0 top-0 h-[1px]"
          />
        )}
        {showUnlockHistory ? (
          <section
            style={{ minHeight: firstMessageHeight }}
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
              />
            </div>
            <div className="z-10 col-start-1 row-start-1 flex flex-col items-center justify-center gap-12 py-4">
              <p className="text-2xl font-medium">Unlock full chat history.</p>
              <button
                className="rounded-lg border-2 border-primary bg-primary px-1 py-2 text-center text-xs font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 xsm:px-2 xsm:text-sm md:px-4 md:text-base"
                onClick={() => setShowSubscribe(true)}
              >
                Upgrade to Premium
              </button>
            </div>
          </section>
        ) : null}
        {mapMessagesToUI(showUnlockHistory)}
        <div className="h-[1px]" ref={bottomSentinelRef} />
      </section>
      <section className="mb-6 flex h-[20vh] max-h-[20vh] w-full flex-col items-center justify-center gap-2 pt-1 sm:px-16 md:px-20 lg:w-[60vw] 3xl:w-[45vw]">
        {showIndicator ? (
          <span className="loading loading-dots loading-sm self-start text-primary"></span>
        ) : null}
        {subscriptionRequired ? (
          <button
            className="btn btn-primary text-xl text-white"
            onClick={() => setShowSubscribe(true)}
          >
            Get Unlimited Messaging!
          </button>
        ) : (
          <Input
            onSubmit={handleMessageSubmit}
            ref={inputRef}
            isDisabled={subscriptionRequired}
          />
        )}
      </section>
    </>
  );
}
