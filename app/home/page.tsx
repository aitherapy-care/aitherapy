'use client';
import { useCallback, useEffect } from 'react';

import Image from 'next/image';

import useChatStore from '@store';

import { getStarterGPTMessage } from '@actions/gptActions';

import { Input } from '@components/Chat';
import Bubble from '@components/Chat/Bubble';

import logo from '@/public/aitherapy-logo.svg';

const Home = () => {
  const messages = useChatStore(state => state.messages);
  const addGptMessage = useChatStore(state => state.addGptMessage);

  const getStarterMessage = useCallback(async () => {
    const response = await getStarterGPTMessage();
    addGptMessage(response);
  }, [addGptMessage]);

  useEffect(() => {
    getStarterMessage();
  }, [getStarterMessage]);

  const mapMessagesToChat = () =>
    messages.map(message => <Bubble message={message} key={message.text} />);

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
      <main className="relative h-screen w-screen overflow-y-scroll bg-light-base px-12 pt-36">
        {mapMessagesToChat()}
        <Input />
      </main>
    </>
  );
};

export default Home;
