import { useRef } from 'react';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { faArrowRightLong } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import TextInput, { TextInputHandle } from '@components/TextInput';

import heroImage from '@/public/hero-image.svg';
import secureIcon from '@/public/secure.svg';
import verifiedIcon from '@/public/verified.svg';

const Hero = () => {
  const inputRef = useRef<TextInputHandle>(null);

  const router = useRouter();

  const handleCTASubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!inputRef.current?.checkValidity()) {
      return;
    }

    router.push(`/signup?email=${inputRef.current?.getValue()}`);
  };

  return (
    <main className="mt-[5rem] flex h-full flex-col items-stretch gap-[4rem] px-4 py-global-y sm:mt-[6rem] sm:gap-[8.5rem] sm:px-global-x-sm lg:mt-[8rem] lg:min-h-screen lg:px-global-x-lg xl:mt-[10rem] 2xl:px-global-x-xl">
      <header className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:justify-between">
        <div className="flex flex-col items-start justify-center">
          <h1 className="inline-block text-[1.25rem] mt-4 font-bold md:text-[2rem] lg:text-[2.5rem]">
            AI Therapy for a Better You
          </h1>
          <p className="text-base leading-[2.5rem] my-8 md:text-[1.25rem] md:leading-[3rem] md:max-w-[65%] lg:text-[1.5rem] lg:leading-[4rem]">
            Unlike traditional therapy, AI therapy offers you the convenience of
            accessing help anytime, anywhere, without long wait times or high
            costs.
          </p>
          <form
            className="flex h-16 w-80 items-center gap-3"
            onSubmit={handleCTASubmit}
          >
            <TextInput
              type="email"
              className="min-w-80"
              required
              placeholder="Your Email Address"
              name="Email address"
              ref={inputRef}
            />
            <button
              className="btn btn-circle btn-outline btn-primary btn-sm md:btn-md"
              aria-label="Sign Up"
              type="submit"
            >
              <FontAwesomeIcon
                className="text-base md:text-xl"
                icon={faArrowRightLong}
              ></FontAwesomeIcon>
            </button>
          </form>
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
            <p className="text-xs leading-6 text-light-text md:text-[0.875rem]">
              Keeping conversations private and safe is our top priority. We
              will never sell or share users&apos; data for advertising or
              marketing purposes.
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
            <p className="text-xs leading-6 text-light-text md:text-[0.875rem]">
              aitherapy is designed based on the latest research available in
              the mental health field to provide users with the most effective
              solutions.
            </p>
          </article>
        </div>
      </div>
    </main>
  );
};

export default Hero;
