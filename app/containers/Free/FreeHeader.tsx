import Image from 'next/image';
import Link from 'next/link';

import logo from '@public/aitherapy-logo.svg';

const FreeHeader = () => {
  return (
    <header className="drawer drawer-end fixed top-0 z-10 w-screen grow-[1] bg-white px-4 shadow-sm md:px-16">
      <div className="flex items-center justify-between py-6">
        <Link href="/" className="flex items-center gap-2">
          <Image src={logo} width={24} height={24} alt="aitherapy logo" />
          <span className="text-sm font-bold md:text-xl">
            <span className="text-primary">ai</span>
            <span>therapy</span>
          </span>
        </Link>
        <div className="flex items-center justify-center gap-2 md:grid md:grid-cols-2 md:gap-4">
          <Link
            className="rounded-lg border-[1px] border-primary bg-white px-2 py-2 text-center text-sm font-semibold text-primary transition duration-300 ease-in-out hover:bg-primary hover:text-white md:px-4 md:text-base"
            href="/login"
          >
            Login
          </Link>
          <Link
            className="rounded-lg border-2 border-primary bg-primary px-2 py-2 text-center text-sm font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 md:px-4 md:text-base"
            href="/signup"
          >
            Sign Up for Free
          </Link>
        </div>
      </div>
      <Link
        href="/signup"
        className="absolute -bottom-8 -z-10 w-full bg-primary py-2 text-center text-base font-semibold text-white md:-bottom-12 md:text-2xl"
      >
        &#127881;&nbsp;75% OFF Premium Plan - Ends Tuesday!
      </Link>
    </header>
  );
};

export default FreeHeader;
