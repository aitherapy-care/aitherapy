'use client';
import { useRef, useState } from 'react';

import { useSearchParams } from 'next/navigation';

import TextInput, { TextInputHandle } from '@components/TextInput';

import {
  fetchSignInMethods,
  sendPasswordResetEmailTo,
} from '@/app/lib/firebase/auth';

type ResetEmailState = 'pendingEmail' | 'emailSent';

const ResetPassword = () => {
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

    console.log('signinMethodsForEmail', signinMethodsForEmail);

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
    <h2 className="max-w-[20rem] text-[14px] leading-6 -tracking-[0.28px] text-light-text lg:max-w-none">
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
        className="btn btn-primary relative max-w-[20rem] text-white"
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
      <h2 className="max-w-[20rem] text-[14px] leading-6 -tracking-[0.28px] text-light-text lg:max-w-none">
        We have sent you an email with a link to reset your password. Please
        check your email.
      </h2>
    );

    body = <></>;
  }

  return (
    <>
      <div className="flex flex-col items-start">
        <h1 className="text-xl font-medium leading-normal md:text-[1.5rem]">
          Reset Your Password
        </h1>
        {statusText}
      </div>
      {body}
    </>
  );
};

export default ResetPassword;
