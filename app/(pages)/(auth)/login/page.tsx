'use client';
import { useRef, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

import { loginUserWithIdToken } from '@utils';

import { signInUserWithEmailAndPassword } from '@lib/firebase/auth';

import useEmbeddedBrowsers from '@hooks/useEmbeddedBrowsers';

import GoogleAuthButton from '@components/GoogleAuthButton';
import Spinner from '@components/Spinner';
import TextInput, { TextInputHandle } from '@components/TextInput';

import greenCheckmark from '@public/green-checkmark.svg';

type LoginError = 'user-not-found' | 'wrong-password';

export default function Login() {
  const [isPending, setIsPending] = useState(false);

  const emailRef = useRef<TextInputHandle>(null);
  const passwordRef = useRef<TextInputHandle>(null);

  const router = useRouter();
  const searchParams = useSearchParams();

  const { isEmbeddedBrowser } = useEmbeddedBrowsers();

  const redirectFrom = searchParams.get('redirect_from') || '';

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const emailValue = emailRef.current?.getValue() || '';
    const passwordValue = passwordRef.current?.getValue() || '';

    const isEmailValid = emailRef.current?.checkValidity();
    const isPasswordValid = passwordRef.current?.checkValidity();

    if (!isEmailValid || !isPasswordValid) {
      return;
    }

    try {
      const idToken = await signInUserWithEmailAndPassword(
        emailValue,
        passwordValue,
      );

      setIsPending(true);

      await loginUserWithIdToken(idToken || '');

      router.push('/');
      router.refresh();
    } catch (error: any) {
      const errorValue = `${error.message}`
        .split('auth/')[1]
        .replace(').', '') as LoginError;

      if (errorValue === 'wrong-password') {
        emailRef.current?.setHasError(true);
        passwordRef.current?.setHasError(true);
        passwordRef.current?.setErrorText('Username or password is incorrect');
      } else if (errorValue === 'user-not-found') {
        emailRef.current?.setHasError(true);
        emailRef.current?.setErrorText('No user found with this email address');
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
        {redirectFrom === 'reset-password' && (
          <div className="mb-8 flex gap-2">
            <Image src={greenCheckmark} alt="" />
            <span className="self-center text-base">
              Your password has <br className="hidden lg:block" /> successfully
              changed
            </span>
          </div>
        )}
        <h1 className="text-xl font-medium leading-normal md:text-[1.5rem]">
          Log In
        </h1>
        <h2 className="text-[14px] leading-6 -tracking-[0.28px] text-light-text">
          Welcome back.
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
      <form className="flex w-80 flex-col gap-3" onSubmit={handleSubmit}>
        <TextInput
          ref={emailRef}
          placeholder="Your Email Address"
          name="Email address"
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
          type="submit"
        >
          Log In
        </button>
        <p>
          <Link
            href="/reset-password"
            className="text-[12px] leading-normal text-gray-link underline"
          >
            Forgot Password
          </Link>
        </p>
      </form>
      <span className="mt-8 self-center text-lg">
        Don&apos;t have an account?{' '}
        <Link href="/signup" className="text-primary hover:underline">
          Sign up
        </Link>
      </span>
    </>
  );
}
