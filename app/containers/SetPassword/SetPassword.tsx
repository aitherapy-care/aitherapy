'use client';
import { useRef, useState } from 'react';

import { useRouter } from 'next/navigation';

import { getUserFingerprint, loginUserWithIdToken } from '@utils';

import { AuthLayout } from '@pages/(auth)';

import { signInUserWithEmailAndPassword } from '@lib/firebase/auth';

import Spinner from '@components/Spinner';
import TextInput, { TextInputHandle } from '@components/TextInput';

type SetPasswordProps = {
  userId: string;
  email: string;
};

const SetPassword = ({ userId, email }: SetPasswordProps) => {
  const [isPending, setIsPending] = useState(false);

  const nameRef = useRef<TextInputHandle>(null);
  const passwordRef = useRef<TextInputHandle>(null);
  const passwordAgainRef = useRef<TextInputHandle>(null);

  const router = useRouter();

  const setPasswordRoute = '/api/auth/set-password';

  const getIdTokenAfterSettingPassword = async (
    name: string,
    userId: string,
    password: string,
  ) => {
    if (!userId || !password) return;

    try {
      const response = await fetch(setPasswordRoute, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          userId,
          password,
        }),
      });

      const { error } = await response.json();

      if (error) {
        throw new Error(error.code);
      }

      const fingerprint = await getUserFingerprint();

      const idToken = await signInUserWithEmailAndPassword(
        email,
        password,
        fingerprint,
      );
      return idToken;
    } catch (error) {
      throw error;
    }
  };

  const handleSetNewPassword = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const isNameValid = nameRef.current?.checkValidity();
    const isPasswordValid = passwordRef.current?.checkValidity();
    const isPasswordAgainValid = passwordAgainRef.current?.checkValidity();

    if (!isPasswordValid || !isPasswordAgainValid || !isNameValid) {
      return;
    }

    if (
      !nameRef.current?.getValue() ||
      !passwordRef.current?.getValue() ||
      !passwordAgainRef.current?.getValue()
    ) {
      return;
    }

    setIsPending(true);

    try {
      const idToken = await getIdTokenAfterSettingPassword(
        nameRef.current.getValue(),
        userId,
        passwordRef.current.getValue(),
      );

      await loginUserWithIdToken(idToken || '');

      router.push('/');
      router.refresh();
    } catch (error) {
      console.error('Error setting password', error);
      setIsPending(false);
    }
  };

  return (
    <AuthLayout>
      {isPending ? (
        <Spinner />
      ) : (
        <>
          <div className="flex flex-col items-start">
            <h1 className="text-xl leading-normal font-medium md:text-[1.5rem]">
              Complete Your Account
            </h1>
            <h2 className="text-light-text max-w-[20rem] text-[14px] leading-6 -tracking-[0.28px] lg:max-w-none">
              Please enter your name and password.
            </h2>
          </div>
          <form className="flex flex-col gap-4" onSubmit={handleSetNewPassword}>
            <TextInput
              ref={nameRef}
              placeholder="Preferred Name"
              name="Name"
              type="text"
              required
            />
            <TextInput
              ref={passwordRef}
              placeholder="Password"
              name="Password"
              type="password"
              required
            />
            <TextInput
              ref={passwordAgainRef}
              placeholder="Password Again"
              name="Password Again"
              type="password"
              mustBeSameWith={passwordRef}
              required
            />
            <button
              className="btn btn-primary max-w-[20rem] text-white"
              aria-label="Complete Your Account"
              type="submit"
            >
              Complete Your Account
            </button>
          </form>
        </>
      )}
    </AuthLayout>
  );
};

export default SetPassword;
