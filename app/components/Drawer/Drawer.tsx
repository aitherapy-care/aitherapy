import Image from 'next/image';
import Link from 'next/link';

import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import aitherapyLogo from '@/public/aitherapy-logo.svg';

const Drawer = () => {
  return (
    <>
      <div className="drawer-content"></div>
      <div className="drawer-side">
        <ul className="menu flex min-h-full min-w-full flex-col justify-start gap-4 overflow-hidden bg-white px-4 pt-4 text-base text-base-content shadow-inner">
          <li className="mb-8 flex list-none flex-row items-start justify-between">
            <span className="inline-flex flex-1 flex-row items-center justify-start gap-2 p-0 sm:gap-4">
              <Image
                src={aitherapyLogo}
                alt="aitherapy logo"
                className="inline-block"
              />
              <span className="text-2xl font-bold sm:text-[2rem] sm:leading-[5.5rem]">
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
                className="swap-on text-2xl text-primary hover:cursor-pointer sm:text-3xl"
                icon={faXmark}
              ></FontAwesomeIcon>
            </label>
          </li>
          <li>
            <Link
              href="/login"
              className="border-[1px] border-slate-200 hover:bg-slate-200"
            >
              Log In
            </Link>
          </li>
          <li>
            <Link
              href="/signup"
              className="border-[1px] border-slate-200 text-primary hover:bg-slate-200"
            >
              Start For Free
            </Link>
          </li>
          <li className="absolute bottom-4 flex list-none flex-col justify-end self-center">
            <div className="flex items-end">
              <span className="text-xs">© {new Date().getFullYear()} </span>
              <div className="flex items-end">
                <Image
                  src={aitherapyLogo}
                  alt="aitherapy logo"
                  className="mx-1 inline-block"
                  width={18}
                  height={18}
                />
                <span className="text-[1rem] font-bold leading-4">
                  <span className="text-primary">ai</span>therapy
                </span>
              </div>
            </div>
            <span className="text-xs text-slate-700">All rights reserved.</span>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Drawer;
