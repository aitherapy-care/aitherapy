import Image from 'next/image';
import Link from 'next/link';

import logoLight from '@/public/aitherapy-logo-light.svg';
import instagramIcon from '@/public/instagram-icon.svg';
import twitterIcon from '@/public/twitter-icon.svg';

const Footer = () => {
  return (
    <section className="mt-[6rem] w-screen bg-primary px-4 py-16 md:px-[4.75rem] md:py-32 lg:mt-[8.25rem] lg:py-40">
      <div className="mb-10 flex w-full flex-col items-start justify-start border-b-[1px] border-[#414141] pb-10 md:mb-20 md:gap-[3.75rem] md:pb-20">
        <div className="flex items-center gap-4">
          <Image
            src={logoLight}
            alt=""
            className="h-[27px] w-[33px] md:h-[35px] md:w-[43px]"
          />
          <h2 className="inline-block text-[2rem] font-bold leading-[5.5rem] text-white">
            aitherapy
          </h2>
        </div>
        <div className="flex w-full justify-between">
          <a
            className="text-base text-white no-underline md:text-[18px] md:leading-6"
            href="mailto:info@aitherapy.com"
          >
            info@aitherapy.com
          </a>
          <div className="flex items-center gap-10 md:gap-20">
            <a href="https://www.instagram.com/aitherapy_/" target="_blank">
              <Image
                src={instagramIcon}
                alt=""
                className="h-5 w-5 md:h-6 md:w-6"
              />
            </a>
            <a href="https://twitter.com/AITherapy_" target="_blank">
              <Image
                src={twitterIcon}
                alt=""
                className="h-5 w-5 invert filter md:h-6 md:w-6"
              />
            </a>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <span className="">
          <span className="self-start text-xs text-white sm:text-sm md:text-base md:leading-6">
            Copyright © {new Date().getFullYear()} aitherapy.
          </span>
          <span className="self-start text-xs text-white sm:text-sm md:text-base md:leading-6">
            {' '}
            All rights reserved.
          </span>
        </span>
        <div className="flex items-center justify-center gap-2">
          <Link
            href="/privacy-policy"
            aria-label="Visit aitherapy on Instagram"
            className="mr-5 text-xs text-white no-underline transition-all sm:text-sm md:mr-10 md:text-base md:leading-6 lg:hover:underline"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-and-conditions"
            aria-label="Visit aitherapy on LinkedIn"
            className="text-xs text-white no-underline transition-all sm:text-sm md:text-base md:leading-6 lg:hover:underline"
          >
            Terms and Conditions
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Footer;
