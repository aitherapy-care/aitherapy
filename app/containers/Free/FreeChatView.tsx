'use client';

import { useEffect, useRef } from 'react';

import type { Message } from 'ai';
import { useChat } from 'ai/react';

import { useUserStore } from '@providers/userStoreProvider';

import { ChatMessage, Input } from '@components/Chat';

import styles from './FreeHome.module.css';

type FreeChatViewProps = {
  isDisabled: boolean;
};

export default function FreeChatView({ isDisabled }: FreeChatViewProps) {
  const {
    aitPlaygroundMessages,
    userPlaygroundMessages,
    receiveAitPlaygroundMessage,
    receiveUserPlaygroundMessage,
  } = useUserStore(state => state);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messageAreaRef = useRef<HTMLElement>(null);

  const onFinish = (message: Message) => {
    if (message.content.length === 0) return;

    switch (message.role) {
      case 'user':
        receiveUserPlaygroundMessage(message.content);
        break;
      case 'assistant':
        receiveAitPlaygroundMessage(message.content);
        break;
      default:
        break;
    }
  };

  const { input, isLoading, messages, handleInputChange, handleSubmit, setInput } =
    useChat({
      api: '/api/chat',
      body: {
        freeMessageLength: aitPlaygroundMessages.length,
        userPlaygroundMessages,
      },
      onFinish,
    });

  const handleMessageSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    handleSubmit(event);
    receiveUserPlaygroundMessage(input);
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

  useEffect(() => {
    if (!messages.length || !messageAreaRef.current) return;

    messageAreaRef.current.scrollTo(0, messageAreaRef.current.scrollHeight);
  }, [messages]);

  useEffect(() => {
    handleSubmit({ preventDefault() {} }, { allowEmptySubmit: true });
    if (inputRef.current) {
      inputRef.current.focus();
    }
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
      <section className="flex flex-col gap-2 mb-6 h-[20vh] max-h-[20vh] w-full pt-1 sm:px-16 md:px-20 lg:w-[60vw] 3xl:w-[45vw]">
        {isLoading ? <span className='loading loading-dots loading-sm text-primary'></span> : null}
        <Input
          isDisabled={isDisabled}
          input={input}
          onChange={handleInputChange}
          onSubmit={handleMessageSubmit}
          ref={inputRef}
        />
      </section>
    </>
  );
}
