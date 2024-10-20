'use client';

import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';

import { useChat } from '@axflow/models/react';
import { type MessageType } from '@axflow/models/shared';
import { getPlaygroundInitialMessages } from '@utils';

import { ChatMessage, Input } from '@components/Chat';

import styles from './FreeHome.module.css';
import {
  FREE_AIT_MESSAGES_KEY,
  FREE_USER_MESSAGES_KEY,
} from '@/app/config/freemium';

type FreeChatViewProps = {
  setFreeMessageCount: Dispatch<SetStateAction<number>>;
};

export default function FreeChatView({
  setFreeMessageCount,
}: FreeChatViewProps) {
  const [prevFreeUserMessages, setPrevFreeUserMessages] = useState<string[]>(
    [],
  );
  const [prevFreeAitMessages, setPrevAitMessages] = useState<string[]>([]);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messageAreaRef = useRef<HTMLElement>(null);

  const addNewUserPlaygroundMessage = (message: string) => {
    const newMessages = [...prevFreeUserMessages, message];

    setPrevFreeUserMessages(newMessages);

    localStorage.setItem(FREE_USER_MESSAGES_KEY, JSON.stringify(newMessages));
  };

  const addNewAitPlaygroundMessage = (message: string) => {
    const newMessages = [...prevFreeAitMessages, message];

    setPrevAitMessages(newMessages);
    setFreeMessageCount(newMessages.length);

    localStorage.setItem(FREE_AIT_MESSAGES_KEY, JSON.stringify(newMessages));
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

    switch (message.role) {
      case 'user':
        addNewUserPlaygroundMessage(message.content);
        break;
      case 'assistant':
        addNewAitPlaygroundMessage(message.content);
        break;
      default:
        break;
    }
  };

  const { input, messages, onChange, onSubmit, setInput } = useChat({
    url: '/api/chat',
    initialMessages: getPlaygroundInitialMessages(prevFreeUserMessages),
    body: { freeMessageLength: prevFreeAitMessages.length },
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
    setPrevFreeUserMessages(
      JSON.parse(localStorage.getItem(FREE_USER_MESSAGES_KEY) || '[]'),
    );
    onSubmit();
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
