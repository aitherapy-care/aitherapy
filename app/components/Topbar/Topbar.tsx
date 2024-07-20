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
      className="drawer drawer-end fixed top-0 z-10 flex w-screen items-center justify-between bg-white p-4 sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl"
      style={{ boxShadow }}
    >
      <Link
        className="flex flex-1 items-center justify-start gap-2 sm:gap-4"
        href="/"
      >
        <Image src={logo} alt="aitherapy logo" />
        <span className="text-2xl font-bold sm:leading-10 md:text-[2rem] md:leading-[5.5rem]">
          <span className="text-primary">ai</span>
          <span>therapy</span>
        </span>
      </Link>
      <div className="hidden grid-flow-col grid-cols-2 items-center justify-end gap-6 md:grid lg:gap-8">
        <Link
          href="/login"
          className="btn btn-outline btn-primary h-12 rounded-lg border-[1px] px-[2.3425rem] py-[0.875rem] font-bold hover:!text-white"
        >
          Log In
        </Link>
        <Link
          href="/signup"
          className="btn btn-primary h-12 rounded-lg border-[1px] px-[2.3425rem] py-[0.875rem] font-bold text-white"
        >
          Start For Free
        </Link>
      </div>
      <HamburgerMenu />
      <Drawer />
    </header>
  );
};

export default Topbar;
