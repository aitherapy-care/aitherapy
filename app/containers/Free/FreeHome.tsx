'use client';
import { useEffect, useState } from 'react';

import { motion } from 'framer-motion';

import { useUserStore } from '@providers/userStoreProvider';

import { MAX_ALLOWED_PLAYGROUND_MESSAGE_COUNT } from '@config/freemium';

import Login from '../Login/Login';
import Signup from '../Signup/Signup';
import FreeChatView from './FreeChatView';
import FreeHeader from './FreeHeader';

type PlaygroundMode = 'playground' | 'signup' | 'login';

const FreeHome = () => {
  const [mode, setMode] = useState<PlaygroundMode>('playground');

  const freeMessageCount = useUserStore(
    state => state.aitPlaygroundMessages.length,
  );

  useEffect(() => {
    if (freeMessageCount < MAX_ALLOWED_PLAYGROUND_MESSAGE_COUNT) {
      return;
    }

    setMode('signup');
  }, [freeMessageCount]);

  const setLoginMode = () => {
    setMode('login');
  };

  const setSignupMode = () => {
    setMode('signup');
  };

  return (
    <main className="flex h-[100svh] w-screen flex-col items-center justify-between overflow-hidden bg-light-base bg-chat-bg bg-cover bg-top bg-no-repeat px-2 sm:px-6 md:bg-center">
      {mode === 'login' && (
        <motion.div
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0 }}
          className="absolute z-50 flex h-screen w-screen items-center justify-center bg-white bg-opacity-90"
        >
          <Login setSignupMode={setSignupMode} />
        </motion.div>
      )}
      {mode === 'signup' && (
        <motion.div
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0 }}
          className="absolute z-50 flex h-screen w-screen items-center justify-center bg-white bg-opacity-90"
        >
          <Signup setLoginMode={setLoginMode} isPlayground />
        </motion.div>
      )}
      <FreeHeader />
      <FreeChatView isDisabled={mode !== 'playground'} />
    </main>
  );
};

export default FreeHome;
