import Image from "next/image";
import Link from "next/link";

import HamburgerMenu from "../HamburgerMenu";
import Drawer from "../Drawer";

import logo from "@/public/aitherapy-logo.svg";

interface TopbarProps {
  boxShadow: string;
}

const Topbar = ({ boxShadow }: TopbarProps) => {
  return (
    <header
      className="drawer drawer-end flex items-center justify-between px-4 sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl pt-8 pb-2 fixed top-0 w-screen bg-white z-10"
      style={{ boxShadow }}
    >
      <div className="flex-1 flex justify-start items-center gap-2 sm:gap-4">
        <Image src={logo} alt="aitherapy logo" />
        <span className="text-2xl md:text-[2rem] font-bold sm:leading-10 md:leading-[5.5rem]">
          <span className="text-primary">ai</span>
          <span>therapy</span>
        </span>
      </div>
      <div className="justify-end items-center gap-4 hidden md:flex">
        <Link
          href="/signin"
          className="btn btn-primary btn-outline w-[10.5rem] h-12 py-[0.875rem] px-[2.3425rem] font-bold border-[1px] rounded-lg hover:!text-white"
        >
          Login
        </Link>
        <Link
          href="/signup"
          className="btn btn-primary w-[10.5rem] h-12 py-[0.875rem] px-[2.3425rem] font-bold border-[1px] rounded-lg text-white"
        >
          Try For Free
        </Link>
      </div>
      <HamburgerMenu />
      <Drawer />
    </header>
  );
};

export default Topbar;
