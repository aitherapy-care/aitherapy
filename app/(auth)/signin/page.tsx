'use client';
import { useEffect, useRef } from 'react';

import Image from 'next/image';
import Link from 'next/link';
<<<<<<< HEAD
import { useRouter } from 'next/navigation';
import { useCookies } from 'next-client-cookies';
=======
import { useRouter, useSearchParams } from 'next/navigation';
>>>>>>> feat/reset-password

import {
  onAuthStateChanged,
  signInUserWithEmailAndPassword,
} from '@lib/firebase/auth';

import TextInput, { TextInputHandle } from '@components/TextInput';

import greenCheckmark from '@/public/green-checkmark.svg';

const Signin = () => {
  const emailRef = useRef<TextInputHandle>(null);
  const passwordRef = useRef<TextInputHandle>(null);

  const router = useRouter();
  const searchParams = useSearchParams();

  const redirectFrom = searchParams.get('redirect_from') || '';

  const cookies = useCookies();

  useEffect(() => {
    onAuthStateChanged(user => {
      if (user) {
        router.push('/home');
        cookies.set('ait_authenticated', new Date().toISOString(), {
          sameSite: "Lax",
          secure: true,
        });
      }
    });
  }, [cookies, router]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const emailValue = emailRef.current?.getValue();
    const passwordValue = passwordRef.current?.getValue();

    if (!emailValue || !passwordValue) {
      return;
    }

    const isEmailValid = emailRef.current?.checkValidity();
    const isPasswordValid = passwordRef.current?.checkValidity();

    if (!isEmailValid || !isPasswordValid) {
      return;
    }

    signInUserWithEmailAndPassword(emailValue, passwordValue);
  };

  return (
    <>
      <div className="flex flex-col items-start">
        { redirectFrom === 'reset-password' && (
          <div className='flex gap-2'>
            <Image src={greenCheckmark} alt="" />
            <span className='text-base'>Your password has <br className='hidden lg:block' /> successfully changed</span>
          </div>
        )}
        <h1 className="text-xl font-medium leading-normal md:text-[1.5rem]">
          Sign In
        </h1>
        <h2 className="text-[14px] leading-6 -tracking-[0.28px] text-light-text">
          Welcome back.
        </h2>
      </div>
      <form className="flex flex-col gap-3 w-80" onSubmit={handleSubmit}>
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
          className="btn btn-primary text-white"
          aria-label="Sign Up"
          type="submit"
        >
          Sign In
        </button>
        <Link
          href="/reset-password"
          className="text-[12px] leading-normal text-gray-link underline"
        >
          Forgot Password
        </Link>
      </form>
    </>
  );
};

export default Signin;
