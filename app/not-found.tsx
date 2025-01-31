import Image from 'next/image';
import Link from 'next/link';

import logo from '@public/aitherapy-logo.svg';

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-start gap-12 px-12 py-16 lg:gap-16">
      <Link
        className="flex flex-1 items-center justify-start gap-2 sm:gap-4"
        href="/"
      >
        <Image src={logo} alt="aitherapy logo" />
        <span className="text-2xl font-bold md:text-[2rem] md:leading-[5.5rem]">
          <span className="text-primary">ai</span>
          <span>therapy</span>
        </span>
      </Link>
      <h1 className="text-8xl font-bold text-primary md:text-9xl lg:text-[256px] lg:leading-none">
        404
      </h1>
      <h2 className="text-3xl font-bold text-black md:text-6xl lg:text-8xl">
        Page Not Found
      </h2>
      <Link
        className="text-balance rounded-md bg-primary px-6 py-2 text-center text-2xl font-semibold text-white"
        href="/"
      >
        Go to Aitherapy
      </Link>
    </main>
  );
}
