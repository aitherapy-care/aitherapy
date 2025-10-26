'use client';

import { Dispatch, SetStateAction, useCallback } from 'react';

import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';

import { getUserFingerprint, loginUserWithIdToken } from '@utils';

import { signInWithApple } from '@lib/firebase/auth';

import { useUserStore } from '@providers/userStoreProvider';

import appleLogo from '@public/auth/apple-logo.svg';

type AppleAuthButtonProps = {
  type?: 'small' | 'wide';
  setIsPending: Dispatch<SetStateAction<boolean>>;
  referralCode?: string;
};

const AppleAuthButton = ({
  type = 'wide',
  setIsPending,
  referralCode,
}: AppleAuthButtonProps) => {
  const playgroundThreadId = useUserStore(state => state.playgroundThreadId);
  const router = useRouter();
  const pathname = usePathname();

  const handleAuthWithApple = useCallback(async () => {
    setIsPending(true);

    try {
      const fingerprint = await getUserFingerprint();
      const idToken = await signInWithApple({
        playgroundThreadId,
        fingerprint,
        ...(referralCode && referralCode.length
          ? {
              inviterReferralCode: referralCode,
              referralClaimedAtUTCHour: new Date().getUTCHours(),
            }
          : {}),
      });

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
  }, [pathname, playgroundThreadId, referralCode, router, setIsPending]);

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
