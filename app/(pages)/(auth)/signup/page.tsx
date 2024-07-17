'use client';
import { useCallback, useRef, useState } from 'react';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

import { loginUserWithIdToken } from '@utils';

import { signInUserWithCustomToken } from '@lib/firebase/auth';

import Spinner from '@components/Spinner';
import TextInput, { TextInputHandle } from '@components/TextInput';

import GoogleAuthButton from '@/app/components/GoogleAuthButton';

type SignupError = 'email-already-in-use' | 'email-already-exists';

const Signup = () => {
  const [isPending, setIsPending] = useState(false);
  const emailRef = useRef<TextInputHandle>(null);
  const signupWithEmailRoute = '/api/auth/signup-with-email';

  const searchParams = useSearchParams();
  const router = useRouter();

  const email = searchParams.get('email') || '';

  const getIdTokenFromEmailSignup = useCallback(async (email: string) => {
    if (!email) return;

    try {
      const signupResponse = await fetch(signupWithEmailRoute, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const { signinToken: token, error } = await signupResponse.json();

      if (error) {
        throw new Error(error.code);
      }

      const idToken = await signInUserWithCustomToken(token);

      return idToken;
    } catch (error) {
      throw error;
    }
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const emailValue = emailRef.current?.getValue() || '';

    const isEmailValid = emailRef.current?.checkValidity();

    if (!isEmailValid) {
      return;
    }

    setIsPending(true);

    try {
      const idToken = await getIdTokenFromEmailSignup(emailValue);
      await loginUserWithIdToken(idToken || '');

      setIsPending(false);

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
      <GoogleAuthButton />
      <div className="divider my-1 max-w-80 before:h-[1px] before:bg-[rgba(0,0,0,0.3)] after:h-[1px] after:bg-[rgba(0,0,0,0.3)]">
        or
      </div>
      <form className="flex w-80 flex-col gap-6" onSubmit={handleSubmit}>
        <TextInput
          ref={emailRef}
          placeholder="Your Email Address"
          name="Email address"
          value={email}
          type="email"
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
};

export default Signup;
