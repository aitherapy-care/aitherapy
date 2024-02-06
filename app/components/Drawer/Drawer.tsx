import Image from "next/image";
import Link from 'next/link';

import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import aitherapyLogo from "@/public/aitherapy-logo.svg";

const Drawer = () => {
  return (
    <>
      <div className="drawer-content"></div>
      <div className="drawer-side">
        <ul className="menu px-4 pt-8 min-w-full min-h-full overflow-hidden bg-white text-base-content text-base flex flex-col justify-start gap-4 shadow-inner">
          <li className='list-none flex flex-row justify-between items-start mb-8'>
            <span className="flex-1 inline-flex flex-row justify-start items-center p-0 gap-2 sm:gap-4">
              <Image src={aitherapyLogo} alt="aitherapy logo" className='inline-block' />
              <span className="text-2xl sm:text-[2rem] font-bold sm:leading-[5.5rem]">
                <span className="text-primary">ai</span>
                <span>therapy</span>
              </span>
            </span>
            <label
              htmlFor="sidebar"
              aria-label="close sidebar"
              className="drawer-overlay p-0 pt-2"
            >
              <FontAwesomeIcon
                className="text-primary text-2xl sm:text-3xl hover:cursor-pointer swap-on"
                icon={faXmark}
              ></FontAwesomeIcon>
            </label>
          </li>
          <li>
            <Link href="/signin" className="hover:bg-slate-200 border-[1px] border-slate-200">
              Login
            </Link>
          </li>
          <li>
            <Link href="/signup" className="text-primary hover:bg-slate-200 border-[1px] border-slate-200">
              Try For Free
            </Link>
          </li>
          <li className="list-none flex flex-col absolute bottom-4 justify-end self-center">
            <div className='flex items-end'>
              <span className='text-xs'>© {new Date().getFullYear()}{" "}</span>
              <div className='flex items-end'>
              <Image src={aitherapyLogo} alt="aitherapy logo" className='inline-block mx-1' width={18} height={18} />
              <span className="text-[1rem] leading-4 font-bold">
                <span className="text-primary">ai</span>therapy
              </span>
              </div>
            </div>
              <span className='text-xs text-slate-700'>All rights reserved.</span>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Drawer;
