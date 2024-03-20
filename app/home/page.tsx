'use client';
import React, { useEffect, useState } from 'react';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCookies } from 'next-client-cookies';

import { getIsUserSubscribed } from '@utils';
import { motion } from 'framer-motion';

import { onAuthStateChanged } from '@lib/firebase/auth';

import logo from '@/public/aitherapy-logo.svg';
import welcomeBg from '@/public/welcome-bg.svg';

const Home = () => {
  const [authPending, setAuthPending] = useState(true);

  const router = useRouter();

  const cookies = useCookies();

  useEffect(() => {
    onAuthStateChanged(user => {
      if (!user || !user.email) {
        router.push('/');
        return;
      }

      const redirectIfNotSubscribed = async (userEmail: string) => {
        const userSubscribed = await getIsUserSubscribed(userEmail);
        !userSubscribed && router.push('/subscribe');
        return;
      };

      redirectIfNotSubscribed(user.email);

      setAuthPending(false);
    });
  }, [cookies, router]);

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
      <motion.div
        className="absolute left-0 top-0 z-50 flex h-svh w-screen flex-col items-center justify-center bg-white"
        animate={{ opacity: 0, transitionEnd: { display: 'none' } }}
        transition={{ delay: 3, duration: 1.5 }}
      >
        <Image
          src={welcomeBg}
          fill
          alt="background image"
          className="object-cover object-center"
        />
        <motion.span
          className="text-2xl font-bold sm:leading-10 md:text-[2rem] md:leading-[5.5rem]"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Welcome to <span className="text-primary">ai</span>
          therapy!
        </motion.span>
        <motion.span
          className="text-sm leading-10 md:text-[1.5rem] md:leading-[5.5rem]"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Your Personal Mental Health Companion
        </motion.span>
      </motion.div>
      <iframe
        src="https://interfaces.zapier.com/embed/chatbot/clt0gjjo0001713fn6tjm5og1"
        allow="clipboard-write *"
        className="mt-[10vh] h-svh w-screen lg:mt-[60vh]"
      ></iframe>
    </main>
  );
};

export default Home;
