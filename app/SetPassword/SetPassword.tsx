'use client';
import { useRef } from 'react';

import { useRouter } from 'next/navigation';

import { AuthLayout } from '@pages/(auth)';

import TextInput, { TextInputHandle } from '@components/TextInput';

import { signUpUserWithEmailAndPassword } from '../lib/firebase/auth';
import { loginUserWithIdToken } from '../lib/utils';

type SetPasswordProps = {
  email: string;
};

const SetPassword = ({ email }: SetPasswordProps) => {
  const passwordRef = useRef<TextInputHandle>(null);
  const passwordAgainRef = useRef<TextInputHandle>(null);

  const router = useRouter();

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

    try {
      const idToken = await signUpUserWithEmailAndPassword(
        email,
        passwordRef.current.getValue(),
      );
      await loginUserWithIdToken(idToken || '');

      router.push('/');
      router.refresh();
    } catch (error) {
      console.error('Error setting password', error);
      throw error;
    }
  };

  return (
    <AuthLayout>
      <>
        <div className="flex flex-col items-start">
          <h1 className="text-xl font-medium leading-normal md:text-[1.5rem]">
            Set Your Password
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
            placeholder="Password Again"
            name="Password Again"
            type="password"
            mustBeSameWith={passwordRef}
            required
          />
          <button
            className="btn btn-primary max-w-[20rem] text-white"
            aria-label="Set your password"
            type="submit"
          >
            Set Your Password
          </button>
        </form>
      </>
    </AuthLayout>
  );
};

export default SetPassword;
