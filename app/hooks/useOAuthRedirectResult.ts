'use client';

import { type Dispatch, type SetStateAction, useEffect, useRef } from 'react';

import { usePathname, useRouter } from 'next/navigation';

import { getRedirectResult } from 'firebase/auth';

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

      try {
        await auth.authStateReady();

        console.log('Auth ready, checking redirect result...');
        const result = await getRedirectResult(auth);

        console.log('Redirect Result:', result);

        if (!result) {
          setIsPending(false);
          return;
        }

        if (result.user) {
          setIsPending(true);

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
          } else {
            router.refresh();
          }
        }
      } catch (error) {
        console.error('Error handling redirect:', error);
      } finally {
        setIsPending(false);
      }
    };

    handleRedirect();
  }, [pathname, playgroundThreadId, referralCode, router, setIsPending]);
}
