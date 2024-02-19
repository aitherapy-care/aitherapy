'use client';
import React, { useCallback, useEffect, useRef, useState } from 'react';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { onAuthStateChanged } from '@lib/firebase/auth';

import useChatStore from '@store';

import { getStarterGPTMessage } from '@actions/gptActions';

import { Input } from '@components/Chat';
import Bubble from '@components/Chat/Bubble';

// import { freeBetaTooltipText } from './config';
import logo from '@/public/aitherapy-logo.svg';

const Home = () => {
  const [authPending, setAuthPending] = useState(true);

  const router = useRouter();

  useEffect(() => {
    onAuthStateChanged(user => {
      if (!user) {
        router.push('/');
      }
      setAuthPending(false);
    });
  }, [router]);

  const messageContainerRef = useRef<HTMLDivElement>(null);

  const messages = useChatStore(state => state.messages);
  const addPendingGptMessageToStore = useChatStore(
    state => state.addPendingGptMessage,
  );
  const setGptMessageText = useChatStore(state => state.setGptMessageText);

  const getStarterMessage = useCallback(async () => {
    addPendingGptMessageToStore();
    const response = await getStarterGPTMessage();
    setGptMessageText(response);
  }, [addPendingGptMessageToStore, setGptMessageText]);

  useEffect(() => {
    getStarterMessage();
  }, [getStarterMessage]);

  useEffect(() => {
    scrollToBottom();
  });

  const mapMessagesToChat = () =>
    React.Children.toArray(
      messages.map(message => <Bubble message={message} />),
    );

  const scrollToBottom = () => {
    if (!messageContainerRef.current) {
      return;
    }

    messageContainerRef.current.scrollTop =
      messageContainerRef.current.scrollHeight;
  };

  if (authPending) {
    return (
      <div className="grid h-screen w-screen place-items-center overflow-hidden">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <>
      <header className="fixed top-0 z-10 w-screen bg-white px-4 shadow-sm md:px-16">
        <div className="flex flex-1 items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <Image src={logo} width={24} height={24} alt="aitherapy logo" />
            <span className="text-sm font-bold md:text-xl">
              <span className="text-primary">ai</span>
              <span>therapy</span>
            </span>
          </div>
          {/* <div
            className="tooltip tooltip-bottom tooltip-primary text-wrap break-words rounded-full before:max-w-52"
            data-tip={freeBetaTooltipText}
          > */}
          <div className="border-gray-light rounded-full border-[1px] bg-light-base px-4 py-2 text-sm font-semibold md:px-8 md:text-lg">
            Free{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Beta
            </span>
          </div>
          {/* </div> */}
        </div>
      </header>
      <main className="flex h-screen w-screen flex-col bg-light-base">
        <div
          ref={messageContainerRef}
          className="flex h-full w-full flex-col items-stretch overflow-x-hidden overflow-y-scroll px-6 pb-4 pt-24 lg:px-12"
        >
          {mapMessagesToChat()}
        </div>
        <div className="flex w-screen items-center justify-center py-8">
          <Input />
        </div>
      </main>
    </>
  );
};

export default Home;
