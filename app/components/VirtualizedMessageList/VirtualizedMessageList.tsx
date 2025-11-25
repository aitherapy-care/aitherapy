'use client';

import {
  type Dispatch,
  type SetStateAction,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useOnInView } from 'react-intersection-observer';

import type { UIMessage } from '@convex-dev/agent';
import { VList, type VListHandle } from 'virtua';

import { formatDate } from '@utils';

import { ChatMessage } from '@components/Chat';

type VirtualizedMessageListProps = {
  data: UIMessage[];
  canLoadMore: boolean;
  loadMore?: (numItems: number) => void;
  isLoading: boolean;
  showUnlockHistory?: boolean;
  showSubscribe?: boolean;
  setShowSubscribe?: Dispatch<SetStateAction<boolean>>;
};

type MessageWithPaywallProps = {
  message: UIMessage;
  setShowSubscribe: Dispatch<SetStateAction<boolean>>;
};

const messageCountPerPage = 20;
const loadMoreMessagesThresholdIndex = 3;
const userScrollingThresholdPx = 350;

function MessageWithPaywall({
  message,
  setShowSubscribe,
}: MessageWithPaywallProps) {
  return (
    <div className="my-5 grid">
      <div className="col-start-1 row-start-1">
        <ChatMessage
          className={`opacity-5 ${message.role === 'user' ? 'place-self-end' : 'place-self-start'}`}
          message={message}
          data-message-id={message.key}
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
    </div>
  );
}

export default function VirtualizedMessageList({
  data,
  canLoadMore,
  loadMore,
  isLoading,
  showUnlockHistory = false,
  showSubscribe,
  setShowSubscribe,
}: VirtualizedMessageListProps) {
  // need 2 pieces of state for the date to keep showing the date while fading out when it should no longer be visible
  const [isDateVisible, setIsDateVisible] = useState(false);
  const [visibleDate, setVisibleDate] = useState('');

  const messageListRef = useRef<VListHandle>(null);

  // behaviour tracking
  const isUserScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lastMessage = data.at(-1);

  const loadMoreThresholdRef = useOnInView(inView => {
    if (inView && canLoadMore && !isLoading) {
      loadMore?.(messageCountPerPage);
    }
  });

  const showDayIndicator = () => {
    if (!messageListRef?.current) return;

    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    scrollTimeoutRef.current = setTimeout(() => {
      setIsDateVisible(false);
    }, 1500);

    const startIndex = messageListRef.current.findStartIndex();

    if (startIndex) {
      const message = data[startIndex];
      if (message?._creationTime) {
        const newDate = formatDate(new Date(message._creationTime));
        setVisibleDate(newDate);
        setIsDateVisible(true);
      }
    }
  };

  const scrollToTheLastMessage = () => {
    if (!messageListRef?.current || isUserScrollingRef.current) return;

    messageListRef.current.scrollToIndex(data.length - 1, { align: 'center' });
  };

  const mapVirtualItems = () =>
    data.map((message, idx) => {
      if (!message._creationTime) return;

      if (idx === 0 && showUnlockHistory && setShowSubscribe) {
        return (
          <MessageWithPaywall
            key={message.key}
            message={message}
            setShowSubscribe={setShowSubscribe}
          />
        );
      }

      const addDayIndicator =
        idx === 0 ||
        (data[idx - 1] &&
          new Date(message._creationTime).getDay() !==
            new Date(data[idx - 1]._creationTime).getDay());

      if (!addDayIndicator) {
        return (
          <ChatMessage
            key={message.key}
            message={message}
            data-message-id={message.key}
            {...(idx === loadMoreMessagesThresholdIndex
              ? { ref: loadMoreThresholdRef }
              : {})}
            {...(idx === data.length - 1
              ? {
                  onStream: () => scrollToTheLastMessage(),
                  className:
                    message.status === 'pending'
                      ? 'animate-[enterSlideUp_0.3s_ease]'
                      : '',
                }
              : {})}
          />
        );
      }

      const formattedDate = formatDate(new Date(message._creationTime));

      return (
        <div
          className="mt-4 flex w-full flex-col gap-8"
          key={`${formattedDate}-indicator-container`}
        >
          <div className="max-w-fit self-center rounded-full bg-neutral-50 px-3 py-1 text-xs font-semibold text-neutral-700 backdrop-blur-xs transition-opacity duration-300 md:text-sm">
            {formattedDate}
          </div>
          <ChatMessage
            message={message}
            data-message-id={message.key}
            {...(idx === loadMoreMessagesThresholdIndex
              ? { ref: loadMoreThresholdRef }
              : {})}
            {...(idx === data.length - 1
              ? {
                  onStream: () => scrollToTheLastMessage(),
                  className:
                    message.status === 'pending'
                      ? 'animate-[enterSlideUp_0.3s_ease]'
                      : '',
                }
              : {})}
          />
        </div>
      );
    });

  const handleScroll = (offset: number) => {
    if (!messageListRef?.current) return;

    showDayIndicator();

    const distanceFromBottom =
      messageListRef.current.scrollSize -
      offset -
      messageListRef.current.viewportSize;

    if (distanceFromBottom > userScrollingThresholdPx) {
      isUserScrollingRef.current = true;
    } else {
      isUserScrollingRef.current = false;
    }
  };

  // scroll to bottom with the new message if the user is not scrolling
  useEffect(() => {
    if (isUserScrollingRef.current || !data.length) return;

    scrollToTheLastMessage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.length]);

  return (
    <>
      {!showSubscribe ? (
        <div
          className={`bg-primary-light/80 fixed top-18 left-1/2 z-20 -translate-x-1/2 rounded-full px-3 py-1 text-sm text-neutral-700 backdrop-blur-xs transition-opacity duration-300 md:top-24 ${
            isDateVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {visibleDate}
        </div>
      ) : null}
      <VList
        ref={messageListRef}
        className="relative flex w-full flex-1 flex-col items-center overflow-auto px-4 sm:px-[10vw] md:px-[15vw]"
        onScroll={handleScroll}
        reverse
        shift={isUserScrollingRef.current && lastMessage?.status === 'success'}
      >
        {mapVirtualItems()}
      </VList>
    </>
  );
}
