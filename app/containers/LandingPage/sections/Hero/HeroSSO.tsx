'use client';
import type { Dispatch, SetStateAction } from 'react';
import toast from 'react-hot-toast';

import { checkEmbeddedBrowser } from '@utils';

import { useUserStore } from '@providers/userStoreProvider';

import useOAuthRedirectResult from '@hooks/useOAuthRedirectResult';

import AppleAuthButton from '@components/AppleAuthButton';
import GoogleAuthButton from '@components/GoogleAuthButton';

type HeroSSOProps = {
  userAgent: string;
  setIsPending: Dispatch<SetStateAction<boolean>>;
};

export default function HeroSSO({ userAgent, setIsPending }: HeroSSOProps) {
  useOAuthRedirectResult({ setIsPending });

  const isEmbeddedBrowser = checkEmbeddedBrowser(userAgent);

  const { isAccountDeletedRecently, setAccountDeletedRecently } = useUserStore(
    state => state,
  );

  if (isAccountDeletedRecently) {
    toast.success('Account deleted successfully.', {
      position: 'top-right',
    });
    setAccountDeletedRecently(false);
  }

  if (isEmbeddedBrowser) return null;

  return (
    <div>
      <div className="divider max-w-80 before:h-px before:bg-[rgba(0,0,0,0.3)] after:h-px after:bg-[rgba(0,0,0,0.3)]">
        or
      </div>
      <div className="flex flex-col items-center gap-4 self-start">
        <GoogleAuthButton setIsPending={setIsPending} />
        <AppleAuthButton setIsPending={setIsPending} />
      </div>
    </div>
  );
}
