import Image from "next/image";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

import aitherapyLogo from "@/public/aitherapy-logo.svg";

const Drawer = () => {
  return (
    <>
      <div className="drawer-content"></div>
      <div className="drawer-side">
        <ul className="menu px-4 pt-8 min-w-full min-h-full bg-white text-base-content text-base flex flex-col gap-4 shadow-inner">
          <div className='flex justify-between items-center mb-8'>
            <div className="flex-1 flex justify-start items-center gap-2 sm:gap-4">
              <Image src={aitherapyLogo} alt="aitherapy logo" className='inline-block' />
              <span className="text-2xl sm:text-[2rem] font-bold sm:leading-[5.5rem]">
                <span className="text-primary">ai</span>
                <span>therapy</span>
              </span>
            </div>
            <label
              htmlFor="sidebar"
              aria-label="close sidebar"
              className="drawer-overlay"
            >
              <FontAwesomeIcon
                className="text-primary text-2xl sm:text-3xl hover:cursor-pointer swap-on"
                icon={faXmark}
              ></FontAwesomeIcon>
            </label>
          </div>
          <li>
            <a className="hover:bg-slate-200 border-[1px] border-slate-200">
              Login
            </a>
          </li>
          <li>
            <a className="text-primary hover:bg-slate-200 border-[1px] border-slate-200">
              Try For Free
            </a>
          </li>
          <div className="flex flex-col h-48 justify-end self-center">
            <div>
              <span>© {new Date().getFullYear()}{" "}</span>
              <Image src={aitherapyLogo} alt="aitherapy logo" className='inline-block mx-1' width={18} height={18} />
              <span className="text-[1rem] leading-[5.5rem] font-bold">
                <span className="text-primary">ai</span>therapy
              </span>
              . <span className='text-sm text-slate-700'>All rights reserved.</span>
            </div>
          </div>
        </ul>
      </div>
    </>
  );
};

export default Drawer;
