'use client';
import { Dispatch, SetStateAction, useCallback } from 'react';

import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';

import { GoogleAuthProvider, signInWithRedirect } from 'firebase/auth';

import { auth, signInWithGoogle } from '@lib/firebase/auth';

import { getUserFingerprint, loginUserWithIdToken } from '@utils';

import { useUserStore } from '@providers/userStoreProvider';

import googleIcon from '@public/auth/google-icon.svg';

type GoogleAuthButtonProps = {
  type?: 'small' | 'wide';
  setIsPending: Dispatch<SetStateAction<boolean>>;
  referralCode?: string;
};

const GoogleAuthButton = ({
  type = 'wide',
  setIsPending,
  referralCode,
}: GoogleAuthButtonProps) => {
  const playgroundThreadId = useUserStore(state => state.playgroundThreadId);
  const router = useRouter();
  const pathname = usePathname();

  const handleAuthWithGoogle = useCallback(async () => {
    setIsPending(true);

    try {
      // const fingerprint = await getUserFingerprint();
      const provider = new GoogleAuthProvider();
    provider.setCustomParameters({
      prompt: 'select_account'
    });
          console.log('🚀 Starting redirect...');
    console.log('Current URL:', window.location.href);
    console.log('Auth domain:', auth.app.options.authDomain);
    console.log('API key:', auth.app.options.apiKey?.substring(0, 10) + '...');
    await signInWithRedirect(auth, provider);
      // await signInWithGoogle({
      //   playgroundThreadId,
      //   fingerprint,
      //   ...(referralCode && referralCode.length
      //     ? {
      //         inviterReferralCode: referralCode,
      //         referralClaimedAtUTCHour: new Date().getUTCHours(),
      //       }
      //     : {}),
      // });

      // await loginUserWithIdToken(idToken || '');

      // if (pathname === '/login' || pathname === '/signup') {
      //   router.push('/');
      //   router.refresh();
      //   return;
      // }

      // router.refresh();
    } catch (error) {
      console.error(error);
      setIsPending(false);
    }
  }, [pathname, playgroundThreadId, referralCode, router, setIsPending]);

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
};

export default GoogleAuthButton;
