'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';

import { checkEmbeddedBrowser } from '@utils';

import { useUserStore } from '@providers/userStoreProvider';

import useOAuthRedirectResult from '@hooks/useOAuthRedirectResult';

import AppleAuthButton from '@components/AppleAuthButton';
import GoogleAuthButton from '@components/GoogleAuthButton';
import Spinner from '@components/Spinner';

type HeroSSOProps = {
  userAgent: string;
};

export default function HeroSSO({ userAgent }: HeroSSOProps) {
  const [isPending, setIsPending] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('auth_redirect_pending') === 'true';
    }
    return false;
  });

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
      <div className="relative flex flex-col items-center gap-4 self-start">
        {isPending ? <Spinner isOverlay /> : null}
        <GoogleAuthButton setIsPending={setIsPending} />
        <AppleAuthButton setIsPending={setIsPending} />
      </div>
    </div>
  );
}
