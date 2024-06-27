'use client';
import React, { useCallback, useEffect, useReducer, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCookies } from 'next-client-cookies';

import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { getIsUserSubscribed } from '@utils';
import { motion } from 'framer-motion';

import { onAuthStateChanged, signOutUser } from '@lib/firebase/auth';

import logo from '@/public/aitherapy-logo.svg';
import welcomeBg from '@/public/welcome-bg.svg';

type UserState = {
  providerId: AuthProvider;
  email: string;
};

enum UserActionKind {
  SET_EMAIL = 'SET_EMAIL',
  SET_AUTH_PROVIDER = 'SET_AUTH_PROVIDER',
}

type UserAction = {
  type: UserActionKind;
  payload: string | AuthProvider;
};

const userReducer = (state: UserState, action: UserAction) => {
  const { type, payload } = action;
  switch (type) {
    case UserActionKind.SET_EMAIL:
      return {
        ...state,
        email: payload,
      };
    case UserActionKind.SET_AUTH_PROVIDER:
      return {
        ...state,
        providerId: payload as AuthProvider,
      };
    default:
      return state;
  }
};

const initialUser: UserState = {
  email: '',
  providerId: '',
};

const Home = () => {
  const [authPending, setAuthPending] = useState(true);
  const [userState, dispatchUserData] = useReducer(userReducer, initialUser);

  const router = useRouter();

  const cookies = useCookies();

  const goBackToLandingPage = useCallback(() => {
    router.push('/');
  }, [router]);

  // const stripeCustomerPortalRoute = '/api/stripe/manage-subscription';

  useEffect(() => {
    onAuthStateChanged(user => {
      if (!user) {
        goBackToLandingPage();
        return;
      }

      const { email, providerData } = user;
      const providerId = providerData[0].providerId as AuthProvider;

      if (!email || !providerId) {
        goBackToLandingPage();
        return;
      }

      dispatchUserData({
        type: UserActionKind.SET_EMAIL,
        payload: email,
      });

      dispatchUserData({
        type: UserActionKind.SET_AUTH_PROVIDER,
        payload: providerId,
      });

      // const redirectIfNotSubscribed = async (userEmail: string) => {
      //   const userSubscribed = await getIsUserSubscribed(userEmail);
      //   !userSubscribed && router.push('/subscribe');
      //   return;
      // };

      // redirectIfNotSubscribed(email);

      setAuthPending(false);
    });
  }, [cookies, goBackToLandingPage, router]);

  // const handleManageSubscriptionClick = async () => {
  //   const portalResponse = await fetch(stripeCustomerPortalRoute, {
  //     method: 'POST',
  //     headers: {
  //       'Content-Type': 'application/json',
  //     },
  //     body: JSON.stringify({ email: userState.email }),
  //   });

  //   const body = await portalResponse.json();
  //   const portalUrl = body.portalUrl;

  //   window.location.href = portalUrl;
  // }

  if (authPending) {
    return (
      <div className="grid h-screen w-screen place-items-center overflow-hidden">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <main className="h-screen w-screen overflow-hidden bg-light-base">
      <header className="drawer drawer-end fixed top-0 z-10 w-screen bg-white px-4 shadow-sm md:px-16">
        <div className="flex flex-1 items-center justify-between py-6">
          <div className="flex items-center gap-2">
            <Image src={logo} width={24} height={24} alt="aitherapy logo" />
            <span className="text-sm font-bold md:text-xl">
              <span className="text-primary">ai</span>
              <span>therapy</span>
            </span>
          </div>
          <div className="flex items-center justify-center gap-8">
            <div className="rounded-full border-[1px] border-gray-light bg-light-base px-4 py-2 text-sm font-semibold md:px-8 md:text-lg">
              Free{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Beta
              </span>
            </div>
            <div>
              <input type="checkbox" className="drawer-toggle" id="user-menu" />
              <label
                htmlFor="user-menu"
                className="flex items-center justify-center"
              >
                <FontAwesomeIcon
                  className="swap-on text-xl text-primary hover:cursor-pointer sm:text-2xl"
                  icon={faBars}
                ></FontAwesomeIcon>
              </label>
              <div className="drawer-content"></div>
              <div className="drawer-side overflow-hidden md:inset-x-[50%] md:w-[50%] xl:inset-x-[80%] xl:w-[20%]">
                <div className="menu flex min-h-full min-w-full flex-col justify-start gap-4 overflow-hidden bg-white p-0 text-base text-base-content shadow-inner [&>li]:cursor-none">
                  <div className="flex flex-row items-center justify-end px-4 py-4 md:px-16">
                    <label
                      htmlFor="user-menu"
                      aria-label="close menu"
                      className="drawer-overlay p-0 pt-4"
                    >
                      <FontAwesomeIcon
                        className="swap-on text-2xl text-primary hover:cursor-pointer sm:text-3xl"
                        icon={faXmark}
                      ></FontAwesomeIcon>
                    </label>
                  </div>
                  <div className="flex flex-col items-center justify-start gap-2">
                    <Image
                      src={logo}
                      width={64}
                      alt="aitherapy logo"
                      className="inline-block"
                    />
                    <span>{userState.email}</span>
                  </div>
                  <div className="flex flex-col gap-4 px-8">
                    {/* <button
                    onClick={handleManageSubscriptionClick}
                    className="border-[1px] rounded-lg border-slate-200 text-start hover:bg-slate-200 px-4 py-2"
                  >
                    Manage My Subscription
                  </button> */}
                    {userState.providerId === 'password' && (
                      <Link
                        href={`/reset-password?userMail=${userState.email}`}
                        className="rounded-lg border-[1px] border-slate-200 px-4 py-2 hover:bg-slate-200"
                      >
                        Reset Password
                      </Link>
                    )}
                  </div>
                  <div className="absolute bottom-8 flex list-none flex-col items-center justify-end gap-4 self-center">
                    <button
                      className="btn btn-primary rounded-3xl px-8 py-1 text-white"
                      onClick={() => signOutUser()}
                    >
                      Log Out
                    </button>
                    <span className="text-base font-bold">
                      Anytime, Anywhere
                    </span>
                    <div className="flex items-end">
                      <Image
                        src={logo}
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <motion.div
        className="absolute left-0 top-0 z-50 flex h-svh w-screen flex-col items-center justify-center bg-white"
        animate={{ opacity: 0, transitionEnd: { display: 'none' } }}
        transition={{ delay: 3, duration: 1.5 }}
      >
        <Image
          src={welcomeBg}
          fill
          alt="background image"
          className="object-cover object-center"
        />
        <motion.span
          className="text-2xl font-bold sm:leading-10 md:text-[2rem] md:leading-[5.5rem]"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Welcome to <span className="text-primary">ai</span>
          therapy!
        </motion.span>
        <motion.span
          className="text-sm leading-10 md:text-[1.5rem] md:leading-[5.5rem]"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Your Personal Mental Health Companion
        </motion.span>
      </motion.div>
      <iframe
        src="https://interfaces.zapier.com/embed/chatbot/clt0gjjo0001713fn6tjm5og1"
        allow="clipboard-write *"
        className="mt-[10vh] h-svh w-screen lg:mt-[60vh]"
      ></iframe>
    </main>
  );
};

export default Home;
