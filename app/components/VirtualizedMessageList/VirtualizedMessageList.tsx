'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useTransition,
} from 'react';
import { useOnInView } from 'react-intersection-observer';

import type { UIMessage } from '@convex-dev/agent';
import { VList, type VListHandle } from 'virtua';

import { formatDate } from '@utils';

import { useUIStore } from '@providers/uiStoreProvider';

import { AnimatePresence, motion } from 'framer-motion';

import { ChatMessage } from '@components/Chat';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown } from '@fortawesome/free-solid-svg-icons';

type VirtualizedMessageListProps = {
  data: UIMessage[];
  canLoadMore: boolean;
  loadMore?: (numItems: number) => void;
  isLoading: boolean;
  showUnlockHistory?: boolean;
};

type MessageWithPaywallProps = {
  message: UIMessage;
};

const messageCountPerPage = 20;
const loadMoreMessagesThresholdIndex = 3;
const userScrollingThresholdPx = 350;

function MessageWithPaywall({ message }: MessageWithPaywallProps) {
  const setIsSubscribeOverlayVisible = useUIStore(
    state => state.setIsSubscribeOverlayVisible,
  );

  return (
    <div className="grid min-h-[300px] w-full py-5">
      <div className="col-start-1 row-start-1">
        <ChatMessage
          className="opacity-5"
          message={message}
          data-message-id={message.key}
        />
      </div>
      <div className="z-0 col-start-1 row-start-1 flex flex-col items-center justify-center gap-12 py-4">
        <p className="text-2xl font-medium">Unlock full chat history.</p>
        <button
          className="border-primary bg-primary xsm:px-2 xsm:text-sm rounded-full border-2 px-1 py-2 text-center text-xs font-semibold text-white transition duration-300 ease-in-out hover:cursor-pointer hover:brightness-90 md:px-4 md:text-base"
          onClick={() => setIsSubscribeOverlayVisible(true)}
        >
          Upgrade to Premium
        </button>
      </div>
    </div>
  );
}

function ScrollToBottomButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className="bg-primary/80 hover:bg-primary absolute bottom-6 left-1/2 h-12 w-12 -translate-x-1/2 rounded-full shadow-xl transition-all hover:cursor-pointer active:shadow-md sm:right-6 sm:translate-none"
    >
      <FontAwesomeIcon icon={faArrowDown} className="text-white" />
    </motion.button>
  );
}

export default function VirtualizedMessageList({
  data,
  canLoadMore,
  loadMore,
  isLoading,
  showUnlockHistory = false,
}: VirtualizedMessageListProps) {
  const [isDateVisible, setIsDateVisible] = useState(false);
  const [showScrollToBottomButton, setShowScrollToBottomButton] =
    useState(false);
  const [visibleDate, setVisibleDate] = useState('');
  const [bottomSpacerHeight, setBottomSpacerHeight] = useState(0);

  const [isPending, startTransition] = useTransition();

  const messageListRef = useRef<VListHandle>(null);
  const lastMessageRef = useRef<HTMLDivElement>(null);
  const secondLastMessageRef = useRef<HTMLDivElement>(null);

  const isUserScrollingRef = useRef(false);
  const hasInitialScrolledRef = useRef(false);
  const showIndicatorTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const showScrollButtonTimeoutRef = useRef<ReturnType<
    typeof setTimeout
  > | null>(null);

  const lastMessage = data.at(-1);
  const secondLastMessage = data.at(-2);

  const { isSidebarOpen, isSubscribeOverlayVisible } = useUIStore(
    state => state,
  );

  const loadMoreThresholdRef = useOnInView(inView => {
    if (inView && canLoadMore && !isLoading) {
      loadMore?.(messageCountPerPage);
    }
  });

  const showDayIndicator = useCallback(() => {
    if (!messageListRef.current) return;

    if (showIndicatorTimeoutRef.current) {
      clearTimeout(showIndicatorTimeoutRef.current);
    }

    showIndicatorTimeoutRef.current = setTimeout(() => {
      setIsDateVisible(false);
    }, 1500);

    const startIndex = messageListRef.current.findStartIndex();

    if (startIndex != null) {
      const message = data[startIndex + 1];
      if (message?._creationTime) {
        const newDate = formatDate(new Date(message._creationTime));
        setVisibleDate(newDate);
        setIsDateVisible(true);
      }
    }
  }, [data]);

  const handleScroll = (offset: number) => {
    if (!messageListRef.current) return;

    const distanceFromBottom =
      messageListRef.current.scrollSize -
      offset -
      messageListRef.current.viewportSize -
      bottomSpacerHeight;

    setShowScrollToBottomButton(false);

    if (showScrollButtonTimeoutRef.current) {
      clearTimeout(showScrollButtonTimeoutRef.current);
    }

    if (distanceFromBottom > bottomSpacerHeight) {
      showScrollButtonTimeoutRef.current = setTimeout(() => {
        setShowScrollToBottomButton(true);
      }, 1000);
    }

    if (lastMessage?.role === 'user' || lastMessage?.status === 'pending') {
      isUserScrollingRef.current = false;

      return;
    }

    showDayIndicator();

    if (distanceFromBottom > userScrollingThresholdPx) {
      isUserScrollingRef.current = true;
    } else {
      isUserScrollingRef.current = false;
    }
  };

  const scrollToTheLastMessage = (smooth = false) => {
    if (!messageListRef?.current) return;

    messageListRef.current.scrollToIndex(data.length - 1, {
      align: 'start',
      smooth,
    });
  };

  // Scroll to bottom on initial load
  useEffect(() => {
    if (!messageListRef.current || !data.length) return;

    if (hasInitialScrolledRef.current && !isLoading) return;

    messageListRef.current.scrollToIndex(data.length - 1, {
      align: 'end',
      smooth: false,
    });

    hasInitialScrolledRef.current = true;
  }, [data.length, isLoading]);

  useLayoutEffect(() => {
    if (
      !messageListRef.current ||
      !lastMessage ||
      !secondLastMessage ||
      !lastMessageRef.current
    )
      return;

    if (lastMessage.role === 'user' && lastMessage.status !== 'pending') return;

    const viewportHeight = messageListRef.current.viewportSize;
    if (!viewportHeight) return;

    let activeContentHeight = 0;
    const padding = 16;

    const lastMessageHeight = lastMessageRef.current.offsetHeight;
    const secondLastMessageHeight =
      secondLastMessageRef.current?.offsetHeight ?? 0;
    const anchorMessageHeight =
      lastMessage.role === 'user' ? lastMessageHeight : secondLastMessageHeight;

    const differentDay =
      new Date(lastMessage._creationTime).getDay() !==
      new Date(secondLastMessage?._creationTime).getDay();

    const isAnchorMessageBiggerThanHalf =
      anchorMessageHeight + padding > viewportHeight / 2;

    if (lastMessage.role === 'user') {
      if (isAnchorMessageBiggerThanHalf) {
        activeContentHeight = 0;
      } else {
        activeContentHeight = lastMessageHeight + padding;
        messageListRef.current.scrollToIndex(data.length - 1, {
          align: 'start',
          smooth: false,
        });
      }
    }

    if (lastMessage.role === 'assistant') {
      if (isAnchorMessageBiggerThanHalf) {
        activeContentHeight = lastMessageHeight + padding;
      } else {
        activeContentHeight =
          lastMessageHeight + padding + secondLastMessageHeight + padding;
      }
    }

    if (differentDay) {
      activeContentHeight += 64;
    }

    const neededSpacer = viewportHeight - (activeContentHeight + padding);
    startTransition(() => {
      setBottomSpacerHeight(Math.max(0, neededSpacer));
    });
  }, [
    lastMessage?.key,
    lastMessage?.role,
    lastMessage?.status,
    lastMessage?.text,
    secondLastMessage?.key,
  ]);

  useEffect(() => {
    if (
      isPending ||
      !messageListRef.current ||
      !lastMessage ||
      !lastMessageRef.current
    )
      return;

    if (lastMessage.role === 'user' && lastMessage.status !== 'pending') return;

    if (lastMessage.role === 'assistant' && isUserScrollingRef.current) return;

    const viewportHeight = messageListRef.current.viewportSize;
    if (!viewportHeight) return;

    const padding = 16;

    const lastMessageHeight = lastMessageRef.current.offsetHeight;
    const secondLastMessageHeight =
      secondLastMessageRef.current?.offsetHeight ?? 0;
    const anchorMessageHeight =
      lastMessage.role === 'user' ? lastMessageHeight : secondLastMessageHeight;

    const isAnchorMessageBiggerThanHalf =
      anchorMessageHeight + padding > viewportHeight / 2;

    if (lastMessage.role === 'user') {
      if (isAnchorMessageBiggerThanHalf) {
        messageListRef.current.scrollToIndex(data.length - 1, {
          align: 'end',
          smooth: false,
        });
      } else {
        messageListRef.current.scrollToIndex(data.length - 1, {
          align: 'start',
          smooth: false,
        });
      }
    }

    if (lastMessage.role === 'assistant' && secondLastMessageHeight) {
      if (isAnchorMessageBiggerThanHalf) {
        messageListRef.current.scrollToIndex(data.length - 1, {
          align: 'start',
          smooth: false,
        });
      } else {
        messageListRef.current.scrollToIndex(data.length - 2, {
          align: 'start',
          smooth: false,
        });
      }
    }
  }, [bottomSpacerHeight, lastMessage?.role, secondLastMessageRef.current]);

  // Scroll to bottom for new user messages OR unprompted assistant messages
  useEffect(() => {
    const isUnpromptedAssistantMessage =
      lastMessage?.role === 'assistant' &&
      secondLastMessage?.role === 'assistant';

    if (isUnpromptedAssistantMessage) {
      scrollToTheLastMessage();
    }
  }, [lastMessage?.role, secondLastMessage?.role]);

  // set specific ref for message depending on its index
  const getRefForIndex = (idx: number, total: number) => {
    if (idx === total - 1) return lastMessageRef;

    if (idx === total - 2) return secondLastMessageRef;

    if (idx === loadMoreMessagesThresholdIndex) return loadMoreThresholdRef;
  };

  const mapVirtualItems = () => {
    const items = data
      .filter(
        message =>
          message.text.length ||
          (message.status === 'pending' && message.role === 'assistant'),
      )
      .map((message, idx, arr) => {
        if (!message._creationTime) return null;

        if (idx === 0 && showUnlockHistory) {
          return <MessageWithPaywall key={message.key} message={message} />;
        }

        const addDayIndicator =
          idx === 0 ||
          (data[idx - 1] &&
            new Date(message._creationTime).getDay() !==
              new Date(data[idx - 1]._creationTime).getDay());

        const refProps = { ref: getRefForIndex(idx, arr.length) };
        const animationClass =
          idx === arr.length - 1 && message.status === 'pending'
            ? 'animate-[enterSlideUp_0.3s_ease]'
            : '';

        if (!addDayIndicator) {
          return (
            <ChatMessage
              key={message.key}
              message={message}
              data-message-id={message.key}
              data-message-role={message.role}
              className={animationClass}
              {...refProps}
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
              className={animationClass}
              {...refProps}
            />
          </div>
        );
      })
      .filter(item => item !== null);

    items.push(
      <div
        key="bottom-spacer"
        style={{ height: bottomSpacerHeight, width: '100%' }}
        className="shrink-0 animate-[enterSlideUp_0.3s_ease]"
      />,
    );

    return items;
  };

  const shift = isUserScrollingRef.current && lastMessage?.status === 'success';

  return (
    <>
      {!isSubscribeOverlayVisible && !isSidebarOpen ? (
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
        shift={shift}
      >
        {mapVirtualItems()}
      </VList>
      <AnimatePresence>
        {showScrollToBottomButton ? (
          <ScrollToBottomButton
            onClick={() => {
              scrollToTheLastMessage(true);
            }}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}
