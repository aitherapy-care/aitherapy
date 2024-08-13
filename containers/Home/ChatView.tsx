'use client';

import { useEffect } from 'react';

import socket from '@lib/socket';
import { handleReceiveTherapyMessage } from '@lib/socket/handlers';

import { Chat, Input } from '@components/Chat';

import styles from './Home.module.css';

export default function ChatView() {
  useEffect(() => {
    socket.connect();

    socket.on<SocketEvents>('ait message', handleReceiveTherapyMessage);

    return () => {
      socket.off<SocketEvents>('ait message', handleReceiveTherapyMessage);
    };
  }, []);

  return (
    <>
      <section
        className={`${styles.customScrollbar} mt-[68px] flex h-full w-full flex-col gap-y-5 overflow-y-auto overflow-x-hidden px-8 py-4 sm:mt-[72px] sm:px-16 md:mt-[76px] md:px-20 lg:w-[70vw] 3xl:w-[55vw] [&>*:first-child]:mt-auto`}
      >
        <Chat
          message={{
            sender: 'aitherapy',
            text: 'Hello! It is nice to connect with you. Is there anything on your mind that you would like to talk about today?',
          }}
        />
        <Chat
          message={{
            sender: 'User',
            text: 'Hello! It is nice to connect with you. Is there anything on your mind that you would like to talk about today?',
          }}
        />
        <Chat
          message={{
            sender: 'aitherapy',
            text: 'Hello! It is nice to connect with you. Is there anything on your mind that you would like to talk about today?',
          }}
        />
      </section>
      <section className="h-[20vh] w-full pt-1 sm:px-16 md:px-20 lg:w-[60vw] 3xl:w-[45vw]">
        <Input />
      </section>
    </>
  );
}
