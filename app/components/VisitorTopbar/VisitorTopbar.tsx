import { cookies } from 'next/headers';
import Image from 'next/image';
import Link from 'next/link';
import {
  getFirebaseAuth,
  getTokens,
  type Tokens,
} from 'next-firebase-auth-edge';

import type { UserRecord } from 'firebase-admin/auth';
import { Menu } from 'lucide-react';

import logo from '@public/aitherapy-logo.svg';

import { labelId } from './config';

import VisitorSidebar from './VisitorSidebar';
import { clientConfig, serverConfig } from '@/app/lib/firebase';

async function getAuthenticatedUserData(): Promise<{
  user: UserRecord | null;
  tokens: Tokens | null;
}> {
  try {
    const tokens = await getTokens(await cookies(), {
      apiKey: clientConfig.apiKey,
      cookieName: serverConfig.cookieName,
      cookieSignatureKeys: serverConfig.cookieSignatureKeys,
      serviceAccount: serverConfig.serviceAccount,
    });

    if (!tokens) {
      return { tokens: null, user: null };
    }

    const { getUser } = getFirebaseAuth({
      apiKey: clientConfig.apiKey,
      serviceAccount: serverConfig.serviceAccount,
    });

    const userRecord = await getUser(tokens.decodedToken.uid);

    const user = userRecord?.toJSON() as UserRecord;

    return {
      tokens,
      user,
    };
  } catch (error) {
    console.error(error);
  }

  return { tokens: null, user: null };
}

function HamburgerMenu() {
  return (
    <>
      <input type="checkbox" className="drawer-toggle" id={labelId} />
      <label
        htmlFor={labelId}
        className="flex items-center justify-center lg:hidden"
      >
        <Menu className="swap-on text-primary text-xl hover:cursor-pointer sm:text-2xl" />
      </label>
    </>
  );
}

export default async function VisitorTopbar() {
  const { tokens, user } = await getAuthenticatedUserData();

  const isAuthenticated = tokens && user && user.email;

  return (
    <header className="drawer drawer-end sm:px-global-x-sm lg:px-global-x-sm 2xl:px-global-x-xl fixed top-0 z-50 flex w-screen max-w-screen items-center justify-between bg-white p-4">
      <Link
        className="flex flex-1 items-center justify-start gap-2 sm:gap-2"
        href="/"
      >
        <Image
          src={logo}
          alt="aitherapy logo"
          width={0}
          className="w-8 lg:h-10 lg:w-10"
        />
        <span className="text-2xl leading-snug font-bold xl:text-[2rem] xl:leading-22">
          <span className="text-primary">ai</span>
          <span>therapy</span>
        </span>
      </Link>
      <nav className="hidden grow-2 justify-center gap-12 text-center text-base leading-8 font-semibold lg:flex xl:text-lg">
        <Link
          className="rounded-lg px-2 py-1 hover:bg-slate-200"
          href="https://blog.aitherapy.care"
        >
          Blog
        </Link>
        <Link className="rounded-lg px-2 py-1 hover:bg-slate-200" href="/about">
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
          href="/pricing"
        >
          Pricing
        </Link>
      </nav>
      <>
        {isAuthenticated ? (
          <Link
            href="/"
            className="border-primary bg-primary mr-4 rounded-full border-2 px-2 py-2 text-center text-sm font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 xl:mr-8 xl:px-4 xl:text-base"
          >
            Go Back
          </Link>
        ) : (
          <>
            <Link
              href="/free"
              className="border-primary bg-primary mr-4 rounded-full border-2 px-3 py-1 text-center text-sm font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 xl:mr-8 xl:px-4 xl:py-2 xl:text-base"
            >
              Start Talking!
            </Link>
            <div className="hidden grid-flow-col grid-cols-2 items-center justify-end gap-6 lg:grid lg:gap-4">
              <Link
                href="/login"
                className="border-primary text-primary hover:bg-primary rounded-2xl border-2 bg-white px-2 py-2 text-center text-sm font-semibold transition duration-300 ease-in-out hover:text-white xl:px-4 xl:text-base"
              >
                Log In
              </Link>
              <Link
                href="/signup"
                className="border-primary bg-primary rounded-2xl border-2 px-2 py-2 text-center text-sm font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 xl:px-4 xl:text-base"
              >
                Sign Up
              </Link>
            </div>
          </>
        )}
      </>
      {!isAuthenticated ? (
        <>
          <HamburgerMenu />
          <VisitorSidebar />
        </>
      ) : null}
    </header>
  );
}
