import Image from 'next/image';
import Link from 'next/link';

import logo from '@public/aitherapy-logo.svg';

export default function NotAvailableInRegion() {
  return (
    <main className="flex flex-col items-center justify-start gap-12 px-6 py-16 lg:gap-16">
      <Link
        className="flex flex-1 items-center justify-start gap-2 sm:gap-4"
        href="/"
      >
        <Image src={logo} alt="faye logo" />
        <span className="text-primary text-2xl font-bold md:text-[2rem] md:leading-22">
          Faye
        </span>
      </Link>
      <h1 className="text-primary text-3xl text-pretty font-bold md:text-3xl lg:leading-none">
        Faye is not available in your state
      </h1>
      <h2 className="text-xl font-bold text-black text-pretty md:text-2xl lg:text-3xl">
        Due to legal restrictions regarding use of AI, Faye is not available in
        your state. Please contact us at{' '}
        <Link href="mailto:support@talktofayeai.com" className='text-primary underline'>
          support@talktofayeai.com
        </Link>{' '}
        for any questions.
      </h2>
          </main>
  );
}
