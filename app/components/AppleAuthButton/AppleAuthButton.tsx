'use client';

import { type Dispatch, type SetStateAction, useCallback } from 'react';

import Image from 'next/image';

import {
  browserPopupRedirectResolver,
  OAuthProvider,
  signInWithRedirect,
} from 'firebase/auth';

import { auth } from '@lib/firebase/auth';

import appleLogo from '@public/auth/apple-logo.svg';

type AppleAuthButtonProps = {
  type?: 'small' | 'wide';
  setIsPending: Dispatch<SetStateAction<boolean>>;
};

export default function AppleAuthButton({
  type = 'wide',
  setIsPending,
}: AppleAuthButtonProps) {
  const handleAuthWithApple = useCallback(async () => {
    setIsPending(true);
    sessionStorage.setItem('auth_redirect_pending', 'true');

    try {
      const provider = new OAuthProvider('apple.com');
      provider.addScope('email');
      provider.addScope('name');

      await signInWithRedirect(auth, provider, browserPopupRedirectResolver);
    } catch (error) {
      console.error(error);
      setIsPending(false);
      sessionStorage.removeItem('auth_redirect_pending');
    }
  }, [setIsPending]);

  return (
    <button
      className={`btn btn-circle border-black bg-black px-8 ${type === 'wide' ? 'w-80' : 'btn-md px-0!'} justify-evenly text-base text-white hover:border-black! hover:bg-black! hover:opacity-80!`}
      onClick={handleAuthWithApple}
      type="button"
    >
      <Image
        src={appleLogo}
        alt="Apple icon which indicates users can sign in with their Apple accounts."
        width={24}
        height={24}
        quality={100}
        priority
      />
      {type === 'wide' && 'Continue with Apple'}
    </button>
  );
}
