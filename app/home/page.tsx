'use client';
import React, { useCallback, useEffect } from 'react';

import Image from 'next/image';

import useChatStore from '@store';

import { getStarterGPTMessage } from '@actions/gptActions';

import { Input } from '@components/Chat';
import Bubble from '@components/Chat/Bubble';

import logo from '@/public/aitherapy-logo.svg';

const Home = () => {
  const messages = useChatStore(state => state.messages);
  const addPendingGptMessageToStore = useChatStore(state => state.addPendingGptMessage);
  const setGptMessageText = useChatStore(state => state.setGptMessageText);

  const getStarterMessage = useCallback(async () => {
    addPendingGptMessageToStore();
    const response = await getStarterGPTMessage();
    setGptMessageText(response);
  }, [addPendingGptMessageToStore, setGptMessageText]);

  useEffect(() => {
    getStarterMessage();
  }, [getStarterMessage]);

  const mapMessagesToChat = () =>
    React.Children.toArray(
      messages.map(message => <Bubble message={message} />),
    );

  return (
    <>
      <header className="fixed top-0 z-10 w-screen bg-white px-16 shadow-sm">
        <div className="flex flex-1 items-center justify-start gap-2 py-4">
          <Image src={logo} width={24} height={24} alt="aitherapy logo" />
          <span className="text-sm font-bold md:text-xl">
            <span className="text-primary">ai</span>
            <span>therapy</span>
          </span>
        </div>
      </header>
      <main className="flex h-screen w-screen flex-col bg-light-base">
        <div className="flex h-full w-full flex-col items-stretch overflow-x-hidden overflow-y-scroll px-6 lg:px-12 pb-4 pt-24">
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
