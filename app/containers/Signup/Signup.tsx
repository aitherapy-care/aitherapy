import Image from 'next/image';
import Link from 'next/link';

import aitherapyLogo from '@public/aitherapy-logo.svg';

import SignupForm from './SignupForm';

type SignupProps = {
  setLoginMode?: () => void;
  isPlayground?: boolean;
};

export default function Signup({
  setLoginMode,
  isPlayground = false,
}: SignupProps) {
  const header = isPlayground ? 'Keep Your Progress' : 'Sign Up';

  const subheader = isPlayground
    ? 'Continue talking and save your progress by signing up for free!'
    : 'Start your journey today.';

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
        <h1 className="text-xl leading-normal font-medium md:text-[1.5rem]">
          {header}
        </h1>
        <h2 className="text-light-text max-w-xs text-[14px] leading-6 -tracking-[0.28px] break-words">
          {subheader}
        </h2>
      </div>
      <SignupForm center={!!setLoginMode} />
      <span className="self-center text-lg leading-[88px]">
        Already have an account?&nbsp;
        {setLoginMode ? (
          <button
            className="btn btn-link text-primary px-0 py-0 text-lg font-normal no-underline hover:underline"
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
