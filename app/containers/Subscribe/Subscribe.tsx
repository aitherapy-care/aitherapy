'use client';
import type { Dispatch, SetStateAction } from 'react';

import Image from 'next/image';

import { faClose } from '@fortawesome/free-solid-svg-icons/faClose';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { motion } from 'framer-motion';

import logo from '@public/aitherapy-logo.svg';

import {
  discountedMonthlyPrice,
  discountedYearlyPrice,
  headers,
  monthlyPrice,
  yearlyPrice,
} from './config';

const Header = ({
  usedAllFreeMessagesBefore,
}: {
  usedAllFreeMessagesBefore?: boolean;
}) => (
  <motion.header
    className="flex items-center gap-2"
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: usedAllFreeMessagesBefore ? 0.5 : 1.5, duration: 0.5 }}
  >
    <Image src={logo} width={24} height={24} alt="aitherapy logo" />
    <span className="text-2xl font-bold md:text-3xl">
      <span className="text-primary">ai</span>
      <span>therapy</span>
    </span>
  </motion.header>
);

type SubscribeProps = {
  userEmail?: string;
  usedAllFreeMessagesBefore?: boolean;
  setShowSubscribe?: Dispatch<SetStateAction<boolean>>;
  isUserInitiated?: boolean;
};

const Subscribe = ({
  userEmail,
  usedAllFreeMessagesBefore,
  setShowSubscribe,
  isUserInitiated,
}: SubscribeProps) => {
  const stripeCheckoutDomain = '/api/stripe/checkout';

  const addDelay = usedAllFreeMessagesBefore ? 0 : 1;

  const header = isUserInitiated
    ? headers.subscribeHeader
    : headers.limitHeader;
  const subheader = isUserInitiated
    ? headers.subheader
    : headers.subscribeHeader;

  return (
    <motion.div
      className="absolute inset-0 z-20 flex h-full min-h-svh w-screen flex-col items-center justify-start gap-4 overflow-auto bg-light-base bg-chat-bg bg-cover bg-top bg-no-repeat py-8 sm:justify-center sm:py-12 md:overflow-y-hidden lg:gap-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0 }}
    >
      {setShowSubscribe && (
        <FontAwesomeIcon
          className="absolute right-8 top-8 z-50 !h-6 !w-6 text-xl text-gray-500 hover:cursor-pointer"
          icon={faClose}
          onClick={() => setShowSubscribe(false)}
        ></FontAwesomeIcon>
      )}

      <Header usedAllFreeMessagesBefore={usedAllFreeMessagesBefore} />
      <article className="flex flex-col items-center">
        <motion.span
          className="inline-block text-balance text-center text-2xl font-bold sm:leading-10 md:text-[2rem] md:leading-[4.5rem] lg:text-4xl"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 + addDelay }}
        >
          {header}
        </motion.span>
        <motion.span
          className="mt-4 gap-2 text-balance text-center !text-lg font-bold leading-10 text-black md:!text-[1.5rem] md:!leading-[3.5rem] lg:mt-4 lg:!text-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 + addDelay }}
        >
          {subheader}
        </motion.span>
      </article>
      <article className="mt-1 flex w-full max-w-[440px] flex-col items-center justify-center gap-8 px-12 py-4 sm:mt-4 sm:max-w-screen-3xl sm:flex-row sm:gap-12 sm:px-24 lg:w-full lg:max-w-screen-lg lg:items-center lg:px-2">
        <motion.form
          className="flex w-full flex-col rounded-3xl border-2 border-black bg-white md:gap-4"
          action={stripeCheckoutDomain}
          method="POST"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.1 + addDelay }}
        >
          <input type="hidden" name="email" value={userEmail} />
          <input type="hidden" name="plan" value="monthly" />
          <div className="flex flex-col gap-1 px-1 py-3 md:gap-4 md:px-4 md:py-6 lg:gap-8 lg:px-8 lg:py-8">
            <div className="flex flex-col gap-2 lg:gap-8">
              <span className="text-center text-xl font-bold lg:text-4xl">
                Monthly
              </span>
              <span className="text-center text-xl font-bold line-through lg:text-3xl">
                ${monthlyPrice}/month
              </span>
              <span className="text-center text-2xl font-bold lg:text-5xl">
                ${discountedMonthlyPrice}/month
              </span>
            </div>
            <motion.button
              className="btn rounded-2xl bg-black px-8 py-1 text-lg text-white hover:bg-slate-800 sm:h-full md:py-3 md:text-2xl lg:h-full lg:py-4 lg:text-3xl"
              type="submit"
            >
              Select Plan
            </motion.button>
          </div>
        </motion.form>
        <motion.form
          className="relative w-full rounded-3xl border-2 border-primary bg-white"
          action={stripeCheckoutDomain}
          method="POST"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.4 + addDelay }}
        >
          <input type="hidden" name="email" value={userEmail} />
          <input type="hidden" name="plan" value="annual" />
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1px] border-black bg-white px-2 text-sm font-bold md:text-lg lg:top-0 lg:px-3 lg:text-2xl">
            BEST VALUE
          </div>
          <div className="min-w-full rounded-t-[18px] bg-primary pb-2 pt-4 text-center text-lg font-bold text-white md:text-xl lg:pb-4 lg:pt-8 lg:text-4xl">
            2 Months Free
          </div>
          <div className="flex flex-col gap-1 px-1 py-3 md:gap-4 md:px-4 md:py-6 lg:gap-8 lg:px-8 lg:py-8">
            <div className="flex flex-col gap-2 lg:gap-8">
              <span className="base:text-xl text-center text-xl font-bold lg:text-4xl">
                Annual
              </span>
              <span className="text-center text-xl font-bold line-through lg:text-3xl">
                ${Number(yearlyPrice).toFixed(2)}/year
              </span>
              <span className="text-center text-2xl font-bold lg:text-5xl">
                ${Number(discountedYearlyPrice).toFixed(2)}/year
              </span>
            </div>
            <motion.button
              className="btn btn-primary rounded-2xl px-8 py-1 text-lg text-white sm:h-full md:py-3 md:text-2xl lg:h-full lg:py-4 lg:text-3xl"
              type="submit"
            >
              Select Plan
            </motion.button>
          </div>
        </motion.form>
      </article>
    </motion.div>
  );
};

export default Subscribe;
