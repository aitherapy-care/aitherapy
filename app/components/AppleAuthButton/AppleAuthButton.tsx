'use client';

import { Dispatch, SetStateAction, useCallback } from 'react';

import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';

import { loginUserWithIdToken } from '@utils';

import { signInWithApple } from '@lib/firebase/auth';

import { useUserStore } from '@providers/userStoreProvider';

import appleLogo from '@public/auth/apple-logo.svg';

type AppleAuthButtonProps = {
  type?: 'small' | 'wide';
  setIsPending: Dispatch<SetStateAction<boolean>>;
};

const AppleAuthButton = ({
  type = 'wide',
  setIsPending,
}: AppleAuthButtonProps) => {
  const playgroundThreadId = useUserStore(state => state.playgroundThreadId);
  const router = useRouter();
  const pathname = usePathname();

  const handleAuthWithApple = useCallback(async () => {
    setIsPending(true);

    try {
      const idToken = await signInWithApple(playgroundThreadId);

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
  }, [pathname, router, setIsPending]);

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
};

export default AppleAuthButton;
