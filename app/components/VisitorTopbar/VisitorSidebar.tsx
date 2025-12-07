'use client';
import { useRef } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import aitherapyLogo from '@public/aitherapy-logo.svg';

import { labelId } from './config';

export default function VisitorSidebar() {
  const labelRef = useRef<HTMLLabelElement>(null);

  const toggleDrawer = () => {
    if (!labelRef.current) return;

    const controlEl = labelRef.current.control as HTMLInputElement;

    controlEl.checked = !controlEl.checked;
  };

  return (
    <div className="drawer-side z-[51] lg:hidden">
      <ul className="menu text-base-content sm:px-global-x-sm z-50 flex min-h-full min-w-full flex-col justify-start gap-4 overflow-hidden bg-white p-4 py-5 text-base shadow-inner">
        <li className="mb-8 flex list-none flex-row items-center justify-between p-0">
          <span className="gap-2 p-0">
            <Image
              src={aitherapyLogo}
              alt="aitherapy logo"
              width={0}
              className="w-8 lg:h-10 lg:w-10"
            />
            <span className="text-2xl font-bold xl:text-[2rem] xl:leading-22">
              <span className="text-primary">ai</span>
              <span>therapy</span>
            </span>
          </span>
          <label
            htmlFor={labelId}
            aria-label="close sidebar"
            className="drawer-overlay p-0"
            ref={labelRef}
          >
            <FontAwesomeIcon
              className="swap-on text-primary text-2xl hover:cursor-pointer active:bg-white sm:text-3xl"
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
            className="text-primary w-max hover:bg-slate-200"
          >
            Sign Up
          </Link>
        </li>
        <li>
          <Link
            className="w-max font-semibold hover:bg-slate-200"
            href="https://blog.aitherapy.care"
            onClick={toggleDrawer}
          >
            Blog
          </Link>
        </li>
        <li>
          <Link
            className="w-max font-semibold hover:bg-slate-200"
            href="/about"
            onClick={toggleDrawer}
          >
            About Us
          </Link>
        </li>
        <li>
          <Link
            className="w-max font-semibold hover:bg-slate-200"
            href="/how-aitherapy-works"
            onClick={toggleDrawer}
          >
            How It Works
          </Link>
        </li>
        <li>
          <Link
            className="w-max font-semibold hover:bg-slate-200"
            href="/pricing"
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
              <span className="text-[1rem] leading-4 font-bold">
                <span className="text-primary">ai</span>therapy
              </span>
            </div>
          </div>
          <span className="text-xs text-slate-700">All rights reserved.</span>
        </li>
      </ul>
    </div>
  );
}
