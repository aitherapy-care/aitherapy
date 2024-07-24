import { useRef } from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { faArrowRightLong } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import {
  AIT_HELP_HEADER_ID,
  DATA_SECURE_HEADER_ID,
  TOPBAR_OFFSET,
} from './Hero.config';
import GoogleAuthButton from '@/app/components/GoogleAuthButton';
import TextInput, { TextInputHandle } from '@/app/components/TextInput';
import useScrollToElementWithOffset from '@/app/hooks/useScrollToElementWithOffset';
import heroImage from '@/public/hero-image.svg';
import secureIcon from '@/public/secure.svg';
import verifiedIcon from '@/public/verified.svg';

const Hero = () => {
  const inputRef = useRef<TextInputHandle>(null);

  const router = useRouter();

  const scrollToElement = useScrollToElementWithOffset();

  const handleCTASubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!inputRef.current?.checkValidity()) {
      return;
    }

    router.push(`/signup?email=${inputRef.current?.getValue()}`);
  };

  const handleInternalLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    scrollToElement(href, TOPBAR_OFFSET);
  };

  return (
    <main className="mt-[2rem] flex flex-col items-stretch gap-[3rem] px-4 py-global-y sm:mt-[4rem] sm:gap-[8.5rem] sm:px-global-x-sm md:mt-[6rem] md:min-h-[85vh] lg:mb-[12rem] lg:max-h-screen lg:px-global-x-lg lg:pb-0 xl:mb-[10rem] xl:mt-[6rem] 2xl:px-global-x-xl">
      <header className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:justify-between">
        <div className="flex flex-col items-center justify-center sm:items-start">
          <h1 className="inline-block text-[1.25rem] font-bold md:text-[2rem] lg:text-[2.25rem] xl:text-[2.5rem]">
            AI Therapy for a Better You
          </h1>
          <p className="my-4 text-sm leading-[2.5rem] md:text-base lg:my-8 lg:max-w-full xl:text-[1.5rem] xl:leading-[4rem]">
            Accessible, Affordable, and Available Anytime
          </p>
          <div className="flex w-[clamp(20rem,75%,50rem)] flex-col gap-4">
            <form className="flex w-full gap-3" onSubmit={handleCTASubmit}>
              <TextInput
                type="email"
                required
                placeholder="Your Email Address"
                name="Email address"
                ref={inputRef}
              />
              <button
                className="btn btn-circle btn-outline btn-primary btn-md"
                aria-label="Sign Up"
                type="submit"
              >
                <FontAwesomeIcon
                  className="text-lg md:text-xl"
                  icon={faArrowRightLong}
                ></FontAwesomeIcon>
              </button>
            </form>
            <div className="divider max-w-80 before:h-[1px] before:bg-[rgba(0,0,0,0.3)] after:h-[1px] after:bg-[rgba(0,0,0,0.3)]">
              or
            </div>
            <GoogleAuthButton />
          </div>
        </div>
        <Image
          src={heroImage}
          alt="communication leading to mental health improvements"
          className="h-auto w-[50vw] sm:w-[30vw]"
          priority
        />
      </header>
      <div className="flex max-w-[60rem] flex-col gap-6 self-center rounded-3xl border-[1px] border-primary bg-infobox-bg p-4 sm:flex-row sm:gap-8 sm:p-8">
        <div className="flex flex-1 items-center gap-4 rounded-3xl border-[1px] border-primary p-5">
          <Image src={secureIcon} alt="" />
          <article>
            <header>
              <h2 className="mb-[6px] text-base font-semibold text-dark-text md:text-[1.25rem]">
                Private and Secure
              </h2>
            </header>
            <p className="text-balance text-xs leading-6 text-light-text md:text-[0.875rem]">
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
            <p className="text-balance text-xs leading-6 text-light-text md:text-[0.875rem]">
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
