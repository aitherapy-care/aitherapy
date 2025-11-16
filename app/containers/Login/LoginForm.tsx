'use client';
import { useRef, useState } from 'react';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { signInUserWithEmailAndPassword } from '@lib/firebase/auth';

import { getUserFingerprint, loginUserWithIdToken } from '@utils';

import { useUserStore } from '@providers/userStoreProvider';

import useEmbeddedBrowsers from '@hooks/useEmbeddedBrowsers';
import useOAuthRedirectResult from '@hooks/useOAuthRedirectResult';

import AppleAuthButton from '@components/AppleAuthButton';
import GoogleAuthButton from '@components/GoogleAuthButton';
import Spinner from '@components/Spinner';
import TextInput, { TextInputHandle } from '@components/TextInput';

type LoginError = 'user-not-found' | 'wrong-password';

type LoginFormProps = {
  center?: boolean;
};

export default function LoginForm({ center }: LoginFormProps) {
  const [isPending, setIsPending] = useState(false);

  useOAuthRedirectResult({ setIsPending });

  const emailRef = useRef<TextInputHandle>(null);
  const passwordRef = useRef<TextInputHandle>(null);

  const { clearPlaygroundMessages } = useUserStore(state => state);

  const { isEmbeddedBrowser } = useEmbeddedBrowsers();

  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const emailValue = emailRef.current?.getValue() || '';
    const passwordValue = passwordRef.current?.getValue() || '';

    const isEmailValid = emailRef.current?.checkValidity();
    const isPasswordValid = passwordRef.current?.checkValidity();

    if (!isEmailValid || !isPasswordValid) {
      return;
    }

    setIsPending(true);

    try {
      const fingerprint = await getUserFingerprint();

      const idToken = await signInUserWithEmailAndPassword(
        emailValue,
        passwordValue,
        fingerprint,
      );

      await loginUserWithIdToken(idToken || '');

      clearPlaygroundMessages();

      router.push('/');
      router.refresh();
    } catch (error: any) {
      setIsPending(false);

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
    }
  };

  return (
    <>
      {isPending && <Spinner isOverlay />}
      {!isEmbeddedBrowser && (
        <>
          <div className="flex flex-col gap-3">
            <GoogleAuthButton setIsPending={setIsPending} />
            <AppleAuthButton setIsPending={setIsPending} />
          </div>
          <div className="divider my-1 max-w-80 before:h-px before:bg-[rgba(0,0,0,0.3)] after:h-px after:bg-[rgba(0,0,0,0.3)]">
            or
          </div>
        </>
      )}
      <form className="flex w-80 flex-col gap-3" onSubmit={handleSubmit}>
        <TextInput
          autoFocus
          ref={emailRef}
          placeholder="Your Email Address"
          name="Email address"
          type="email"
          disabled={isPending}
          required
        />
        <TextInput
          ref={passwordRef}
          placeholder="Password"
          name="Password"
          type="password"
          disabled={isPending}
          required
        />
        <button
          className="btn btn-primary mb-3 rounded-full text-base text-white"
          aria-label="Log in"
          type="submit"
        >
          Log In
        </button>
        <p>
          <Link
            href="/reset-password"
            className={`text-[12px] leading-normal ${center ? 'text-slate-600' : 'text-gray-link'} underline`}
          >
            Forgot Password
          </Link>
        </p>
      </form>
    </>
  );
}
