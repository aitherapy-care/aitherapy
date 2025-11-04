'use client';

import { useEffect, useRef, useState } from 'react';

import Link from 'next/link';

import { api } from '@ait-convex/_generated/api';
import { toUIMessages, useThreadMessages } from '@convex-dev/agent/react';
import { useAction } from 'convex/react';

import { useUserStore } from '@providers/userStoreProvider';

import useVirtualKeyboard from '@hooks/useVirtualKeyboard';

import { ChatMessage, Input } from '@components/Chat';

import styles from './FreeHome.module.css';

type FreeChatViewProps = {
  isDisabled: boolean;
  threadId: string;
};

const playgroundMaxMessageCount = 20;

export default function FreeChatView({ threadId }: FreeChatViewProps) {
  const [isAgentReplying, setIsAgentReplying] = useState(false);

  const bottomSentinelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messageAreaRef = useRef<HTMLElement>(null);
  const isInitialLoadRef = useRef(true);

  const { receiveAitPlaygroundMessage, receiveUserPlaygroundMessage } =
    useUserStore(state => state);

  const userLanguage = navigator.language || 'en-US';

  const isVirtualKeyboardOpen = useVirtualKeyboard();

  const sendPlaygroundMessage = useAction(api.chat.sendPlaygroundMessage);

  const { results, isLoading } = useThreadMessages(
    api.chat.listPlaygroundChatMessages,
    { threadId },
    {
      initialNumItems: playgroundMaxMessageCount,
      stream: true,
    },
  );

  console.log('results :>> ', results);

  const uiMessages = toUIMessages(results);

  console.log('uiMessages :>> ', uiMessages);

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
      inputRef.current.style.height = '64px';
    }
  };

  const scrollToBottom = (behavior?: ScrollBehavior) => {
    if (bottomSentinelRef.current) {
      bottomSentinelRef.current.scrollIntoView({
        behavior: behavior || 'smooth',
      });
    }
  };

  const mapMessagesToUI = () =>
    uiMessages.map(message => (
      <ChatMessage key={message.id} message={message} />
    ));

  const lastMessage = uiMessages.at(-1);
  const messageBefore = uiMessages.at(-2);

  // scroll to bottom when there is a new message
  useEffect(() => {
    if (!messageAreaRef.current) return;

    scrollToBottom();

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

    scrollToBottom();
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

    scrollToBottom();
  }, [lastMessage?.status]);

  const showIndicator =
    isAgentReplying || results.at(-1)?.status === 'pending' || isLoading;

  return (
    <>
      <section
        className={`${styles.customScrollbar} 3xl:w-[55vw] mt-24 flex h-full w-full flex-col gap-y-5 overflow-x-hidden overflow-y-auto px-4 py-4 sm:px-16 md:px-20 lg:w-[70vw] [&>*:first-child]:mt-auto`}
        ref={messageAreaRef}
      >
        {mapMessagesToUI()}
        <div className="h-px" ref={bottomSentinelRef} />
      </section>
      <section className="3xl:w-[45vw] mb-4 flex h-[20vh] max-h-[20vh] w-full flex-col gap-4 pt-1 sm:px-16 md:px-20 lg:w-[60vw]">
        {showIndicator ? (
          <span className="loading loading-dots loading-sm text-primary"></span>
        ) : null}
        <Input
          onSubmit={handleMessageSubmit}
          ref={inputRef}
          isDisabled={showIndicator}
        />
        {!isVirtualKeyboardOpen ? (
          <p className="text-center text-[10px] text-slate-500 lg:text-xs">
            Aitherapy uses{' '}
            <Link className="underline" href="/how-aitherapy-works">
              CBT techniques
            </Link>{' '}
            to help you manage thoughts and emotions.
          </p>
        ) : null}
      </section>
    </>
  );
}
