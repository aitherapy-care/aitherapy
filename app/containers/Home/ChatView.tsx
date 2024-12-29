'use client';

import { useEffect, useRef } from 'react';

import { getInitialMessages } from '@utils';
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
};

export default function ChatView({
  uid,
  userName,
  userHistory,
  authCookie,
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

  const handleSetHistoryFromPlayground = async (messages: string[]) => {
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

  const onMessagesChange = () => {
    if (!messageAreaRef.current) return;

    messageAreaRef.current.scrollTo(
      0,
      messageAreaRef.current.scrollHeight + 16,
    );
  };

  const onFinish = (message: Message) => {
    console.log('onFinish');
    console.log('message', message);
    if (message.content.length === 0) return;

    if (message.role === 'assistant') {
      receiveAitMessage();
      updateUserStats();
      return;
    }

    handleSetNewHistory(message);
  };

  const { input, messages, handleInputChange, handleSubmit, setInput } =
    useChat({
      api: '/api/chat',
      initialMessages: getInitialMessages(
        userName,
        userHistory,
        userPlaygroundMessages,
        aitPlaygroundMessages,
      ),
      // onMessagesChange,
      onFinish,
    });

  const handleMessageSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    console.log('handleMessageSubmit');
    handleSubmit(event);
    setInput('');

    if (inputRef.current) {
      inputRef.current.style.height = '64px';
    }

    if (messageAreaRef.current) {
      messageAreaRef.current.scrollTo(0, messageAreaRef.current.scrollHeight);
    }
  };

  const filteredMessages = messages.filter(
    message => !(message.role === 'system') && message.content.length > 0,
  );

  const mapMessagesToUI = (messagesToMap: Message[]) =>
    messagesToMap.map(({ content, id, role }) => (
      <ChatMessage content={content} role={role} key={id} />
    ));

  useEffect(() => {
    if (userPlaygroundMessages.length || aitPlaygroundMessages.length) {
      messageAreaRef.current?.scrollTo(0, messageAreaRef.current.scrollHeight);
      handleSetHistoryFromPlayground(userPlaygroundMessages);
    }

    clearPlaygroundMessages();

    const lastMessageRole = messages.at(-1)?.role;
    if (lastMessageRole !== 'assistant')
      handleSubmit({ preventDefault() {} }, { allowEmptySubmit: true });

    if (inputRef.current) {
      inputRef.current.focus();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <section
        className={`${styles.customScrollbar} mt-[68px] flex h-full w-full flex-col gap-y-5 overflow-y-auto overflow-x-hidden px-4 py-4 sm:mt-[72px] sm:px-16 md:mt-[76px] md:px-20 lg:w-[70vw] 3xl:w-[55vw] [&>*:first-child]:mt-auto`}
        ref={messageAreaRef}
      >
        {mapMessagesToUI(filteredMessages)}
      </section>
      <section className="mb-6 h-[20vh] max-h-[20vh] w-full pt-1 sm:px-16 md:px-20 lg:w-[60vw] 3xl:w-[45vw]">
        <Input
          input={input}
          onChange={handleInputChange}
          onSubmit={handleMessageSubmit}
          ref={inputRef}
        />
      </section>
    </>
  );
}
