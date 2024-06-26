import { useCallback } from 'react';

import Image from 'next/image';

import { signInWithGoogle } from '@/app/lib/firebase/auth';
import googleIcon from '@/public/auth/google-icon.png';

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
      className={`btn btn-circle px-8 btn-primary ${type === 'wide' ? 'w-80' : 'btn-md !px-0'} justify-evenly text-base text-white`}
      onClick={handleAuthWithGoogle}
      type="button"
    >
      <Image
        src={googleIcon}
        alt=""
        className={`${type === 'small' && 'max-w-6 max-h-6'}`}
      />
      {type === 'wide' && 'Continue with Google'}
    </button>
  );
};

export default GoogleAuthButton;
