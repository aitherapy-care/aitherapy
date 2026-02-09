'use client';
import { type Dispatch, type SetStateAction, useCallback } from 'react';

import Image from 'next/image';

import {
  browserPopupRedirectResolver,
  GoogleAuthProvider,
  signInWithRedirect,
} from 'firebase/auth';

import { auth } from '@lib/firebase/auth';

import googleIcon from '@public/auth/google-icon.svg';

type GoogleAuthButtonProps = {
  type?: 'small' | 'wide';
  setIsPending: Dispatch<SetStateAction<boolean>>;
};

export default function GoogleAuthButton({
  type = 'wide',
  setIsPending,
}: GoogleAuthButtonProps) {
  const handleAuthWithGoogle = useCallback(async () => {
    setIsPending(true);
    sessionStorage.setItem('auth_redirect_pending', 'true');

    try {
      const provider = new GoogleAuthProvider();

      await signInWithRedirect(auth, provider, browserPopupRedirectResolver);
    } catch (error) {
      console.error(error);
      setIsPending(false);
      sessionStorage.removeItem('auth_redirect_pending');
    }
  }, [setIsPending]);

  return (
    <button
      className={`btn btn-circle btn-primary border-primary px-8 ${type === 'wide' ? 'w-80' : 'btn-md px-0!'} justify-evenly text-base text-white`}
      onClick={handleAuthWithGoogle}
      type="button"
    >
      <Image
        src={googleIcon}
        alt="Google icon which indicates users can sign in with their Google accounts."
        width={24}
        height={24}
        quality={100}
        priority
      />
      {type === 'wide' && 'Continue with Google'}
    </button>
  );
}
