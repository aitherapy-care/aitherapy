'use client';

import { useEffect } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import {
  faClockRotateLeft,
  faInfinity,
  faLightbulb,
  faRocket,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useMutation } from 'convex/react';
import { motion } from 'framer-motion';

import { useAuth } from '@providers/authProvider';
import { useReferralStore } from '@providers/referralStoreProvider';

import logo from '@public/aitherapy-logo.svg';

import { welcomeConfig } from './config';

import MeditationLottie from './MeditationLottie';
import { api } from '@/convex/_generated/api';

export default function WelcomePage() {
  const { features, header, subheader, ctaText, ctaButtonText } = welcomeConfig;

  const inviterReferralCode = useReferralStore(
    state => state.inviterReferralCode,
  );

  const { uid } = useAuth();

  const subscribeReferral = useMutation(api.referrals.subscribeReferral);

  useEffect(() => {
    if (!uid || !inviterReferralCode) return;

    subscribeReferral({ userId: uid });
  }, [inviterReferralCode, subscribeReferral, uid]);

  return (
    <motion.main
      className="bg-light-base bg-chat-bg z-20 flex h-svh w-screen max-w-screen flex-col items-center gap-3 overflow-x-hidden overflow-y-auto bg-cover bg-top bg-no-repeat p-4 py-12 lg:gap-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0 }}
    >
      <header className="flex items-center gap-2">
        <Image src={logo} width={36} height={36} alt="aitherapy logo" />
        <span className="text-2xl font-bold md:text-3xl">
          <span className="text-primary">ai</span>
          <span>therapy</span>
        </span>
      </header>
      <article className="flex flex-col items-center gap-2">
        <span className="inline-block text-center text-xl font-bold text-balance sm:text-[1.5rem] lg:text-2xl 2xl:text-3xl">
          {header}
        </span>
        <span className="text-center text-sm font-medium text-balance text-black sm:text-base md:text-base lg:text-lg 2xl:text-xl">
          {subheader}
        </span>

        <MeditationLottie />

        <article className="mt-2 flex flex-col items-start gap-2 pl-10">
          <p className="mb-4 -ml-2 text-left text-sm font-medium text-balance text-black sm:text-sm md:text-base 2xl:text-xl">
            With Aitherapy Premium, you now have access to:
          </p>
          <span className="flex items-center text-sm font-medium text-pretty text-black md:text-base 2xl:text-lg">
            <FontAwesomeIcon
              className="text-primary mr-2 w-5 text-center"
              icon={faInfinity}
            />
            {features.unlimitedSupport}
          </span>

          <span className="flex items-center text-sm font-medium text-pretty text-black md:text-base 2xl:text-lg">
            <FontAwesomeIcon
              className="text-primary mr-2 w-5 text-center"
              icon={faClockRotateLeft}
            />
            {features.fullChatHistory}
          </span>

          <span className="flex items-center text-sm font-medium text-pretty text-black md:text-base 2xl:text-lg">
            <FontAwesomeIcon
              className="text-primary mr-2 w-5 text-center"
              icon={faLightbulb}
            />
            {features.deeperInsights}
          </span>

          <span className="flex items-center text-sm font-medium text-pretty text-black md:text-base 2xl:text-lg">
            <FontAwesomeIcon
              className="text-primary mr-2 w-5 text-center"
              icon={faRocket}
            />
            {features.moreOnTheWay}
          </span>
        </article>
      </article>
      <article className="flex flex-col gap-4">
        <span className="text-center text-sm font-medium text-pretty text-black sm:text-base md:text-base lg:text-lg 2xl:text-xl">
          {ctaText}
        </span>
        <Link
          href="/?checkout=success"
          className="border-primary bg-primary rounded-full border-2 px-2 py-2 text-center text-sm font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 xl:px-4 xl:text-base"
        >
          {ctaButtonText}
        </Link>
      </article>
    </motion.main>
  );
}
