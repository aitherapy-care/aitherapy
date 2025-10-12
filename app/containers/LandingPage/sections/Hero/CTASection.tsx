'use client';

import { useState } from 'react';

import Spinner from '@components/Spinner';

import EmailInput from './EmailInput';
import HeroSSO from './HeroSSO';

type CTASectionProps = {
  userAgent: string;
};

const CTASection = ({ userAgent }: CTASectionProps) => {
  const [isPending, setIsPending] = useState(false);

  return (
    <header className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:justify-between">
      <div className="flex flex-col items-center justify-center sm:items-start">
        <h1 className="inline-block text-center text-[1.75rem] font-bold md:text-left md:text-[1.25rem] xl:text-[1.75rem] 2xl:text-[2.5rem]">
          AI CBT Coach for Instant Mental Wellness Support
        </h1>
        <p className="mt-2 mb-8 text-center text-lg sm:text-left md:text-base lg:mt-2 lg:max-w-full xl:text-[1.25rem] xl:leading-8 2xl:text-[1.5rem]">
          Talk through your problems at your own pace, without judgment
        </p>
        <div className="relative flex w-[clamp(20rem,75%,50rem)] flex-col items-center gap-4 md:items-start">
          {isPending && <Spinner isOverlay />}
          <EmailInput />
          <HeroSSO userAgent={userAgent} setIsPending={setIsPending} />
          <span className="w-80 text-center">It&apos;s Free, Forever!</span>
        </div>
      </div>
      <div className="hidden w-[32vw] overflow-hidden outline-hidden focus:outline-hidden sm:block lg:w-[24vw]">
        <video
          className="relative bottom-px left-px"
          autoPlay
          playsInline
          loop
          muted
        >
          <source
            src="https://assets.aitherapy.care/ait-demo.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>
    </header>
  );
};

export default CTASection;
