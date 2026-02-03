import { Toaster } from 'react-hot-toast';

import Image from 'next/image';
import Link from 'next/link';

import { ReferralStoreProvider } from '@providers/referralStoreProvider';
import { UserStoreProvider } from '@providers/userStoreProvider';

import availableOnGooglePlayBadge from '@public/available-on-google-play.png';

import EmailInput from './EmailInput';
import HeroSSO from './HeroSSO';

type CTASectionProps = {
  userAgent: string;
};

export default function CTASection({ userAgent }: CTASectionProps) {
  return (
    <>
      <Toaster />
      <div className="flex flex-col items-center justify-center gap-2 sm:items-start">
        <h1 className="inline-block text-center text-[1.5rem] font-bold md:text-left md:text-[1.25rem] xl:text-[1.75rem] 2xl:text-[2.5rem]">
          Feel better, your way
        </h1>
        <p className="mt-2 mb-8 text-center text-lg text-balance sm:text-left md:text-base lg:mt-2 lg:max-w-full xl:text-[1.25rem] xl:leading-8 2xl:text-[1.5rem]">
          Talk through your problems at your own pace, without judgment.
        </p>
        <div className="relative flex w-[clamp(20rem,75%,50rem)] flex-col items-center gap-4 md:items-start">
          <EmailInput />
          <ReferralStoreProvider>
            <UserStoreProvider>
              <HeroSSO userAgent={userAgent} />
            </UserStoreProvider>
          </ReferralStoreProvider>
        </div>
        <div className="flex flex-row items-center justify-start gap-4">
          <Link
            className="flex justify-start"
            href="https://play.google.com/store/apps/details?id=com.aitherapy.aitherapy"
          >
            <Image
              src={availableOnGooglePlayBadge}
              className="inline-block w-2/5"
              alt="App available on Google Play"
            />
          </Link>
        </div>
      </div>
    </>
  );
}
