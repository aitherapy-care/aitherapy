'use client';

import { Dispatch, SetStateAction, useEffect, useRef } from 'react';

import { createMessage, getInitialMessages } from '@utils';
import type { Message } from 'ai';
import { useChat } from 'ai/react';

import { useUserStore } from '@providers/userStoreProvider';

import { ChatMessage, Input } from '@components/Chat';

import styles from './Home.module.css';

type ChatViewProps = {
  uid: string;
  userName: string;
  userHistory: string | null;
  authCookie: string;
  subscriptionRequired: boolean;
  setShowSubscribe: Dispatch<SetStateAction<boolean>>;
  isSubscriber: boolean;
};

export default function ChatView({
  uid,
  userName,
  userHistory,
  authCookie,
  subscriptionRequired,
  setShowSubscribe,
  isSubscriber
}: ChatViewProps) {
  const {
    userPlaygroundMessages,
    aitPlaygroundMessages,
    receiveAitMessage,
    clearPlaygroundMessages,
  } = useUserStore(state => state);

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

  const {
    input,
    isLoading,
    messages,
    handleInputChange,
    handleSubmit,
    setInput,
    setMessages,
    stop,
  } = useChat({
    api: '/api/chat',
    body: {
      userName,
      userHistory,
    },
    onFinish,
    initialMessages: getInitialMessages(
      userPlaygroundMessages,
      aitPlaygroundMessages,
    ),
  });

  const handleMessageSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (subscriptionRequired) return;

    handleSubmit(event);
    handleSetNewHistory(createMessage({ content: input, role: 'user' }));
    setInput('');

    if (inputRef.current) {
      inputRef.current.style.height = '64px';
    }
  };

  const filteredMessages = messages.filter(
    message =>
      !(message.role === 'system') &&
      message.content.length > 0 &&
      !message.data,
  );

  const mapMessagesToUI = (messagesToMap: Message[]) =>
    messagesToMap.map(({ content, id, role }) => (
      <ChatMessage content={content} role={role} key={id} />
    ));

  const clearMessages = () => {
    clearPlaygroundMessages();
  };

  useEffect(() => {
    if (!messages.length || !messageAreaRef.current) return;

    messageAreaRef.current.scrollTo(0, messageAreaRef.current.scrollHeight);
  }, [messages]);

  useEffect(() => {
    if (!subscriptionRequired) return;

    stop();

    if (messages.length === 1) {
      setMessages([]);
    }
  }, [messages, setMessages, stop, subscriptionRequired]);

  useEffect(() => {
    if (userPlaygroundMessages.length || aitPlaygroundMessages.length) {
      messageAreaRef.current?.scrollTo(0, messageAreaRef.current.scrollHeight);
      handleSetHistoryFromPlayground(
        userPlaygroundMessages.map(message =>
          createMessage({ role: 'user', content: message }),
        ),
      );
    }

    const lastMessageRole = messages.at(-1)?.role;
    if (lastMessageRole !== 'assistant' && !subscriptionRequired)
      handleSubmit({ preventDefault() {} }, { allowEmptySubmit: true });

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
        {mapMessagesToUI(filteredMessages)}
      </section>
      <section className="flex flex-col gap-2 mb-6 h-[20vh] max-h-[20vh] w-full items-center justify-center pt-1 sm:px-16 md:px-20 lg:w-[60vw] 3xl:w-[45vw]">
      {isLoading ? <span className='loading loading-dots loading-sm text-primary self-start'></span> : null}
        {subscriptionRequired ? (
          <button
            className="btn btn-primary text-xl text-white"
            onClick={() => setShowSubscribe(true)}
          >
            Get Unlimited Messaging!
          </button>
        ) : (
          <Input
            input={input}
            onChange={handleInputChange}
            onSubmit={handleMessageSubmit}
            ref={inputRef}
            isDisabled={subscriptionRequired}
          />
        )}
      </section>
    </>
  );
}
