import { useCallback } from 'react';

import Image from 'next/image';

import { signInWithGoogle } from '@/app/lib/firebase/auth';
import googleIcon from '@/public/auth/google-icon.svg';

type GoogleAuthButtonProps = {
  type?: 'small' | 'wide';
};

const GoogleAuthButton = ({ type = 'wide' }: GoogleAuthButtonProps) => {
  const handleAuthWithGoogle = useCallback(async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error(error);
    }
  }, []);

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
