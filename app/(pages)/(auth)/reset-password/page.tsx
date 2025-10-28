'use client';
import { useRef, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import {
  fetchSignInMethods,
  sendPasswordResetEmailTo,
} from '@lib/firebase/auth';

import TextInput, { TextInputHandle } from '@components/TextInput';

import aitherapyLogo from '@public/aitherapy-logo.svg';

type ResetEmailState = 'pendingEmail' | 'emailSent';

export default function ResetPassword() {
  const [resetEmailState, setResetEmailState] =
    useState<ResetEmailState>('pendingEmail');
  const [isSubmitButtonDisabled, setIsSubmitButtonDisabled] = useState(false);

  const searchParams = useSearchParams();

  const userMail = searchParams?.get('userMail') || '';

  const emailRef = useRef<TextInputHandle>(null);

  const handleSubmitMail = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const isEmailValid = emailRef.current?.checkValidity();

    if (!isEmailValid) {
      return;
    }

    setIsSubmitButtonDisabled(true);

    const signinMethodsForEmail = await fetchSignInMethods(
      emailRef.current?.getValue() || '',
    );

    if (!signinMethodsForEmail.length) {
      emailRef.current?.setHasError(true);
      emailRef.current?.setErrorText(
        'A user could not be found with this email address',
      );
      setIsSubmitButtonDisabled(false);
      return;
    }

    const userHasPasswordAuth = signinMethodsForEmail.includes('password');

    if (!userHasPasswordAuth) {
      emailRef.current?.setHasError(true);
      emailRef.current?.setErrorText(
        'Password not required for your account. Please use Google to sign in.',
      );
      setIsSubmitButtonDisabled(false);
      return;
    }

    try {
      sendPasswordResetEmailTo(emailRef.current?.getValue() || '');
    } catch (error) {
      console.error('Error sending password reset email', error);
    }

    setIsSubmitButtonDisabled(false);
    setResetEmailState('emailSent');
  };

  let statusText = (
    <h2 className="text-light-text max-w-[20rem] text-[14px] leading-6 -tracking-[0.28px] lg:max-w-none">
      We will send you an email for you to reset your
      <br className="hidden lg:block" /> password. Please enter your email
      adress.
    </h2>
  );

  let body = (
    <form className="flex flex-col gap-6" onSubmit={handleSubmitMail}>
      <TextInput
        ref={emailRef}
        placeholder="Your Email Address"
        name="Email address"
        type="email"
        value={userMail}
        required
      />
      <button
        className="btn btn-primary relative max-w-[20rem] rounded-md text-white"
        disabled={isSubmitButtonDisabled}
        aria-label="Send reset password link"
        type="submit"
      >
        {isSubmitButtonDisabled && (
          <span className="loading loading-spinner absolute left-4"></span>
        )}
        Send
      </button>
    </form>
  );

  if (resetEmailState === 'emailSent') {
    statusText = (
      <h2 className="text-light-text max-w-[20rem] text-[14px] leading-6 -tracking-[0.28px] lg:max-w-none">
        We have sent you an email with a link to reset your password. Please
        check your email.
      </h2>
    );

    body = <></>;
  }

  return (
    <div className="flex flex-col gap-3 lg:gap-6">
      <Link className="flex items-center justify-start gap-4" href="/">
        <Image
          priority
          src={aitherapyLogo}
          alt="aitherapy logo"
          width={43}
          height={35}
        />
        <span className="text-2xl leading-[88px] font-bold md:text-[2rem]">
          <span className="text-primary">ai</span>
          <span>therapy</span>
        </span>
      </Link>
      <div className="flex flex-col items-start">
        <h1 className="text-xl leading-normal font-medium md:text-[1.5rem]">
          Reset Your Password
        </h1>
        {statusText}
      </div>
      {body}
    </div>
  );
}
