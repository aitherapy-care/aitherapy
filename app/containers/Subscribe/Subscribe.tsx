'use client';
import { Dispatch, SetStateAction } from 'react';

import Image from 'next/image';

import { faClose } from '@fortawesome/free-solid-svg-icons/faClose';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { motion } from 'framer-motion';

import logo from '@public/aitherapy-logo.svg';
import welcomeBg from '@public/welcome-bg.svg';

import {
  headers,
  monthlyDiscountedPrice,
  monthlyPrice,
  percentageDiscount,
  yearlyDiscountedPrice,
  yearlyPrice,
  yearlyTotalPrice,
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

const PlanDescription = () => (
  <div className="hidden flex-col gap-2 md:flex">
    <span className="text-center font-semibold lg:text-lg">
      Money-Back Guarantee:
      <br />
      You can request a refund at any time
      <br />
      during your subscription.
    </span>
  </div>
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
    ? headers.subscribeSubheader
    : headers.limitSubheader;

  return (
    <motion.div
      className="absolute left-0 top-0 flex min-h-full w-screen flex-col items-center justify-start gap-2 bg-white py-8 md:py-12 lg:gap-4 xl:justify-center"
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

      <Image
        src={welcomeBg}
        fill
        alt="subscribe background image"
        className="h-full w-screen object-cover object-center opacity-80"
      />
      <Header usedAllFreeMessagesBefore={usedAllFreeMessagesBefore} />
      <article>
        <motion.span
          className="inline-block text-balance text-center text-2xl font-bold sm:leading-10 md:text-[2rem] md:leading-[4.5rem] lg:text-4xl"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 + addDelay }}
        >
          {header}
        </motion.span>
        <motion.div
          className="mt-4 flex flex-col text-balance gap-2 text-center text-black !text-lg font-bold leading-10 md:!text-[1.5rem] md:!leading-[3.5rem] lg:mt-4 lg:!text-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 + addDelay }}
        >
          <span>{subheader}</span>
          <span>{headers.marketingSubheader}</span>
        </motion.div>
      </article>
      <article className="z-50 mt-4 flex flex-col items-center justify-center gap-12 py-4 md:flex-row lg:items-end">
        <motion.form
          className="flex flex-col gap-4 rounded-3xl border-2 border-black bg-white px-4 py-6 lg:gap-8 lg:px-8 lg:py-8"
          action={stripeCheckoutDomain}
          method="POST"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.1 + addDelay }}
        >
          <input type="hidden" name="email" value={userEmail} />
          <input type="hidden" name="plan" value="monthly" />
          <div className="flex flex-col gap-2 lg:gap-4">
            <span className="text-center text-xl font-bold lg:text-4xl">
              Monthly
            </span>
            <span className="text-center text-lg line-through lg:text-2xl">
              ${monthlyPrice}/month
            </span>
            <span className="text-center text-2xl font-bold lg:text-5xl">
              ${monthlyDiscountedPrice}/month
            </span>
          </div>
          <motion.button
            className="btn h-full rounded-2xl bg-black px-16 py-3 text-2xl text-white hover:bg-slate-800 lg:h-full lg:py-4 lg:text-3xl"
            type="submit"
          >
            Start Free Trial
          </motion.button>
          <PlanDescription />
        </motion.form>
        <motion.form
          className="relative rounded-3xl border-2 border-primary bg-white"
          action={stripeCheckoutDomain}
          method="POST"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.4 + addDelay }}
        >
          <input type="hidden" name="email" value={userEmail} />
          <input type="hidden" name="plan" value="annual" />
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1px] border-black bg-white px-4 text-lg font-bold lg:top-0 lg:text-2xl">
            BEST VALUE
          </div>
          <div className="min-w-full rounded-t-[18px] bg-primary pb-2 pt-4 text-center text-xl font-bold text-white lg:pb-4 lg:pt-8 lg:text-4xl">
            SAVE {percentageDiscount}%
          </div>
          <div className="flex flex-col gap-4 px-4 py-6 lg:gap-8 lg:px-8 lg:py-8">
            <div className="flex flex-col gap-2 lg:gap-4">
              <span className="base:text-xl text-center text-xl font-bold lg:text-4xl">
                Annual
              </span>
              <span className="text-center text-lg line-through lg:text-2xl">
                ${yearlyPrice}/month
              </span>
              <span className="text-center text-2xl font-bold lg:text-5xl">
                ${yearlyDiscountedPrice}/mo
              </span>
              <span className="text-center text-base lg:text-xl">
                (${yearlyTotalPrice} billed annually)
              </span>
            </div>
            <motion.button
              className="btn btn-primary h-full rounded-2xl px-16 py-3 text-2xl text-white lg:h-full lg:py-4 lg:text-3xl"
              type="submit"
            >
              Start Free Trial
            </motion.button>
            <PlanDescription />
          </div>
        </motion.form>
        <motion.div
          className="flex flex-col gap-2 text-center md:hidden"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 2 + addDelay }}
        >
          <span className="text-center font-semibold">
            Money-Back Guarantee:
            <br />
            You can request a refund at any time
            <br />
            during your subscription.
          </span>
        </motion.div>
      </article>
    </motion.div>
  );
};

export default Subscribe;
