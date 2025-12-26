'use client';

import { useState } from 'react';
import { Toaster } from 'react-hot-toast';

import { ReferralStoreProvider } from '@providers/referralStoreProvider';
import { UserStoreProvider } from '@providers/userStoreProvider';

import Spinner from '@components/Spinner';

import EmailInput from './EmailInput';
import HeroSSO from './HeroSSO';

type CTASectionProps = {
  userAgent: string;
};

const CTASection = ({ userAgent }: CTASectionProps) => {
  const [isPending, setIsPending] = useState(false);

  return (
    <>
      <Toaster />
      <div className="flex flex-col items-center justify-center sm:items-start">
        <h1 className="inline-block text-center text-[1.5rem] font-bold md:text-left md:text-[1.25rem] xl:text-[1.75rem] 2xl:text-[2.5rem]">
          Feel Better with AI Therapy
        </h1>
        <p className="mt-2 mb-8 text-center text-lg text-balance sm:text-left md:text-base lg:mt-2 lg:max-w-full xl:text-[1.25rem] xl:leading-8 2xl:text-[1.5rem]">
          Talk through your problems at your own pace, without judgment.
        </p>
        <div className="relative flex w-[clamp(20rem,75%,50rem)] flex-col items-center gap-4 md:items-start">
          {isPending && <Spinner isOverlay />}
          <EmailInput />
          <ReferralStoreProvider>
            <UserStoreProvider>
              <HeroSSO userAgent={userAgent} setIsPending={setIsPending} />
            </UserStoreProvider>
          </ReferralStoreProvider>
          <span className="w-sm text-center text-sm text-slate-600 md:text-left">
            Built with Cognitive Behavioral Therapy (CBT)
          </span>
        </div>
      </div>
    </>
  );
};

export default CTASection;
