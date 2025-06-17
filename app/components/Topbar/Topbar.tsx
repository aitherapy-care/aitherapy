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
      className="max-w-screen drawer drawer-end fixed top-0 z-50 flex w-screen items-center justify-between bg-white p-4 sm:px-global-x-sm lg:px-global-x-sm 2xl:px-global-x-xl"
      style={{ boxShadow }}
    >
      <Link
        className="flex flex-1 items-center justify-start gap-2 sm:gap-2"
        href="/"
      >
        <Image src={logo} alt="aitherapy logo" width={0} className='w-8 lg:w-10 lg:h-10' />
        <span className="text-2xl font-bold xl:text-[2rem] xl:leading-[5.5rem]">
          <span className="text-primary">ai</span>
          <span>therapy</span>
        </span>
      </Link>
      <nav className="hidden grow-[2] justify-center gap-12 text-center text-base font-semibold leading-8 lg:flex xl:text-lg">
        <Link
          className="rounded-lg px-2 py-1 hover:bg-slate-200"
          href="https://blog.aitherapy.care"
        >
          Blog
        </Link>
        <Link
          className="rounded-lg px-2 py-1 hover:bg-slate-200"
          href="/about-ai-therapy"
        >
          About Us
        </Link>
        <Link
          className="rounded-lg px-2 py-1 hover:bg-slate-200"
          href="/how-aitherapy-works"
        >
          How It Works
        </Link>
        <Link
          className="rounded-lg px-2 py-1 hover:bg-slate-200"
          href="/pricing-ai-therapy"
        >
          Pricing
        </Link>
      </nav>
      <Link
        href="/free"
        className="mr-4 rounded-lg border-2 border-primary bg-primary px-2 py-2 text-center text-sm font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 xl:mr-8 xl:px-4 xl:text-base"
      >
        Start Talking!
      </Link>
      <div className="hidden grid-flow-col grid-cols-2 items-center justify-end gap-6 lg:grid lg:gap-4">
        <Link
          href="/login"
          className="rounded-lg border-[1px] border-primary bg-white px-2 py-2 text-center text-sm font-semibold text-primary transition duration-300 ease-in-out hover:bg-primary hover:text-white xl:px-4 xl:text-base"
        >
          Log In
        </Link>
        <Link
          href="/signup"
          className="rounded-lg border-2 border-primary bg-primary px-2 py-2 text-center text-sm font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 xl:px-4 xl:text-base"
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
