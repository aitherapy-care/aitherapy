import { headers } from 'next/headers';
import { userAgent } from 'next/server';

import CTASection from './CTASection';
import CTAVideo from './CTAVideo';
import Subhero from './Subhero';

const Hero = async () => {
  const agent = userAgent({ headers: await headers() });

  return (
    <main className="py-global-y xl:mb-40 mt-8 flex flex-col gap-4 px-4 sm:mt-16 sm:gap-8 sm:px-global-x-sm md:mt-16 md:min-h-[85vh] md:gap-8 md:py-6 lg:mb-48 lg:px-global-x-lg lg:py-0 xl:mt-16 2xl:px-global-x-xl">
      <header className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:items-center sm:justify-between">
        <CTASection userAgent={agent.browser.name || ''} />
        <CTAVideo />
      </header>
      <Subhero />
    </main>
  );
};

export default Hero;
