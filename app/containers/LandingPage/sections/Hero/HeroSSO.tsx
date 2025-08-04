'use client';

import { Dispatch, SetStateAction } from 'react';

import { checkEmbeddedBrowser } from '@utils';

import { UserStoreProvider } from '@providers/userStoreProvider';

import AppleAuthButton from '@components/AppleAuthButton';
import GoogleAuthButton from '@components/GoogleAuthButton';

type HeroSSOProps = {
  userAgent: string;
  setIsPending: Dispatch<SetStateAction<boolean>>;
};

const HeroSSO = ({ userAgent, setIsPending }: HeroSSOProps) => {
  const isEmbeddedBrowser = checkEmbeddedBrowser(userAgent);

  if (isEmbeddedBrowser) return null;

  return (
    <div>
      <div className="divider max-w-80 before:h-[1px] before:bg-[rgba(0,0,0,0.3)] after:h-[1px] after:bg-[rgba(0,0,0,0.3)]">
        or
      </div>
      <div className="flex flex-col items-center gap-4 self-start">
        <UserStoreProvider>
          <GoogleAuthButton setIsPending={setIsPending} />
          <AppleAuthButton setIsPending={setIsPending} />
        </UserStoreProvider>
      </div>
    </div>
  );
};

export default HeroSSO;
