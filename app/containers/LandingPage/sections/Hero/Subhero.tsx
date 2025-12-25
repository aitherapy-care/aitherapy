'use client';

import Image from 'next/image';
import Link from 'next/link';

import useScrollToElementWithOffset from '@hooks/useScrollToElementWithOffset';

import secureIcon from '@public/secure.svg';
import verifiedIcon from '@public/verified.svg';

import {
  AIT_HELP_HEADER_ID,
  DATA_SECURE_HEADER_ID,
  TOPBAR_OFFSET,
} from './Hero.config';

const Subhero = () => {
  const scrollToElement = useScrollToElementWithOffset();

  const handleInternalLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    scrollToElement(href, TOPBAR_OFFSET);
  };
  return (
    <div className="border-primary bg-infobox-bg mt-4 flex max-w-240 flex-col gap-6 self-center rounded-3xl border p-4 sm:mt-0 sm:flex-row sm:gap-8 sm:p-8">
      <div className="border-primary flex flex-1 items-center gap-4 rounded-3xl border p-5">
        <Image className="h-8 w-8" src={secureIcon} alt="lock icon" />
        <article>
          <header>
            <h2 className="text-dark-text mb-[6px] text-base font-semibold md:text-[1.25rem]">
              Private and Secure
            </h2>
          </header>
          <p className="text-slate-700 text-xs leading-5 text-balance md:text-[0.875rem] xl:leading-6">
            Keeping conversations private and safe is our top priority. We use{' '}
            <strong>HIPAA-inspired safeguards</strong> and will never sell or
            share users&apos; data under any circumstance.&nbsp;
            <Link
              className="text-blue-800"
              href={DATA_SECURE_HEADER_ID}
              onClick={event =>
                handleInternalLinkClick(event, DATA_SECURE_HEADER_ID)
              }
            >
              Learn more about our data privacy policy.
            </Link>
          </p>
        </article>
      </div>
      <div className="border-border-dark flex flex-1 items-center gap-4 rounded-3xl border p-5">
        <Image className="h-8 w-8" src={verifiedIcon} alt="check icon" />
        <article className="self-start">
          <header>
            <h2 className="text-dark-text mb-[6px] text-base font-semibold md:text-[1.25rem]">
              Powered by CBT
            </h2>
          </header>
          <p className="text-slate-700 text-xs leading-5 text-balance md:text-[0.875rem] xl:leading-6">
            Aitherapy brings the core tools of CBT into simple, supportive
            conversations that make it easy to feel better and think more
            clearly.&nbsp;
            <Link
              className="text-blue-800"
              href={AIT_HELP_HEADER_ID}
              onClick={event =>
                handleInternalLinkClick(event, AIT_HELP_HEADER_ID)
              }
            >
              Learn more about how Aitherapy can help you.
            </Link>
          </p>
        </article>
      </div>
    </div>
  );
};

export default Subhero;
