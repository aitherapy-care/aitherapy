'use client';

import { useEffect, useRef, useState } from 'react';

import { useChat } from '@axflow/models/react';
import { type MessageType } from '@axflow/models/shared';
import { getInitialMessages } from '@utils';

import useUserHistory from '@hooks/useUserHistory';

import { ChatMessage, Input } from '@components/Chat';

import styles from './Home.module.css';

type ChatViewProps = {
  uid: string;
  userName: string;
};

export default function ChatView({ uid, userName }: ChatViewProps) {
  const [_, setInitialMessages] = useState<MessageType[]>([]);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messageAreaRef = useRef<HTMLElement>(null);
  const { data: userHistoryData } = useUserHistory(uid);

  const handleSetNewHistory = (message: MessageType) => {
    const setHistoryEndpoint = `/api/user/${uid}/set-history`;
    fetch(setHistoryEndpoint, {
      method: 'POST',
      body: JSON.stringify({
        message,
        userName,
      }),
    });
  };

  const onMessagesChange = (updatedMessages: MessageType[]) => {
    if (!messageAreaRef.current) return;

    // const lastMessageType = updatedMessages.at(-1)?.role;
    messageAreaRef.current.scrollTo(
      0,
      messageAreaRef.current.scrollHeight + 16,
    );
  };

  const onNewMessage = (message: MessageType) => {
    if (message.role !== 'user' || message.content.length === 0) return;

    handleSetNewHistory(message);
  };

  const { input, messages, onChange, onSubmit, setInput } = useChat({
    url: '/api/chat',
    initialMessages: getInitialMessages(
      userName,
      userHistoryData?.userSummary.summary,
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
    onSubmit();
    if (inputRef.current) {
      inputRef.current.focus();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setInitialMessages(userHistoryData);
  }, [userHistoryData]);

  return (
    <>
      <section
        className={`${styles.customScrollbar} mt-[68px] flex h-full w-full flex-col gap-y-5 overflow-y-auto overflow-x-hidden px-8 py-4 sm:mt-[72px] sm:px-16 md:mt-[76px] md:px-20 lg:w-[70vw] 3xl:w-[55vw] [&>*:first-child]:mt-auto`}
        ref={messageAreaRef}
      >
        {mapMessagesToUI(filteredMessages)}
      </section>
      <section className="mb-2 h-[20vh] max-h-[20vh] w-full pt-1 sm:px-16 md:px-20 lg:w-[60vw] 3xl:w-[45vw]">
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
