'use client';
import { useRef } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import aitherapyLogo from '@public/aitherapy-logo.svg';

const Drawer = () => {
  const labelRef = useRef<HTMLLabelElement>(null);

  const toggleDrawer = () => {
    if (!labelRef.current) return;

    const controlEl = labelRef.current.control as HTMLInputElement;

    controlEl.checked = !controlEl.checked;
  };

  return (
    <>
      <div className="drawer-side lg:hidden">
        <ul className="menu flex min-h-full min-w-full flex-col justify-start gap-4 overflow-hidden bg-white p-4 text-base text-base-content shadow-inner sm:px-global-x-sm">
          <li className="mb-8 flex list-none flex-row items-center justify-between p-0">
            <span className="flex flex-1 items-center justify-start gap-2 p-0 sm:gap-4">
              <Image src={aitherapyLogo} alt="aitherapy logo" />
              <span className="p-0 text-2xl font-bold">
                <span className="text-primary">ai</span>
                <span>therapy</span>
              </span>
            </span>
            <label
              htmlFor="sidebar"
              aria-label="close sidebar"
              className="drawer-overlay p-0"
              ref={labelRef}
            >
              <FontAwesomeIcon
                className="swap-on text-2xl text-primary hover:cursor-pointer sm:text-3xl"
                icon={faXmark}
              ></FontAwesomeIcon>
            </label>
          </li>
          <li>
            <Link href="/login" className="w-max hover:bg-slate-200">
              Log In
            </Link>
          </li>
          <li>
            <Link
              href="/signup"
              className="w-max text-primary hover:bg-slate-200"
            >
              Sign Up
            </Link>
          </li>
          <li>
            <Link
              className="w-max font-semibold hover:bg-slate-200"
              href="/ai-therapy-blog"
              onClick={toggleDrawer}
            >
              Blog
            </Link>
          </li>
          <li>
            <Link
              className="w-max font-semibold hover:bg-slate-200"
              href="/about-ai-therapy"
              onClick={toggleDrawer}
            >
              About Us
            </Link>
          </li>
          <li>
            <Link
              className="w-max font-semibold hover:bg-slate-200"
              href="/ai-therapy-blog/ai-therapy-explained"
              onClick={toggleDrawer}
            >
              How It Works
            </Link>
          </li>
          <li>
            <Link
              className="w-max font-semibold hover:bg-slate-200"
              href="/pricing-ai-therapy"
              onClick={toggleDrawer}
            >
              Pricing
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
