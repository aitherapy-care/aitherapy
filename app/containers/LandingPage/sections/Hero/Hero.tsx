import { headers } from 'next/headers';
import { userAgent } from 'next/server';

import CTASection from './CTASection';
import CTAVideo from './CTAVideo';
import Subhero from './Subhero';

export default async function Hero() {
  const agent = userAgent({ headers: await headers() });

  return (
    <main className="sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl mt-16 flex flex-col px-4 pb-4 md:min-h-[85vh] lg:mt-10 lg:mb-48 xl:mb-40">
      <header className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:items-center sm:justify-between">
        <CTASection userAgent={agent.browser.name || ''} />
        <CTAVideo />
      </header>
      <Subhero />
    </main>
  );
}
