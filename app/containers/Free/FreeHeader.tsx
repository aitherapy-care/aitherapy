import Image from 'next/image';
import Link from 'next/link';

import logo from '@public/aitherapy-logo.svg';

const FreeHeader = () => {
  return (
    <header className="drawer drawer-end fixed top-0 z-10 w-screen grow-[1] bg-white px-4 shadow-sm md:px-16">
      <div className="flex items-center justify-between py-6">
        <div className="flex items-center gap-2">
          <Image src={logo} width={24} height={24} alt="aitherapy logo" />
          <span className="text-sm font-bold md:text-xl">
            <span className="text-primary">ai</span>
            <span>therapy</span>
          </span>
        </div>
        <div className="flex justify-center items-center gap-2 md:grid md:grid-cols-2 md:gap-4">
          <Link
            className="text-sm border-primary border-[1px] rounded-lg py-2 px-2 md:px-4 text-center text-primary bg-white font-semibold hover:text-white hover:bg-primary transition ease-in-out duration-300 md:text-base"
            href="/login"
          >
            Login
          </Link>
          <Link
            className="border-primary text-sm md:text-base border-2 rounded-lg py-2 px-2 md:px-4 text-center text-white bg-primary font-semibold hover:brightness-90 transition ease-in-out duration-300"
            href="/signup"
          >
            Sign Up for Free
          </Link>
        </div>
      </div>
    </header>
  );
};

export default FreeHeader;
