import { checkEmbeddedBrowser } from '@utils';

import GoogleAuthButton from '@components/GoogleAuthButton';

type HeroSSOProps = {
  userAgent: string;
};

const HeroSSO = ({ userAgent }: HeroSSOProps) => {
  console.log('userAgent', userAgent)
  const isEmbeddedBrowser = checkEmbeddedBrowser(userAgent);

  if (isEmbeddedBrowser) return null;

  return (
    <>
      <div className="divider max-w-80 before:h-[1px] before:bg-[rgba(0,0,0,0.3)] after:h-[1px] after:bg-[rgba(0,0,0,0.3)]">
        or
      </div>
      <div className="flex flex-col items-center gap-4 self-start">
        <GoogleAuthButton />
        <span>It&apos;s Free, Forever</span>
      </div>
    </>
  );
};

export default HeroSSO;
