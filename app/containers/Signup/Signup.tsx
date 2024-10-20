import Link from 'next/link';
import Image from 'next/image';

import aitherapyLogo from '@public/aitherapy-logo.svg';

import SignupForm from './SignupForm';

type SignupProps = {
  setLoginMode?: () => void;
};

export default function Signup({ setLoginMode }: SignupProps) {
  return (
    <div
      className="flex flex-col justify-center gap-3 lg:gap-4 xl:gap-6"
    >
      <Link className="flex items-center justify-start gap-4" href="/">
        <Image
          priority
          src={aitherapyLogo}
          alt="aitherapy logo"
          width={43}
          height={35}
        />
        <span className="text-2xl font-bold leading-[88px] md:text-[2rem]">
          <span className="text-primary">ai</span>
          <span>therapy</span>
        </span>
      </Link>
      <div className="flex flex-col items-start">
        <h1 className="text-xl font-medium leading-normal md:text-[1.5rem]">
          Sign Up
        </h1>
        <h2 className="text-[14px] leading-6 -tracking-[0.28px] text-light-text">
          Start your journey today.
        </h2>
      </div>
      <SignupForm center={!!setLoginMode} />
      <span className="self-center text-lg leading-[88px]">
        Already have an account?{' '}
        {setLoginMode ? (
          <button
            className="btn btn-link text-primary font-normal text-lg px-0 py-0 no-underline hover:underline"
            onClick={setLoginMode}
          >
            Log in
          </button>
        ) : (
          <Link href="/login" className="text-primary hover:underline">
            Log in
          </Link>
        )}
      </span>
    </div>
  );
}
