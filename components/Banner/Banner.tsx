import Link from 'next/link';

import { bannerConfig } from './config';

const Banner = () => (
  <Link
    className="min-w-screen fixed bottom-0 z-50 flex w-screen items-center justify-between bg-primary px-2 py-4 text-white shadow-2xl shadow-black md:px-6 md:py-4 lg:px-8"
    href={bannerConfig.linkUrl}
  >
    <span className="text-xs font-semibold md:text-xl lg:text-2xl">
      {bannerConfig.text}
    </span>
    <div className="inline-block rounded-md bg-white px-2 py-1 text-xs font-semibold text-primary transition-colors duration-300 hover:bg-primary-light md:px-6 md:py-4 md:text-xl lg:px-8 lg:py-2 lg:text-2xl">
      {bannerConfig.linkText}
    </div>
  </Link>
);

export default Banner;
