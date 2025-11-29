'use client';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { api } from '@ait-convex/_generated/api';
import { useQuery } from 'convex/react';

import { signUpUserWithEmailAndPassword } from '@lib/firebase/auth';

import { getUserFingerprint, loginUserWithIdToken } from '@utils';

import { useReferralStore } from '@providers/referralStoreProvider';
import { useUserStore } from '@providers/userStoreProvider';

import useEmbeddedBrowsers from '@hooks/useEmbeddedBrowsers';
import useOAuthRedirectResult from '@hooks/useOAuthRedirectResult';

import AppleAuthButton from '@components/AppleAuthButton';
import GoogleAuthButton from '@components/GoogleAuthButton';
import Spinner from '@components/Spinner';
import TextInput, { TextInputHandle } from '@components/TextInput';

type SignupError = 'email-already-in-use' | 'email-already-exists';

type SignupFormProps = {
  center?: boolean;
};

export default function SignupForm({ center = false }: SignupFormProps) {
  const [isPending, setIsPending] = useState(false);
  const [fingerprint, setFingerprint] = useState('');

  useOAuthRedirectResult({ setIsPending });

  const nameRef = useRef<TextInputHandle>(null);
  const emailRef = useRef<TextInputHandle>(null);
  const passwordRef = useRef<TextInputHandle>(null);

  const { clearPlaygroundMessages, playgroundThreadId } = useUserStore(
    state => state,
  );
  const { setInviterReferralCode } = useReferralStore(state => state);

  const { isEmbeddedBrowser } = useEmbeddedBrowsers();

  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const email = searchParams.get('email') || '';
  const inviterReferralCode = searchParams.get('ref') || '';

  const referralCodeApplicable = useQuery(
    api.referralCodes.checkReferralCodeApplicable,
    { code: inviterReferralCode, referralFingerprint: fingerprint },
  );

  const getFingerprint = async () => {
    const clientFingerprint = await getUserFingerprint();

    setFingerprint(clientFingerprint);
  };

  useEffect(() => {
    if (fingerprint.length) return;

    getFingerprint();
  }, [fingerprint.length]);

  useEffect(() => {
    if (!fingerprint.length) return;

    if (referralCodeApplicable === null) return;

    if (!referralCodeApplicable) return;

    toast.success(
      'When you sign up, your friend will get free Aitherapy Premium as a thank-you for inviting you!',
      {
        position: 'top-right',
        duration: 4000,
      },
    );

    setInviterReferralCode(inviterReferralCode);
  }, [
    fingerprint.length,
    inviterReferralCode,
    referralCodeApplicable,
    setInviterReferralCode,
  ]);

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

    setIsPending(true);

    try {
      const fingerprint = await getUserFingerprint();
      const idToken = await signUpUserWithEmailAndPassword({
        email: emailValue,
        password: passwordValue,
        name: nameValue,
        playgroundThreadId,
        fingerprint,
        ...(pathname === '/signup' && inviterReferralCode.length
          ? {
              inviterReferralCode,
              referralClaimedAtUTCHour: new Date().getUTCHours(),
            }
          : {}),
      });

      await loginUserWithIdToken(idToken || '');

      clearPlaygroundMessages();

      router.push('/');
      router.refresh();
    } catch (error: any) {
      setIsPending(false);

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
          ref={nameRef}
          autoFocus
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
          className="overlay-signup-button btn btn-primary mb-3 rounded-full text-base text-white"
          aria-label="Sign Up"
        >
          Sign Up
        </button>
        <p
          className={`max-w-xs text-xs ${center ? 'text-slate-600' : 'text-slate-400'} md:max-w-none`}
        >
          By signing up, you agree to the Aitherapy&apos;s&nbsp;
          <Link href="/terms-and-conditions" className="underline">
            Terms and Conditions
          </Link>
          &nbsp; and&nbsp;
          <Link href="/privacy-policy" className="underline">
            Privacy Policy
          </Link>
          .
        </p>
      </form>
    </>
  );
}
