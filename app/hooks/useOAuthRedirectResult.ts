'use client';

import { type Dispatch, type SetStateAction, useEffect, useRef } from 'react';

import { usePathname, useRouter } from 'next/navigation';

import { browserPopupRedirectResolver, getRedirectResult } from 'firebase/auth';

import { auth, handleRedirectResult } from '@lib/firebase/auth';

import { getUserFingerprint, loginUserWithIdToken } from '@utils';

import { useReferralStore } from '@providers/referralStoreProvider';
import { useUserStore } from '@providers/userStoreProvider';

export default function useOAuthRedirectResult({
  setIsPending,
}: {
  setIsPending: Dispatch<SetStateAction<boolean>>;
}) {
  const playgroundThreadId = useUserStore(state => state.playgroundThreadId);
  const referralCode = useReferralStore(state => state.inviterReferralCode);

  const processingRef = useRef(false);

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleRedirect = async () => {
      if (processingRef.current) return;

      const isRedirectPending =
        sessionStorage.getItem('auth_redirect_pending') === 'true';
      if (!isRedirectPending) return;

      processingRef.current = true;
      setIsPending(true);

      try {
        const result = await getRedirectResult(
          auth,
          browserPopupRedirectResolver,
        );

        if (!result) {
          sessionStorage.removeItem('auth_redirect_pending');
          setIsPending(false);
          return;
        }

        if (result.user) {
          const fingerprint = await getUserFingerprint();
          await handleRedirectResult({
            fingerprint,
            playgroundThreadId,
            providerId: 'google.com',
            result,
            ...(referralCode?.length
              ? {
                  inviterReferralCode: referralCode,
                  referralClaimedAtUTCHour: new Date().getUTCHours(),
                }
              : {}),
          });

          const idToken = (await result.user.getIdToken()) || '';
          await loginUserWithIdToken(idToken);

          sessionStorage.removeItem('auth_redirect_pending');

          if (pathname === '/login' || pathname === '/signup') {
            router.push('/');
            router.refresh();
            return;
          }

          router.refresh();
        }
      } catch (error) {
        console.error('Error handling redirect:', error);
      } finally {
        sessionStorage.removeItem('auth_redirect_pending');
        setIsPending(false);
      }
    };

    handleRedirect();
  }, [pathname, playgroundThreadId, referralCode, router, setIsPending]);
}
