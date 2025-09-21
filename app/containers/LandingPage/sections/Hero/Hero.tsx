import { headers } from 'next/headers';
import { userAgent } from 'next/server';

import CTASection from './CTASection';
import Subhero from './Subhero';

const Hero = () => {
  const agent = userAgent({ headers: headers() });

  return (
    <main className="mt-8 flex flex-col gap-4 px-4 py-global-y sm:mt-16 sm:gap-8 sm:px-global-x-sm md:mt-24 md:min-h-[85vh] md:gap-16 lg:mb-48 lg:max-h-screen lg:px-global-x-lg lg:pb-0 xl:mb-40 xl:mt-24 2xl:px-global-x-xl">
      <CTASection userAgent={agent.browser.name || ''} />
      <Subhero />
    </main>
  );
};

export default Hero;
