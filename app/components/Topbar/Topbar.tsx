import Image from 'next/image';
import Link from 'next/link';

import Drawer from '../Drawer';
import HamburgerMenu from '../HamburgerMenu';
import logo from '@/public/aitherapy-logo.svg';

type TopbarProps = {
  boxShadow?: string;
};

const Topbar = ({ boxShadow }: TopbarProps) => {
  return (
    <header
      className="max-w-screen drawer drawer-end fixed top-0 z-10 flex w-screen items-center justify-between bg-white p-4 sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl"
      style={{ boxShadow }}
    >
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
      <Link
        href="/free"
        className="mr-4 rounded-lg border-2 border-primary bg-primary px-2 py-2 text-center text-sm font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 md:mr-8 md:px-4 md:text-base"
      >
        Start Talking!
      </Link>
      <div className="hidden grid-flow-col grid-cols-2 items-center justify-end gap-6 md:grid lg:gap-4">
        <Link
          href="/login"
          className="rounded-lg border-[1px] border-primary bg-white px-2 py-2 text-center text-sm font-semibold text-primary transition duration-300 ease-in-out hover:bg-primary hover:text-white md:px-4 md:text-base"
        >
          Log In
        </Link>
        <Link
          href="/signup"
          className="rounded-lg border-2 border-primary bg-primary px-2 py-2 text-center text-sm font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 md:px-4 md:text-base"
        >
          Sign Up
        </Link>
      </div>
      <HamburgerMenu />
      <Drawer />
    </header>
  );
};

export default Topbar;
