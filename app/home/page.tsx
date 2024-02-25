'use client';
import React, { useEffect, useState } from 'react';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { onAuthStateChanged } from '@lib/firebase/auth';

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

  if (authPending) {
    return (
      <div className="grid h-screen w-screen place-items-center overflow-hidden">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <main className="h-screen w-screen overflow-hidden bg-light-base">
      <header className="fixed top-0 z-10 w-screen bg-white px-4 shadow-sm md:px-16">
        <div className="flex flex-1 items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <Image src={logo} width={24} height={24} alt="aitherapy logo" />
            <span className="text-sm font-bold md:text-xl">
              <span className="text-primary">ai</span>
              <span>therapy</span>
            </span>
          </div>
          <div className="rounded-full border-[1px] border-gray-light bg-light-base px-4 py-2 text-sm font-semibold md:px-8 md:text-lg">
            Free{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Beta
            </span>
          </div>
        </div>
      </header>
      <iframe
        src="https://interfaces.zapier.com/embed/chatbot/clt0gjjo0001713fn6tjm5og1"
        allow="clipboard-write *"
        className="mt-[10vh] h-svh w-screen lg:mt-[60vh]"
        width="100%"
      ></iframe>
    </main>
  );
};

export default Home;
