'use client';
import { useCallback, useEffect } from 'react';
import Image from 'next/image';

import useChatStore from '@store';

import { Input } from '@components/Chat';

import logo from '@/public/aitherapy-logo.svg';

import getStarterGPTMessage from '@/app/actions/gptActions/getStarterGPTMessage';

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
    messages.map(message => {
      if (message.sender === 'user') {
        return (
          <div className="chat chat-end" key={message.text}>
            <div className="chat-bubble chat-bubble-primary text-white">
              {message.text}
            </div>
          </div>
        );
      } else {
        return (
          <div className="chat chat-start" key={message.text}>
            <div className="chat-bubble chat-bubble-primary text-white">
              {message.text}
            </div>
          </div>
        );
      }
    });

  return (
    <>
      <header className="fixed top-0 px-16 bg-white w-screen shadow-sm z-10">
        <div className="flex-1 flex py-4 justify-start items-center gap-2">
          <Image src={logo} width={24} height={24} alt="aitherapy logo" />
          <span className="text-sm md:text-xl font-bold">
            <span className="text-primary">ai</span>
            <span>therapy</span>
          </span>
        </div>
      </header>
      <main className="h-screen w-screen bg-light-base overflow-y-scroll relative pt-36 px-12">
        {mapMessagesToChat()}
        <Input />
      </main>
    </>
  );
};

export default Home;
