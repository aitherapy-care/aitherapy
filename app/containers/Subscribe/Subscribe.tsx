'use client';
import { type Dispatch, type SetStateAction, useState } from 'react';

import Image from 'next/image';

import { motion } from 'framer-motion';
import { HandHeart, History, Infinity, Tag, Tags, X } from 'lucide-react';

import type { Plan } from '@lib/stripe';

import { useUIStore } from '@providers/uiStoreProvider';
import { useUserStore } from '@providers/userStoreProvider';

import logo from '@public/aitherapy-logo.svg';

import { monthlyPrice, subscribeConfig, yearlyPrice } from './config';

import SocialProof from './SocialProof';

type SubscribeProps = {
  userEmail: string;
  userId: string;
};

type PlansProps = {
  selectedPlan: Plan;
  setSelectedPlan: Dispatch<SetStateAction<Plan>>;
};

function Header() {
  const { features, headers } = subscribeConfig;

  const hasHitTodaysLimit = useUserStore(state => state.hasHitTodaysLimit);

  const header = hasHitTodaysLimit
    ? headers.limitHeader
    : headers.subscribeHeader;
  const subheader = headers.subheader;

  return (
    <>
      <header className="flex items-center gap-2">
        <Image src={logo} width={36} height={36} alt="aitherapy logo" />
        <span className="text-primary text-2xl font-bold md:text-3xl">
          Faye
        </span>
      </header>
      <article className="flex flex-col items-center gap-2">
        <span className="inline-block text-center text-xl font-bold text-balance sm:text-[1.5rem] lg:text-2xl 2xl:text-3xl">
          {header}
        </span>
        <span className="hidden text-center text-sm font-medium text-balance text-black sm:text-base md:inline md:text-base lg:text-lg 2xl:text-xl">
          {subheader}
        </span>

        <article className="mt-2 flex flex-col items-start gap-2 pl-10">
          <span className="text-sm font-medium text-pretty text-black md:text-base 2xl:text-lg">
            <Infinity className="text-primary mr-2 inline-block" size={20} />
            {features.unlimitedMessaging}
          </span>
          <span className="text-sm font-medium text-pretty text-black md:text-base 2xl:text-lg">
            <History className="text-primary mr-2 inline-block" size={20} />
            {features.conversationHistory}
          </span>
          <span className="text-sm font-medium text-pretty text-black md:text-base 2xl:text-lg">
            <Tags className="text-primary mr-2 inline-block" size={20} />
            {features.discount}
          </span>
        </article>
      </article>
    </>
  );
}

function Plans({ selectedPlan, setSelectedPlan }: PlansProps) {
  return (
    <article className="mt-4 flex w-full flex-col items-center justify-center gap-2 px-4 sm:max-w-(--breakpoint-3xl) sm:flex-row sm:gap-4 sm:px-0 lg:w-4/5 lg:max-w-(--breakpoint-lg) lg:px-2">
      <button
        className="relative flex w-full items-center justify-between rounded-xl border-3 border-black bg-white px-2 pt-10 pb-6 transition-opacity duration-300 active:opacity-80 sm:h-full lg:px-4"
        onClick={() => setSelectedPlan('monthly')}
      >
        <div className="absolute -top-[1px] -right-[2px] rounded-tr-xl rounded-bl-xl bg-black p-1 px-2 text-center text-sm font-semibold text-white">
          <HandHeart className="mr-1.5 inline-block text-white" size={16} />
          Unlimited Support
        </div>
        <div className="flex items-center justify-start gap-2">
          <input
            type="radio"
            name="plan-radio"
            className="radio"
            checked={selectedPlan === 'monthly'}
            readOnly
          />
          <span className="text-base font-semibold 2xl:text-lg">Monthly</span>
        </div>
        <span className="flex flex-col items-end gap-1">
          <span className="text-sm line-through">
            ${Number(monthlyPrice).toFixed(2)}/month
          </span>
          <span className="text-base font-semibold 2xl:text-lg">
            ${Number(monthlyPrice * 0.75).toFixed(2)}/month
          </span>
        </span>
      </button>
      <button
        className="border-primary relative flex w-full items-center justify-between rounded-xl border-3 bg-white px-2 pt-10 pb-6 transition-opacity duration-300 active:opacity-80 lg:px-4"
        onClick={() => setSelectedPlan('annual')}
      >
        <div className="bg-primary absolute -top-[1px] -right-[2px] rounded-tr-xl rounded-bl-xl p-1 px-2 text-center text-sm font-semibold text-white">
          <Tag className="mr-1.5 inline-block text-white" size={16} />
          BEST DEAL
        </div>
        <div className="flex items-center justify-start gap-2">
          <input
            type="radio"
            name="plan-radio"
            className="radio radio-primary radio-md"
            checked={selectedPlan === 'annual'}
            readOnly
          />
          <span className="text-base font-semibold 2xl:text-lg">Annual</span>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-sm line-through">
            ${Number(yearlyPrice / 12).toFixed(2)}/month
          </span>
          <span className="text-base font-semibold 2xl:text-lg">
            ${Number((yearlyPrice * 0.75) / 12).toFixed(2)}/month
          </span>
          <span className="text-xs font-normal text-slate-600">
            ($112.42 billed annually)
          </span>
        </div>
      </button>
    </article>
  );
}

const stripeCheckoutDomain = '/api/stripe/checkout';

export default function Subscribe({ userEmail, userId }: SubscribeProps) {
  const [selectedPlan, setSelectedPlan] = useState<Plan>('annual');
  const [isPending, setIsPending] = useState(false);

  const { setIsSubscribeOverlayVisible } = useUIStore(state => state);

  const handleCTAClick = async () => {
    const data = {
      email: userEmail,
      userId,
      plan: selectedPlan,
    };

    setIsPending(true);

    try {
      const response = await fetch(stripeCheckoutDomain, {
        method: 'POST',
        body: JSON.stringify(data),
      });

      const result = await response.json();
      window.location.href = result.checkoutUrl;
    } catch (error) {
      setIsPending(false);
    }
  };

  return (
    <motion.div
      className="bg-light-base bg-chat-bg absolute inset-0 z-20 flex h-svh w-screen max-w-screen flex-col items-center gap-3 overflow-x-hidden overflow-y-auto bg-cover bg-top bg-no-repeat p-4 py-6 md:py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0 }}
    >
      <X
        className="absolute top-4 right-4 z-50 text-2xl text-gray-500 hover:cursor-pointer sm:top-8 sm:right-8"
        onClick={() => setIsSubscribeOverlayVisible(false)}
      />

      <Header />
      <Plans selectedPlan={selectedPlan} setSelectedPlan={setSelectedPlan} />
      <div className="mt-4 flex w-full flex-col items-center gap-1">
        <button
          className="btn btn-primary btn-lg motion-safe:animate-highlight lg:btn-xl rounded-full px-4 py-2 text-xl text-white 2xl:px-8 2xl:text-2xl"
          onClick={handleCTAClick}
          disabled={isPending}
        >
          Continue Your Growth
          {isPending ? (
            <span className="loading loading-spinner loading-sm"></span>
          ) : null}
        </button>
        <span className="text-xs text-slate-500 2xl:text-sm">
          30-day money-back guarantee
        </span>
      </div>
      <SocialProof />
    </motion.div>
  );
}
