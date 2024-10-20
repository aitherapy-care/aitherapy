'use client';

import { useEffect, useRef } from 'react';

import { useChat } from '@axflow/models/react';
import { type MessageType } from '@axflow/models/shared';
import { getInitialMessages } from '@utils';

import { useUserStore } from '@providers/userStoreProvider';

import { ChatMessage, Input } from '@components/Chat';

import styles from './Home.module.css';
import {
  FREE_AIT_MESSAGES_KEY,
  FREE_USER_MESSAGES_KEY,
} from '@/app/config/freemium';

type ChatViewProps = {
  uid: string;
  userName: string;
  userHistory: string | null;
};

export default function ChatView({
  uid,
  userName,
  userHistory,
}: ChatViewProps) {
  const receiveAitMessage = useUserStore(state => state.receiveAitMessage);

  let userPlaygroundMessages = [];
  let aitPlaygroundMessages = [];

  if (typeof window !== undefined) {
    userPlaygroundMessages = JSON.parse(
      localStorage.getItem(FREE_USER_MESSAGES_KEY) || '[]',
    );
    aitPlaygroundMessages = JSON.parse(
      localStorage.getItem(FREE_AIT_MESSAGES_KEY) || '[]',
    );
  }

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messageAreaRef = useRef<HTMLElement>(null);

  const handleSetNewHistory = async (message: MessageType) => {
    const setHistoryEndpoint = `/api/user/${uid}/set-history`;
    await fetch(setHistoryEndpoint, {
      method: 'POST',
      body: JSON.stringify({
        message,
      }),
    });
  };

  const updateUserStats = async () => {
    const updateStatsEndpoint = `/api/user/${uid}/update-stats`;
    await fetch(updateStatsEndpoint, {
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

  const onNewMessage = (message: MessageType) => {
    if (message.content.length === 0) return;

    if (message.role === 'assistant') {
      receiveAitMessage();
      updateUserStats();
      return;
    }

    handleSetNewHistory(message);
  };

  const { input, messages, onChange, onSubmit, setInput } = useChat({
    url: '/api/chat',
    initialMessages: getInitialMessages(
      userName,
      userHistory,
      userPlaygroundMessages,
      aitPlaygroundMessages,
    ),
    onMessagesChange,
    onNewMessage,
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    onSubmit(event);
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

  const mapMessagesToUI = (messagesToMap: MessageType[]) =>
    messagesToMap.map(({ content, id, role }) => (
      <ChatMessage content={content} role={role} key={id} />
    ));

  useEffect(() => {
    const lastMessageRole = messages.at(-1)?.role;
    if (lastMessageRole !== 'assistant') onSubmit();
    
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
          onChange={onChange}
          onSubmit={handleSubmit}
          ref={inputRef}
        />
      </section>
    </>
  );
}
