import Link from 'next/link';

import { bannerConfig } from './config';

const Banner = () => (
  <Link
    className="min-w-screen fixed bottom-0 z-50 flex w-screen items-center justify-between bg-primary px-2 py-4 text-white shadow-2xl shadow-black md:px-2 md:py-4 lg:px-6"
    href={bannerConfig.linkUrl}
  >
    <span className="hidden text-lg font-semibold md:inline lg:text-xl">
      {bannerConfig.text}
    </span>
    <span className="inline text-sm font-semibold sm:text-base md:hidden">
      {bannerConfig.mobileText}
    </span>
    <div className="inline-block rounded-md bg-white px-2 py-1 text-sm font-semibold text-primary transition-colors duration-300 hover:bg-primary-light sm:text-base md:px-2 md:py-1 md:text-lg lg:px-8 lg:py-2 lg:text-xl">
      {bannerConfig.linkText}
    </div>
  </Link>
);

export default Banner;
