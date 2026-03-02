import { headers } from 'next/headers';
import { userAgent } from 'next/server';

import CTASection from './CTASection';
import CTAVideo from './CTAVideo';
import Subhero from './Subhero';

export default async function Hero() {
  const agent = userAgent({ headers: await headers() });

  return (
    <main className="flex flex-col px-4 mt-16 pb-4 lg:mt-10 sm:px-global-x-sm md:min-h-[85vh] lg:mb-48 lg:px-global-x-lg xl:mb-40 2xl:px-global-x-xl">
      <header className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:items-center sm:justify-between">
        <CTASection userAgent={agent.browser.name || ''} />
        <CTAVideo />
      </header>
      <Subhero />
    </main>
  );
}
