import { useRef } from 'react';

import { useRouter } from 'next/navigation';

import { faArrowRightLong } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import GoogleAuthButton from '@components/GoogleAuthButton';
import TextInput, { TextInputHandle } from '@components/TextInput';

import useEmbeddedBrowsers from '@/app/hooks/useEmbeddedBrowsers';

const CTASection = () => {
  const inputRef = useRef<TextInputHandle>(null);

  const { isEmbeddedBrowser } = useEmbeddedBrowsers();

  const router = useRouter();

  const handleCTASubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!inputRef.current?.checkValidity()) {
      return;
    }

    router.push(`/signup?email=${inputRef.current?.getValue()}`);
  };

  return (
    <header className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:justify-between">
      <div className="flex flex-col items-center justify-center sm:items-start">
        <h1 className="inline-block text-[2rem] font-bold lg:text-[2.25rem] xl:text-[2.5rem]">
          Feel Better, Faster
        </h1>
        <p className="mb-8 mt-2 text-center text-lg sm:text-left lg:mt-2 lg:max-w-full xl:text-[1.5rem] xl:leading-[2rem]">
          Improve your mental health <br className="sm:hidden" /> with 24/7
          personalized support
        </p>
        <div className="flex w-[clamp(20rem,75%,50rem)] flex-col gap-4">
          <form className="flex w-full gap-4" onSubmit={handleCTASubmit}>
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
          {!isEmbeddedBrowser && (
            <>
              <div className="divider max-w-80 before:h-[1px] before:bg-[rgba(0,0,0,0.3)] after:h-[1px] after:bg-[rgba(0,0,0,0.3)]">
                or
              </div>
              <div className="flex flex-col items-center gap-4 self-start">
                <GoogleAuthButton />
                <span>It&apos;s Free, Forever</span>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="hidden w-[32vw] overflow-hidden outline-none focus:outline-none sm:block xl:w-[24vw]">
        <video
          className="relative bottom-[1px] left-[1px]"
          autoPlay
          playsInline
          loop
          muted
        >
          <source
            src="https://assets.aitherapy.care/ait-demo.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>
    </header>
  );
};

export default CTASection;
