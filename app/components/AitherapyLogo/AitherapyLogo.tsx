import Image from 'next/image';
import Link from 'next/link';

import logo from '@public/aitherapy-logo.svg';

type AitherapyLogoProps = {
  size: 'sm' | 'md' | 'lg';
};

export default function AitherapyLogo({ size = 'lg' }: AitherapyLogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex flex-none no-underline ${size === 'sm' ? 'items-baseline gap-0.5' : ''} ${size === 'md' ? 'items-baseline gap-0.5' : ''} ${size === 'lg' ? 'items-center gap-1' : ''}`}
    >
      <Image
        src={logo}
        width={0}
        height={0}
        className={`not-prose ${size === 'sm' ? 'h-3.5 w-3.5 pt-1' : ''} ${size === 'md' ? 'h-4 w-4 pt-1' : ''} ${size === 'lg' ? 'h-6 w-6' : ''}`}
        alt="aitherapy logo"
      />
      <span
        className={`${size === 'sm' ? 'text-sm' : 'text-base'} font-bold ${size === 'lg' ? 'md:text-xl' : ''}`}
      >
        <span className="text-primary">ai</span>
        <span className="text-black">therapy</span>
      </span>
    </Link>
  );
}
