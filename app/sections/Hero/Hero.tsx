import { useRef } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightLong } from "@fortawesome/free-solid-svg-icons";

import TextInput, { TextInputHandle } from "@/app/components/TextInput";

import heroImage from "@/public/hero-image.svg";
import secureIcon from "@/public/secure.svg";
import verifiedIcon from "@/public/verified.svg";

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
    <main className="flex flex-col items-stretch mt-[5rem] sm:mt-[6rem] lg:mt-[8rem] xl:mt-[10rem] px-4 sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl py-global-y gap-[5rem] sm:gap-[8.5rem] min-h-screen">
      <header className="flex flex-col gap-8 sm:flex-row justify-center items-center sm:justify-between">
        <div className="flex flex-col justify-center items-start">
          <h1 className="text-[1.25rem] md:text-[2rem] lg:text-[2.5rem] font-bold inline-block">
            Mental Health Support at
            <br /> Your Fingertips
          </h1>
          <p className="text-base md:text-[1.5rem] leading-[4rem]">
            Create a free account today.
          </p>
          <form className="flex gap-3 h-16" onSubmit={handleCTASubmit}>
            <TextInput
              type="email"
              required
              placeholder="Your Email Address"
              name="Email address"
              ref={inputRef}
            />
            <button
              className="btn btn-circle btn-sm btn-outline btn-primary md:btn-md"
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
          className="w-[50vw] sm:w-[30vw] h-auto"
          priority
        />
      </header>
      <div className="self-center rounded-3xl border-[1px] border-primary bg-infobox-bg flex flex-col p-4 gap-6 sm:p-8 sm:gap-8 sm:flex-row max-w-[60rem]">
        <div className="rounded-3xl border-[1px] border-primary p-5 flex items-center gap-4 flex-1">
          <Image src={secureIcon} alt="" />
          <article>
            <header>
              <h2 className="text-base leading-5 font-semibold text-dark-text mb-[6px]">
                Private and Secure
              </h2>
            </header>
            <p className="text-xs leading-6 text-light-text">
              Keeping conversations private and safe is our top priority. We
              will never sell or share users&apos; data for advertising or
              marketing purposes.
            </p>
          </article>
        </div>
        <div className="rounded-3xl border-[1px] border-border-dark p-5 flex items-center gap-4 flex-1">
          <Image src={verifiedIcon} alt="" />
          <article>
            <header>
              <h2 className="text-base leading-5 font-semibold text-dark-text mb-[6px]">
                Clinically Validated
              </h2>
            </header>
            <p className="text-xs leading-6 text-light-text">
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
