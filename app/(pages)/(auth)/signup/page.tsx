'use client';
import { useRef, useState } from 'react';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

import { loginUserWithIdToken } from '@utils';

import { signUpUserWithEmailAndPassword } from '@lib/firebase/auth';

import useEmbeddedBrowsers from '@hooks/useEmbeddedBrowsers';

import GoogleAuthButton from '@components/GoogleAuthButton';
import Spinner from '@components/Spinner';
import TextInput, { TextInputHandle } from '@components/TextInput';

type SignupError = 'email-already-in-use' | 'email-already-exists';

export default function Signup() {
  const [isPending, setIsPending] = useState(false);
  const nameRef = useRef<TextInputHandle>(null);
  const emailRef = useRef<TextInputHandle>(null);
  const passwordRef = useRef<TextInputHandle>(null);

  const searchParams = useSearchParams();
  const router = useRouter();

  const { isEmbeddedBrowser } = useEmbeddedBrowsers();

  const email = searchParams.get('email') || '';

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nameValue = nameRef.current?.getValue() || '';
    const emailValue = emailRef.current?.getValue() || '';
    const passwordValue = passwordRef.current?.getValue() || '';

    const isNameValid = nameRef.current?.checkValidity();
    const isEmailValid = emailRef.current?.checkValidity();
    const isPasswordValid = passwordRef.current?.checkValidity();

    if (!isNameValid || !isEmailValid || !isPasswordValid) {
      return;
    }

    try {
      const idToken = await signUpUserWithEmailAndPassword(
        emailValue,
        passwordValue,
        nameValue,
      );

      setIsPending(true);

      await loginUserWithIdToken(idToken || '');

      router.push('/');
      router.refresh();
    } catch (error: any) {
      const errorValue = `${error.message}`
        .split('auth/')[1]
        .replace(').', '') as SignupError;

      if (
        errorValue === 'email-already-in-use' ||
        errorValue === 'email-already-exists'
      ) {
        emailRef.current?.setHasError(true);
        emailRef.current?.setErrorText('This email is already in use');
      }

      setIsPending(false);
    }
  };

  if (isPending) {
    return <Spinner />;
  }

  return (
    <>
      <div className="flex flex-col items-start">
        <h1 className="text-xl font-medium leading-normal md:text-[1.5rem]">
          Sign Up
        </h1>
        <h2 className="text-[14px] leading-6 -tracking-[0.28px] text-light-text">
          Start your journey today.
        </h2>
      </div>
      {!isEmbeddedBrowser && (
        <>
          <GoogleAuthButton />
          <div className="divider my-1 max-w-80 before:h-[1px] before:bg-[rgba(0,0,0,0.3)] after:h-[1px] after:bg-[rgba(0,0,0,0.3)]">
            or
          </div>
        </>
      )}
      <form className="flex w-80 flex-col gap-6" onSubmit={handleSubmit}>
        <TextInput
          ref={nameRef}
          placeholder="Preferred Name"
          name="Preferred name"
          type="text"
          required
        />
        <TextInput
          ref={emailRef}
          placeholder="Your Email Address"
          name="Email address"
          value={email}
          type="email"
          required
        />
        <TextInput
          ref={passwordRef}
          placeholder="Password"
          name="Password"
          type="password"
          required
        />
        <button
          className="btn btn-primary mb-3 text-base text-white"
          aria-label="Sign Up"
        >
          Sign Up
        </button>
        <p className="max-w-64 text-xs text-slate-400">
          By signing up, you agree to the aitherapy&apos;s{' '}
          <Link href="/terms-and-conditions" className="underline">
            Terms and Conditions
          </Link>{' '}
          and{' '}
          <Link href="/privacy-policy" className="underline">
            Privacy Policy
          </Link>
          .
        </p>
      </form>
      <span className="mt-8 self-center text-lg">
        Already have an account?{' '}
        <Link href="/login" className="text-primary hover:underline">
          Log in
        </Link>
      </span>
    </>
  );
}
