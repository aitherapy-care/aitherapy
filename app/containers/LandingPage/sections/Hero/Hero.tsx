import { headers } from 'next/headers';

import CTASection from './CTASection';
import Subhero from './Subhero';

const Hero = () => {
  const headerList = headers();
  
  for (const [key, value] of headerList.entries()) {
    console.log(`${key}: ${value}`);
  }

  const userAgent = headerList.get('user-agent') || '';

  return (
    <main className="mt-[2rem] flex flex-col gap-[1rem] px-4 py-global-y sm:mt-[4rem] sm:gap-[2rem] sm:px-global-x-sm md:mt-[6rem] md:min-h-[85vh] md:gap-[4rem] lg:mb-[12rem] lg:max-h-screen lg:px-global-x-lg lg:pb-0 xl:mb-[10rem] xl:mt-[6rem] 2xl:px-global-x-xl">
      <CTASection userAgent={userAgent} />
      <Subhero />
    </main>
  );
};

export default Hero;
