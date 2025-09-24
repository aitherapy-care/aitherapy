import { headers } from 'next/headers';
import { userAgent } from 'next/server';

import CTASection from './CTASection';
import Subhero from './Subhero';

const Hero = async () => {
  const agent = userAgent({ headers: await headers() });

  return (
    <main className="py-global-y sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl mt-8 flex flex-col gap-4 px-4 sm:mt-16 sm:gap-8 md:mt-24 md:min-h-[85vh] md:gap-16 lg:mb-48 lg:max-h-screen lg:pb-0 xl:mt-24 xl:mb-40">
      <CTASection userAgent={agent.browser.name || ''} />
      <Subhero />
    </main>
  );
};

export default Hero;
