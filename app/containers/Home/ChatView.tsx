'use client';

import { Dispatch, SetStateAction, useEffect, useRef } from 'react';

import {
  optimisticallySendMessage,
  toUIMessages,
  UIMessage,
  useThreadMessages,
} from '@convex-dev/agent/react';
import { createMessage } from '@utils';
import type { Message } from 'ai';
import { useAction, useMutation } from 'convex/react';

import { useUserStore } from '@providers/userStoreProvider';

import { ChatMessage, Input } from '@components/Chat';

import styles from './Home.module.css';
import { api } from '@/convex/_generated/api';

type ChatViewProps = {
  uid: string;
  userName: string;
  userHistory: string | null;
  authCookie: string;
  subscriptionRequired: boolean;
  setShowSubscribe: Dispatch<SetStateAction<boolean>>;
  isSubscriber: boolean;
  threadId: string;
};

export default function ChatView({
  uid,
  userName,
  userHistory,
  authCookie,
  subscriptionRequired,
  setShowSubscribe,
  threadId,
}: ChatViewProps) {
  const {
    userPlaygroundMessages,
    aitPlaygroundMessages,
    receiveAitMessage,
    clearPlaygroundMessages,
  } = useUserStore(state => state);

  const sendMessage = useMutation(api.chat.sendMessage);

  const messagesResult = useThreadMessages(
    api.chat.listChatMessages,
    { threadId },
    {
      stream: true,
      initialNumItems: 10000,
    },
  );

  const uiMessages = toUIMessages(messagesResult.results);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messageAreaRef = useRef<HTMLElement>(null);

  const handleSetNewHistory = async (message: Message) => {
    const setHistoryEndpoint = `/api/user/${uid}/set-history`;
    await fetch(setHistoryEndpoint, {
      method: 'POST',
      headers: { Cookie: authCookie },
      body: JSON.stringify({
        message,
      }),
    });
  };

  const handleSetHistoryFromPlayground = async (messages: Message[]) => {
    const setHistoryEndpoint = `/api/user/${uid}/set-history`;
    await fetch(setHistoryEndpoint, {
      method: 'POST',
      headers: { Cookie: authCookie },
      body: JSON.stringify({
        messages,
      }),
    });
  };

  const updateUserStats = async () => {
    const updateStatsEndpoint = `/api/user/${uid}/update-stats`;
    await fetch(updateStatsEndpoint, {
      headers: { Cookie: authCookie },
      method: 'POST',
    });
  };

  const onFinish = (message: Message) => {
    if (message.content.length === 0) return;

    if (message.role === 'assistant') {
      receiveAitMessage();
      updateUserStats();
    }
  };

  const handleMessageSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (subscriptionRequired || !event.currentTarget.textContent?.trim().length)
      return;

    event.preventDefault();

    console.log('event in submit :>> ', event);
    console.log(
      'event.currentTarget.textContent.trim() :>> ',
      event.currentTarget.textContent.trim(),
    );

    sendMessage({
      message: event.currentTarget.textContent.trim(),
      threadId: threadId,
      userName,
    });

    // handleSetNewHistory(createMessage({ content: input, role: 'user' }));
    // setInput('');

    if (inputRef.current) {
      inputRef.current.style.height = '64px';
    }
  };

  const mapMessagesToUI = (messagesToMap: UIMessage[]) =>
    messagesToMap.map(message => (
      <ChatMessage key={message.id} message={message} />
    ));

  const clearMessages = () => {
    clearPlaygroundMessages();
  };

  useEffect(() => {
    if (!messagesResult.results.length || !messageAreaRef.current) return;

    messageAreaRef.current.scrollTo(0, messageAreaRef.current.scrollHeight);
  }, [messagesResult]);

  useEffect(() => {
    if (!subscriptionRequired) return;

    stop();

    if (messagesResult.results.length === 1) {
      // setMessages([]);
    }
  }, [messagesResult, subscriptionRequired]);

  useEffect(() => {
    if (userPlaygroundMessages.length || aitPlaygroundMessages.length) {
      messageAreaRef.current?.scrollTo(0, messageAreaRef.current.scrollHeight);
      handleSetHistoryFromPlayground(
        userPlaygroundMessages.map(message =>
          createMessage({ role: 'user', content: message }),
        ),
      );
    }

    const lastMessageRole = messagesResult.results.at(-1)?.message?.role;
    if (lastMessageRole !== 'assistant' && !subscriptionRequired)
      sendMessage({ threadId, message: '', userName });

    if (inputRef.current) {
      inputRef.current.focus();
    }

    window.addEventListener('beforeunload', clearMessages);

    return () => {
      window.removeEventListener('beforeunload', clearMessages);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <section
        className={`${styles.customScrollbar} mt-24 flex h-full w-full flex-col gap-y-5 overflow-y-auto overflow-x-hidden px-4 py-4 sm:px-16 md:px-20 lg:w-[70vw] 3xl:w-[55vw] [&>*:first-child]:mt-auto`}
        ref={messageAreaRef}
      >
        {mapMessagesToUI(uiMessages)}
      </section>
      <section className="mb-6 flex h-[20vh] max-h-[20vh] w-full flex-col items-center justify-center gap-2 pt-1 sm:px-16 md:px-20 lg:w-[60vw] 3xl:w-[45vw]">
        {messagesResult.results.at(-1)?.status === 'pending' ? (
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
