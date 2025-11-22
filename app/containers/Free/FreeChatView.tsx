'use client';

import { useEffect, useRef, useState } from 'react';

import Link from 'next/link';

import { api } from '@ait-convex/_generated/api';
import {
  optimisticallySendMessage,
  toUIMessages,
  useThreadMessages,
} from '@convex-dev/agent/react';
import { useMutation } from 'convex/react';

import { useUserStore } from '@providers/userStoreProvider';

import useScreenSize from '@hooks/useScreenSize';
import useVirtualKeyboard from '@hooks/useVirtualKeyboard';

import { Input } from '@components/Chat';
import VirtualizedMessageList from '@components/VirtualizedMessageList/VirtualizedMessageList';

import styles from './FreeHome.module.css';

type FreeChatViewProps = {
  isDisabled: boolean;
  threadId: string;
};

const playgroundMaxMessageCount = 20;

export default function FreeChatView({
  threadId,
  isDisabled,
}: FreeChatViewProps) {
  const [isAgentReplying, setIsAgentReplying] = useState(false);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const isInitialLoadRef = useRef(true);

  const { receiveAitPlaygroundMessage, receiveUserPlaygroundMessage } =
    useUserStore(state => state);

  const userLanguage = navigator.language || 'en-US';

  const isVirtualKeyboardOpen = useVirtualKeyboard();
  const screenSize = useScreenSize();

  const isSmallScreen = screenSize.width < 768;

  const sendPlaygroundMessage = useMutation(
    api.chat.sendPlaygroundMessage,
  ).withOptimisticUpdate((store, args) => {
    optimisticallySendMessage(api.chat.listPlaygroundChatMessages)(store, {
      threadId: args.threadId,
      prompt: args.message,
    });
  });

  const { results, isLoading } = useThreadMessages(
    api.chat.listPlaygroundChatMessages,
    { threadId },
    {
      initialNumItems: playgroundMaxMessageCount,
      stream: true,
    },
  );

  const uiMessages = toUIMessages(results);
  const userMessageLength = uiMessages.filter(
    msg => msg.role === 'user',
  ).length;

  const handleMessageSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (!event.currentTarget.textContent?.trim().length) return;

    event.preventDefault();

    setIsAgentReplying(true);
    sendPlaygroundMessage({
      message: event.currentTarget.textContent.trim(),
      threadId: threadId,
      language: userLanguage,
    });

    if (inputRef.current) {
      if (isSmallScreen) {
        inputRef.current.style.height = '50px';
      } else {
        inputRef.current.style.height = '64px';
      }
    }
  };

  const lastMessage = uiMessages.at(-1);
  const messageBefore = uiMessages.at(-2);

  useEffect(() => {
    if (!lastMessage?.key) return;

    if (lastMessage.role === 'assistant' && lastMessage.status === 'success') {
      receiveAitPlaygroundMessage(lastMessage.key);
      return;
    }

    if (!messageBefore?.key) return;

    if (messageBefore.role === 'user') {
      receiveUserPlaygroundMessage(messageBefore.key);
    }
  }, [
    lastMessage?.key,
    lastMessage?.role,
    lastMessage?.status,
    messageBefore?.key,
    messageBefore?.role,
    receiveAitPlaygroundMessage,
    receiveUserPlaygroundMessage,
  ]);

  useEffect(() => {
    if (!isInitialLoadRef.current) return;

    if (inputRef.current) {
      inputRef.current.focus();
    }

    setIsAgentReplying(true);
    sendPlaygroundMessage({ threadId, message: '', language: userLanguage });

    isInitialLoadRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (lastMessage?.status !== 'pending') {
      setIsAgentReplying(false);
      inputRef.current?.focus();
    }
  }, [lastMessage?.status]);

  const showIndicator =
    isAgentReplying || results.at(-1)?.status === 'pending' || isLoading;

  return (
    <>
      <section
        className={`${styles.customScrollbar} relative mt-20 flex h-full w-full flex-1 flex-col items-center gap-y-5 overflow-x-hidden overflow-y-auto [&>*:first-child]:mt-auto`}
      >
        <VirtualizedMessageList
          canLoadMore={false}
          data={uiMessages}
          isLoading={isLoading}
        />
      </section>
      <section className="3xl:w-[45vw] mb-4 flex max-h-[20vh] w-full flex-col gap-4 pt-1 sm:px-16 md:px-20 lg:w-[60vw]">
        {showIndicator ? (
          <span className="loading loading-dots loading-sm text-primary"></span>
        ) : null}
        <Input
          onSubmit={handleMessageSubmit}
          ref={inputRef}
          isDisabled={showIndicator || isDisabled}
          showAnimatedPlaceholder={userMessageLength < 1}
        />
        {!isVirtualKeyboardOpen ? (
          <p className="text-center text-[10px] text-slate-500">
            Aitherapy uses{' '}
            <Link className="underline" href="/how-aitherapy-works">
              CBT techniques
            </Link>{' '}
            to help you manage thoughts and emotions. Your chats are private and
            protected with{' '}
            <Link className="underline" href="/data-privacy">
              HIPAA safeguards
            </Link>
            .
          </p>
        ) : null}
      </section>
    </>
  );
}
