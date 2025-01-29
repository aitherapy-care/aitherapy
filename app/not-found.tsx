import Image from 'next/image';
import Link from 'next/link';

import logo from '@public/aitherapy-logo.svg';

export default function NotFound() {
  return (
    <main className='flex flex-col justify-start items-center px-12 py-16 gap-12 lg:gap-16'>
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
      <h1 className='text-primary font-bold text-8xl md:text-9xl lg:text-[256px] lg:leading-none'>404</h1>
      <h2 className='text-black font-bold text-3xl md:text-6xl lg:text-8xl'>Page Not Found</h2>
      <Link className='bg-primary text-white rounded-md px-6 py-2 font-semibold text-2xl text-balance text-center' href="/">Go to Aitherapy</Link>
    </main>
  );
}
