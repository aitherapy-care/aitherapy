'use client';

import { useCallback, useEffect, useState } from 'react';

import { api } from '@ait-convex/_generated/api';
import Loading from '@app/loading';
import { useMutation } from 'convex/react';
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
  const [showSpinner, setShowSpinner] = useState(true);

  const createPlaygroundThread = useMutation(
    api.v2.chat.createPlaygroundThread,
  );

  const { aitPlaygroundMessages, setPlaygroundThreadId, playgroundThreadId } =
    useUserStore(state => state);
  const [threadId, setThreadId] = useState(playgroundThreadId);

  const userTimezoneOffset = new Date().getTimezoneOffset() / 60;
  const userLanguage =
    typeof window !== 'undefined' ? window.navigator.language : 'en-US';

  const getThreadIdAndSet = useCallback(async () => {
    const { threadId } = await createPlaygroundThread({
      userTimezoneOffset,
      userLanguage,
    });
    setThreadId(threadId);
    setPlaygroundThreadId(threadId);
    setShowSpinner(false);
  }, [
    createPlaygroundThread,
    setPlaygroundThreadId,
    userLanguage,
    userTimezoneOffset,
  ]);

  useEffect(() => {
    if (aitPlaygroundMessages.length < MAX_ALLOWED_PLAYGROUND_MESSAGE_COUNT) {
      return;
    }

    setMode('signup');
  }, [aitPlaygroundMessages.length]);

  useEffect(() => {
    if (playgroundThreadId) {
      setShowSpinner(false);
      return;
    }

    getThreadIdAndSet();
  }, [getThreadIdAndSet, playgroundThreadId]);

  useEffect(() => {
    const handleBeforeUnload = (_event: BeforeUnloadEvent) => {
      return;
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  const setLoginMode = () => {
    setMode('login');
  };

  const setSignupMode = () => {
    setMode('signup');
  };

  return (
    <main className="bg-light-base bg-chat-bg flex h-svh w-screen flex-col items-center justify-between overflow-hidden bg-cover bg-top bg-no-repeat px-2 sm:px-6 md:bg-center">
      {showSpinner && <Loading />}
      {mode === 'login' ? (
        <motion.div
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0 }}
          className="absolute z-50 flex h-screen w-screen items-center justify-center bg-white/95 px-2 sm:px-6"
        >
          <Login setSignupMode={setSignupMode} />
        </motion.div>
      ) : null}
      {mode === 'signup' ? (
        <motion.div
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0 }}
          className="absolute z-50 flex h-screen w-screen items-center justify-center bg-white/95 px-2 sm:px-6"
        >
          <Signup setLoginMode={setLoginMode} isPlayground />
        </motion.div>
      ) : null}
      <FreeHeader />
      {threadId && !showSpinner ? (
        <FreeChatView
          threadId={playgroundThreadId}
          isDisabled={mode !== 'playground'}
        />
      ) : null}
    </main>
  );
};

export default FreeHome;
