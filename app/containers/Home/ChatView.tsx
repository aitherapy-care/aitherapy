'use client';

import {
  type Dispatch,
  type SetStateAction,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  toUIMessages,
  type UIMessage,
  useThreadMessages,
} from '@convex-dev/agent/react';
import { useMutation } from 'convex/react';

import { ChatMessage, Input } from '@components/Chat';
import Spinner from '@components/Spinner';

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
  const [isMessagePending, setIsMessagePending] = useState(false);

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
  const previousMessageCount = useRef(0);
  const previousScrollHeight = useRef(0);
  const isLoadingMore = useRef(false);


  const handleMessageSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (subscriptionRequired || !event.currentTarget.textContent?.trim().length)
      return;

    event.preventDefault();

    setIsMessagePending(true);
    sendMessage({
      message: event.currentTarget.textContent.trim(),
      threadId: threadId,
      userName,
    }).finally(() => setIsMessagePending(false));

    if (inputRef.current) {
      inputRef.current.style.height = '64px';
    }
  };

  const mapMessagesToUI = (messagesToMap: UIMessage[]) =>
    messagesToMap.map(message => (
      <ChatMessage key={message.id} message={message} />
    ));

  const scrollToBottom = (behavior?: ScrollBehavior) => {
    console.log('scrolling to bottom');
    if (bottomSentinelRef.current) {
      bottomSentinelRef.current.scrollIntoView({
        behavior: behavior || 'smooth',
      });
    }
  };

  const handleLoadMore = useCallback(async () => {
    if (status !== 'CanLoadMore' || isLoadingMore.current) return;

    isLoadingMore.current = true;

    if (messageAreaRef.current) {
      previousScrollHeight.current = messageAreaRef.current.scrollHeight;
    }

    try {
      loadMore(messageCountPerPage);
    } finally {
      isLoadingMore.current = false;
    }
  }, [loadMore, status]);

  // Maintain scroll position after loading more messages
  useEffect(() => {
    if (
      !messageAreaRef.current ||
      previousScrollHeight.current === 0 ||
      !uiMessages.length ||
      uiMessages.length - previousMessageCount.current <= 1
    )
      return;

    const newScrollHeight = messageAreaRef.current.scrollHeight;
    const scrollDiff = newScrollHeight - previousScrollHeight.current;
    console.log('scrollDiff :>> ', scrollDiff);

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

  // scroll to bottom when there is a new message
  useEffect(() => {
    if (!uiMessages.length || !messageAreaRef.current) return;

    // Skip if we're loading more messages (not new messages)
    if (isLoadingMore.current) return;

    console.log('previousMessageCount.current :>> ', previousMessageCount.current);
    console.log('uiMessages.length :>> ', uiMessages.length);

    if (
      previousMessageCount.current &&
      uiMessages.length - previousMessageCount.current > 1
    ) {
      previousMessageCount.current = uiMessages.length;
      return;
    }

    if (previousMessageCount.current === uiMessages.length) return;

    scrollToBottom();
    previousMessageCount.current = uiMessages.length;
  }, [uiMessages]);

  // get a greeting message
  useEffect(() => {
    scrollToBottom('instant');

    if (inputRef.current) {
      inputRef.current.focus();
    }

    const hasNoPreviousMessage = uiMessages.length === 0;
    const lastMessage = uiMessages.at(-1);
    const hasFifteenMinutesPassedSinceLastMessage =
      lastMessage?.createdAt &&
      Date.now() > lastMessage.createdAt.getTime() + 1;
    // lastMessage.createdAt.getTime() + FIFTEEN_MINUTES_IN_MILLISECONDS;

    if (
      (hasNoPreviousMessage || hasFifteenMinutesPassedSinceLastMessage)
    ) {
      setIsMessagePending(true);
      sendMessage({ threadId, message: '', userName }).finally(() => {
        setIsMessagePending(false);
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  return (
    <>
      <section
        className={`${styles.customScrollbar} relative mt-24 flex h-full w-full flex-col gap-y-5 overflow-y-auto overflow-x-hidden px-4 py-4 sm:px-16 md:px-20 lg:w-[70vw] 3xl:w-[55vw] [&>*:first-child]:mt-auto`}
        ref={messageAreaRef}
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
        {mapMessagesToUI(uiMessages)}
        <div className="absolute bottom-0 h-[1px]" ref={bottomSentinelRef} />
      </section>
      <section className="mb-6 flex h-[20vh] max-h-[20vh] w-full flex-col items-center justify-center gap-2 pt-1 sm:px-16 md:px-20 lg:w-[60vw] 3xl:w-[45vw]">
        {results.at(-1)?.status === 'pending' ||
        isLoading ||
        isMessagePending ? (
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
