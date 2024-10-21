'use client';
import { useEffect, useState } from 'react';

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
    <main className="flex h-[100svh] w-screen flex-col items-center justify-between overflow-hidden bg-light-base px-2 sm:px-6">
      {mode === 'login' && (
        <div className="absolute z-50 flex h-screen w-screen items-center justify-center bg-white bg-opacity-90">
          <Login setSignupMode={setSignupMode} />
        </div>
      )}
      {mode === 'signup' && (
        <div className="absolute z-50 flex h-screen w-screen items-center justify-center bg-white bg-opacity-90">
          <Signup setLoginMode={setLoginMode} />
        </div>
      )}
      <FreeHeader />
      <FreeChatView isDisabled={mode !== 'playground'} />
    </main>
  );
};

export default FreeHome;
