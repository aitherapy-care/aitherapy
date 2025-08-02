'use client';

import {
  type Dispatch,
  type SetStateAction,
  useCallback,
  useEffect,
  useRef,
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
};

const FIFTEEN_MINUTES_IN_MILLISECONDS = 900_000;
const messageCountPerPage = 20;

export default function ChatView({
  userName,
  subscriptionRequired,
  setShowSubscribe,
  threadId,
}: ChatViewProps) {
  const sendMessage = useMutation(api.chat.sendMessage);

  const { isLoading, loadMore, results, status } = useThreadMessages(
    api.chat.listChatMessages,
    { threadId },
    {
      initialNumItems: messageCountPerPage,
      stream: true,
    },
  );

  const uiMessages = toUIMessages(results);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messageAreaRef = useRef<HTMLElement>(null);
  const topSentinelRef = useRef<HTMLDivElement>(null);
  const bottomSentinelRef = useRef<HTMLDivElement>(null);
  const previousScrollHeight = useRef(0);
  const isLoadingMore = useRef(false);
  const isUserScrolling = useRef(false);
  const isInitialLoad = useRef(true);

  const handleMessageSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (subscriptionRequired || !event.currentTarget.textContent?.trim().length)
      return;

    event.preventDefault();

    sendMessage({
      message: event.currentTarget.textContent.trim(),
      threadId: threadId,
      userName,
    });

    if (inputRef.current) {
      inputRef.current.style.height = '64px';
    }
  };

  const mapMessagesToUI = () =>
    uiMessages.map(message => (
      <ChatMessage key={message.id} message={message} />
    ));

  const scrollToBottom = (behavior?: ScrollBehavior) => {
    if (bottomSentinelRef.current) {
      bottomSentinelRef.current.scrollIntoView({
        behavior: behavior || 'smooth',
      });
    }
  };

  // const handleStatusChange = (prevStatus: typeof status, nextStatus: typeof status) => {
  //   switch (prevStatus) {
  //     case 'LoadingFirstPage'
  //   }
  // }

  const handleLoadMore = useCallback(async () => {
    if (status !== 'CanLoadMore' || isLoadingMore.current) return;

    isLoadingMore.current = true;

    if (messageAreaRef.current) {
      previousScrollHeight.current = messageAreaRef.current.scrollHeight;
    }

    loadMore(messageCountPerPage);
    isLoadingMore.current = false;
  }, [loadMore, status]);

  // Maintain scroll position after loading more messages
  useEffect(() => {
    if (
      !messageAreaRef.current ||
      previousScrollHeight.current === 0 ||
      !uiMessages.length ||
      !isUserScrolling.current
    )
      return;

    const newScrollHeight = messageAreaRef.current.scrollHeight;
    const scrollDiff = newScrollHeight - previousScrollHeight.current;

    if (scrollDiff > 0) {
      // Adjust scroll position to maintain visual position
      messageAreaRef.current.scrollTo({
        behavior: 'instant',
        left: 0,
        top: messageAreaRef.current.scrollTop + scrollDiff,
      });
      previousScrollHeight.current = 0; // Reset
    }
  }, [uiMessages]);

  const lastMessage = uiMessages.at(-1);

  // scroll to bottom when there is a new message
  useEffect(() => {
    if (!messageAreaRef.current || isLoadingMore.current) return;

    scrollToBottom();
  }, [lastMessage?.id]);

  // get a greeting message
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }

    if (!lastMessage || !isInitialLoad.current) return;

    const hasFifteenMinutesPassedSinceLastMessage =
      lastMessage.createdAt && Date.now() > lastMessage.createdAt.getTime() + 1;
    // lastMessage.createdAt.getTime() + FIFTEEN_MINUTES_IN_MILLISECONDS;
    console.log(
      'hasFifteenMinutesPassedSinceLastMessage :>> ',
      hasFifteenMinutesPassedSinceLastMessage,
    );

    if (hasFifteenMinutesPassedSinceLastMessage && !subscriptionRequired) {
      scrollToBottom();
      sendMessage({ threadId, message: '', userName });
    }

    isInitialLoad.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastMessage?.id]);

  useEffect(() => {
    if (!topSentinelRef.current || !messageAreaRef.current) return;

    const observer = new IntersectionObserver(
      entries => {
        const [entry] = entries;

        if (
          entry.isIntersecting &&
          status === 'CanLoadMore' &&
          !isLoadingMore.current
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
  }, [handleLoadMore, isLoading, loadMore, status]);

  console.log('results.at(-1)?.status :>> ', results.at(-1)?.status);
  console.log('isLoading :>> ', isLoading);
  console.log('uiMessages.at(-1) :>> ', uiMessages.at(-1)?.status);

  return (
    <>
      <section
        className={`${styles.customScrollbar} relative mt-24 flex h-full w-full flex-col gap-y-5 overflow-y-auto overflow-x-hidden px-4 py-4 sm:px-16 md:px-20 lg:w-[70vw] 3xl:w-[55vw] [&>*:first-child]:mt-auto`}
        ref={messageAreaRef}
        onScroll={() => (isUserScrolling.current = true)}
      >
        {status === 'CanLoadMore' && (
          <div
            ref={topSentinelRef}
            className="absolute left-0 right-0 top-0 h-[1px]"
          />
        )}
        {/* {status === 'LoadingMore' && (
          <div className="flex justify-center py-2 bg-opacity-0">
            <Spinner />
          </div>
        )} */}
        {mapMessagesToUI()}
        <div className="h-[1px]" ref={bottomSentinelRef} />
      </section>
      <section className="mb-6 flex h-[20vh] max-h-[20vh] w-full flex-col items-center justify-center gap-2 pt-1 sm:px-16 md:px-20 lg:w-[60vw] 3xl:w-[45vw]">
        {results.at(-1)?.status === 'pending' ||
        isLoading ||
        isInitialLoad.current ? (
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
