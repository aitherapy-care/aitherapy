'use client';
import { useEffect, useRef, useState } from 'react';

import { useRouter, useSearchParams } from 'next/navigation';

import TextInput, { TextInputHandle } from '@components/TextInput';

import {
  confirmResetPassword,
  verifyResetPassword,
} from '@/app/lib/firebase/auth';

type PasswordResetState =
  | 'pendingEmail'
  | 'pendingPasswordSet'
  | 'resetSuccess'
  | 'invalidCode';

const SetNewPassword = () => {
  const [passwordResetState, setPasswordResetState] =
    useState<PasswordResetState>('pendingEmail');
  const [pending, setPending] = useState(false);

  const passwordRef = useRef<TextInputHandle>(null);
  const passwordAgainRef = useRef<TextInputHandle>(null);

  const searchParams = useSearchParams();
  const router = useRouter();

  const actionCode = searchParams?.get('oobCode') || '';
  const mode = searchParams?.get('mode') || '';

  const handleSetNewPassword = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const isPasswordValid = passwordRef.current?.checkValidity();
    const isPasswordAgainValid = passwordAgainRef.current?.checkValidity();

    if (!isPasswordValid || !isPasswordAgainValid) {
      return;
    }

    if (
      !passwordRef.current?.getValue() ||
      !passwordAgainRef.current?.getValue()
    ) {
      return;
    }

    setPending(true);

    try {
      await confirmResetPassword(actionCode, passwordRef.current?.getValue());

      setPasswordResetState('resetSuccess');
      setPending(false);

      router.push('/signin?redirect_from=reset-password');
    } catch (error) {
      console.error('Error setting new password', error);
      setPending(false);
    }
  };

  useEffect(() => {
    switch (mode) {
      case 'resetPassword': {
        setPending(true);
        verifyResetPassword(actionCode)
          .then(() => {
            setPasswordResetState('pendingPasswordSet');
            setPending(false);
          })
          .catch(() => {
            setPending(false);
            setPasswordResetState('invalidCode');
          });
        break;
      }
      default:
        break;
    }
  }, [actionCode, mode]);

  if (pending) {
    return (
      <div className="grid h-full w-full place-items-center overflow-hidden">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  switch (passwordResetState) {
    case 'pendingPasswordSet': {
      return (
        <>
          <div className="flex flex-col items-start">
            <h1 className="text-xl font-medium leading-normal md:text-[1.5rem]">
              Set Your New Password
            </h1>
            <h2 className="max-w-[20rem] text-[14px] leading-6 -tracking-[0.28px] text-light-text lg:max-w-none">
              Please enter your new password.
            </h2>
          </div>
          <form className="flex flex-col gap-3" onSubmit={handleSetNewPassword}>
            <TextInput
              ref={passwordRef}
              placeholder="Password"
              name="Password"
              type="password"
              required
            />
            <TextInput
              ref={passwordAgainRef}
              placeholder="New Password"
              name="Password Again"
              type="password"
              mustBeSameWith={passwordRef}
              required
            />
            <button
              className="btn btn-primary max-w-[20rem] text-white"
              aria-label="Set new password"
              type="submit"
            >
              Reset
            </button>
          </form>
        </>
      );
    }
    case 'invalidCode': {
      return (
        <>
          <div className="flex flex-col items-start">
            <h1 className="text-xl font-medium leading-normal md:text-[1.5rem]">
              Invalid Reset Code
            </h1>
            <h2 className="max-w-[20rem] text-[14px] leading-6 -tracking-[0.28px] text-light-text lg:max-w-none">
              The reset code is invalid. Please try again.
            </h2>
          </div>
          <button
            className="btn btn-primary max-w-[20rem] text-white"
            aria-label="Try again"
            onClick={() => router.push('/reset-password')}
          >
            Try Again
          </button>
        </>
      );
    }
    default:
      break;
  }
};

export default SetNewPassword;
