import Image from 'next/image';
import Link from 'next/link';

import aitherapyLogo from '@public/aitherapy-logo.svg';
import greenCheckmark from '@public/green-checkmark.svg';

import LoginForm from './LoginForm';

type LoginProps = {
  searchParams?: { [key: string]: string | string[] | undefined };
  setSignupMode?: () => void;
};

export default function Login({ searchParams, setSignupMode }: LoginProps) {
  const redirectFrom = searchParams?.redirect_from || '';

  return (
    <div className="relative flex flex-col justify-center gap-3 lg:gap-4 xl:gap-6">
      <Link className="flex items-center justify-start gap-4 sm:gap-2" href="/">
        <Image
          priority
          src={aitherapyLogo}
          alt="aitherapy logo"
          width={43}
          height={35}
        />
        <span className="text-2xl leading-snug font-bold md:text-[2rem]">
          <span className="text-primary">ai</span>
          <span>therapy</span>
        </span>
      </Link>
      <div className="flex flex-col items-start">
        {redirectFrom === 'reset-password' && (
          <div className="mb-8 flex gap-2">
            <Image src={greenCheckmark} alt="green checkmark icon" />
            <span className="self-center text-base">
              Your password has <br className="hidden lg:block" /> successfully
              changed
            </span>
          </div>
        )}
        <h1 className="text-xl leading-normal font-medium md:text-[1.5rem]">
          Log In
        </h1>
        <h2 className="text-light-text text-[14px] leading-6 -tracking-[0.28px]">
          Welcome back.
        </h2>
      </div>
      <LoginForm center={!!setSignupMode} />
      <span className="self-center text-lg leading-[88px]">
        Don&apos;t have an account?&nbsp;
        {setSignupMode ? (
          <button
            className="btn btn-link text-primary px-0 py-0 text-lg font-normal no-underline hover:underline"
            onClick={setSignupMode}
          >
            Sign Up
          </button>
        ) : (
          <Link href="/signup" className="text-primary hover:underline">
            Sign up
          </Link>
        )}
      </span>
    </div>
  );
}
