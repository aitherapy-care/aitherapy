import Image from 'next/image';
import Link from 'next/link';

import logoLight from '@/public/aitherapy-logo-light.svg';
import facebookIcon from '@/public/facebook-icon.svg';
import instagramIcon from '@/public/instagram-icon.svg';
import tiktokIcon from '@/public/tiktok-icon.svg';
import xIcon from '@/public/x-icon.svg';

const Footer = () => {
  return (
    <footer className="bg-primary mt-24 w-screen px-4 py-16 md:px-19 md:py-32 lg:mt-33 lg:py-40">
      <div className="mb-10 flex w-full flex-col items-start justify-start border-b border-[#414141] pb-10 md:mb-20 md:gap-15 md:pb-20">
        <div className="mb-4 flex w-full flex-col items-start justify-between md:flex-row">
          <div className="mb-2 flex flex-col items-start justify-between gap-8 md:mb-6">
            <div className="flex items-center gap-4">
              <Image
                src={logoLight}
                alt="Aitherapy logo"
                className="h-[27px] w-[33px] md:h-[35px] md:w-[43px]"
              />
              <h2 className="inline-block text-[2rem] font-bold text-white">
                aitherapy
              </h2>
            </div>
          </div>
          <div className="mb-6 flex flex-col items-start gap-2 md:mb-0">
            <Link
              aria-label="Resources"
              className="my-auto text-center text-base text-white no-underline transition-all md:leading-6 lg:hover:underline"
              href="/resources"
            >
              Resources
            </Link>
            <Link
              aria-label="How Aitherapy Helps"
              className="my-auto text-center text-base text-white no-underline transition-all md:leading-6 lg:hover:underline"
              href="/how-aitherapy-helps"
            >
              How Aitherapy Helps
            </Link>
            <Link
              href="/data-privacy"
              aria-label="How We Protect Your Privacy and Mental Health Data"
              className="my-auto text-center text-base text-white no-underline transition-all md:leading-6 lg:hover:underline"
            >
              How We Protect Your Data
            </Link>
            <Link
              aria-label="Types of therapy"
              className="my-auto text-center text-base text-white no-underline transition-all md:leading-6 lg:hover:underline"
              href="/types-of-therapy"
            >
              Types of Therapy
            </Link>
          </div>
        </div>
        <div className="mb-8 flex w-full flex-col justify-between gap-4 md:mb-0 md:flex-row">
          <span className="text-base text-white no-underline md:text-[18px] md:leading-6">
            support@aitherapy.care
          </span>
          <div className="flex items-center gap-6 md:gap-12">
            {/* Facebook logo svg has some gaps around, so to make it look better we have it 1px larger */}
            <a
              href="https://www.facebook.com/people/AI-Therapy/61553166075130/"
              target="_blank"
            >
              <Image
                src={facebookIcon}
                alt="Facebook logo"
                className="h-5 w-5 md:h-[25px] md:w-[25px]"
              />
            </a>
            <a href="https://www.instagram.com/aitherapy.care/" target="_blank">
              <Image
                src={instagramIcon}
                alt="Instagram logo"
                className="h-5 w-5 md:h-6 md:w-6"
              />
            </a>
            <a href="https://x.com/aitherapycare" target="_blank">
              <Image
                src={xIcon}
                alt="X logo"
                className="h-5 w-5 md:h-6 md:w-6"
              />
            </a>
            <a href="https://www.tiktok.com/@aitherapy.care" target="_blank">
              <Image
                src={tiktokIcon}
                alt="TikTok logo"
                className="h-5 w-5 md:h-6 md:w-6"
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
            &nbsp; All rights reserved.
          </span>
        </span>
        <div className="flex items-center justify-center gap-2">
          <Link
            href="/privacy-policy"
            aria-label="Privacy Policy"
            className="mr-5 text-xs text-white no-underline transition-all sm:text-sm md:mr-10 md:text-base md:leading-6 lg:hover:underline"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-and-conditions"
            aria-label="Terms and Conditions"
            className="text-xs text-white no-underline transition-all sm:text-sm md:text-base md:leading-6 lg:hover:underline"
          >
            Terms and Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
