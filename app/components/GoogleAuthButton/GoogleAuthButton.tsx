'use client';

import { Dispatch, SetStateAction, useCallback } from 'react';

import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';

import { loginUserWithIdToken } from '@utils';

import { signInWithGoogle } from '@lib/firebase/auth';

import { useUserStore } from '@providers/userStoreProvider';

import googleIcon from '@public/auth/google-icon.svg';

type GoogleAuthButtonProps = {
  type?: 'small' | 'wide';
  setIsPending: Dispatch<SetStateAction<boolean>>;
};

const GoogleAuthButton = ({
  type = 'wide',
  setIsPending,
}: GoogleAuthButtonProps) => {
  const playgroundThreadId = useUserStore(state => state.playgroundThreadId);
  const router = useRouter();
  const pathname = usePathname();

  const handleAuthWithGoogle = useCallback(async () => {
    setIsPending(true);

    try {
      const idToken = await signInWithGoogle(playgroundThreadId);

      await loginUserWithIdToken(idToken || '');

      if (pathname === '/login' || pathname === '/signup') {
        router.push('/');
        router.refresh();
        return;
      }

      router.refresh();
    } catch (error) {
      console.error(error);
      setIsPending(false);
    }
  }, [pathname, playgroundThreadId, router, setIsPending]);

  return (
    <button
      className={`btn btn-circle btn-primary border-primary px-8 ${type === 'wide' ? 'w-80' : 'btn-md !px-0'} justify-evenly text-base text-white`}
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
};

export default GoogleAuthButton;
