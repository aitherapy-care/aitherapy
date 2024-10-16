import Image from 'next/image';
import Link from 'next/link';

import useScrollToElementWithOffset from '@hooks/useScrollToElementWithOffset';

import secureIcon from '@public/secure.svg';
import verifiedIcon from '@public/verified.svg';

import CTASection from './CTASection';
import {
  AIT_HELP_HEADER_ID,
  DATA_SECURE_HEADER_ID,
  TOPBAR_OFFSET,
} from './Hero.config';

const Hero = () => {
  const scrollToElement = useScrollToElementWithOffset();

  const handleInternalLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    scrollToElement(href, TOPBAR_OFFSET);
  };

  return (
    <main className="mt-[2rem] flex flex-col gap-[1rem] px-4 py-global-y sm:mt-[4rem] sm:gap-[2rem] sm:px-global-x-sm md:mt-[6rem] md:min-h-[85vh] md:gap-[4rem] lg:mb-[12rem] lg:max-h-screen lg:px-global-x-lg lg:pb-0 xl:mb-[10rem] xl:mt-[6rem] 2xl:px-global-x-xl">
      <CTASection />
      <div className="mt-4 flex max-w-[60rem] flex-col gap-6 self-center rounded-3xl border-[1px] border-primary bg-infobox-bg p-4 sm:mt-0 sm:flex-row sm:gap-8 sm:p-8">
        <div className="flex flex-1 items-center gap-4 rounded-3xl border-[1px] border-primary p-5">
          <Image src={secureIcon} alt="" />
          <article>
            <header>
              <h2 className="mb-[6px] text-base font-semibold text-dark-text md:text-[1.25rem]">
                Private and Secure
              </h2>
            </header>
            <p className="text-balance text-xs leading-5 text-light-text md:text-[0.875rem] xl:leading-6">
              Keeping conversations private and safe is our top priority. We
              will never sell or share users&apos; data for advertising or
              marketing purposes.{' '}
              <Link
                className="text-primary"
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
        <div className="flex flex-1 items-center gap-4 rounded-3xl border-[1px] border-border-dark p-5">
          <Image src={verifiedIcon} alt="" />
          <article>
            <header>
              <h2 className="mb-[6px] text-base font-semibold text-dark-text md:text-[1.25rem]">
                Clinically Validated
              </h2>
            </header>
            <p className="text-balance text-xs leading-5 text-light-text md:text-[0.875rem] xl:leading-6">
              aitherapy is designed based on the latest research available in
              the mental health field to provide users with the most effective
              solutions.{' '}
              <Link
                className="text-primary"
                href={AIT_HELP_HEADER_ID}
                onClick={event =>
                  handleInternalLinkClick(event, AIT_HELP_HEADER_ID)
                }
              >
                Learn more about how aitherapy can help you.
              </Link>
            </p>
          </article>
        </div>
      </div>
    </main>
  );
};

export default Hero;
